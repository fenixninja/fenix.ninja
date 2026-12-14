(function () {
    'use strict';

    // ===== CONSTANTS ===== //
    const CELL_SIZE = 8;
    const BORDER_WIDTH = 2;
    const CELL_DISTANCE = CELL_SIZE + BORDER_WIDTH;
    const MAX_FONT_SIZE = 500;
    const MAX_ELECTRONS = 80;
    const CELL_REPAINT_INTERVAL = [450, 850];
    const IDLE_FADE_FRAMES = 50;

    // Theme colors
    const BG_COLOR = '#0F0F0F';
    const BORDER_COLOR = '#13191f';
    const CELL_HIGHLIGHT = '#F25C1F';
    const ELECTRON_COLOR = '#F2F2F0';
    const FONT_COLOR = '#F25C1F';
    const FONT_FAMILY = 'Ethnocentric, Arial, sans-serif';

    // Cap DPR to avoid excessive HiDPI fill cost on a pixelated grid
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);

    // Cardinal unit directions: 0:down, 1:up, 2:right, 3:left
    // Opposite direction is always (dir ^ 1)
    const DIR_X = [0, 0, 1, -1];
    const DIR_Y = [1, -1, 0, 0];

    const END_POINTS_OFFSET = [
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 1]
    ].map(([x, y]) => [
        x * CELL_DISTANCE - BORDER_WIDTH / 2,
        y * CELL_DISTANCE - BORDER_WIDTH / 2
    ]);

    // ===== STATE ===== //
    const activeElectrons = [];
    const pinnedCells = [];
    const spriteCache = Object.create(null);

    const elements = {
        container: null,
        input: null,
        upload: null
    };

    let bgLayer = null;
    let mainLayer = null;
    let shapeLayer = null;
    let commandTimer = null;
    let nextRandomAt = 0;
    let idleFramesLeft = 0;
    let ambientEnabled = true;
    let paused = false;
    let rafId = null;

    // ===== UTILITIES ===== //
    const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

    function debounce(fn, wait) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => fn.apply(this, args), wait);
        };
    }

    function swapRemove(arr, index) {
        const last = arr.length - 1;
        if (index !== last) {
            arr[index] = arr[last];
        }
        arr.pop();
    }

    // Pre-rendered glow sprite eliminates expensive per-particle ctx.shadowBlur
    function getElectronSprite(color) {
        if (spriteCache[color]) return spriteCache[color];

        const radius = BORDER_WIDTH / 2;
        const glowRadius = radius * 6;
        const size = Math.ceil(glowRadius * 2);
        const half = size / 2;

        const offscreen = document.createElement('canvas');
        offscreen.width = size;
        offscreen.height = size;
        const ctx = offscreen.getContext('2d');

        const grad = ctx.createRadialGradient(half, half, 0, half, half, glowRadius);
        grad.addColorStop(0, color);
        grad.addColorStop(0.35, color);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);

        const entry = { canvas: offscreen, half };
        spriteCache[color] = entry;
        return entry;
    }

    // ===== CANVAS LAYER ===== //
    class FullscreenCanvas {
        constructor({ disableScale = false, willReadFrequently = false } = {}) {
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d', willReadFrequently ? { willReadFrequently: true } : undefined);

            this.canvas = canvas;
            this.context = context;
            this.disableScale = disableScale;
            this.resizeHandlers = [];
            this.handleResize = debounce(this.handleResize.bind(this), 120);

            this.adjust();
            window.addEventListener('resize', this.handleResize);
        }

        adjust() {
            const { canvas, context, disableScale } = this;
            const container = elements.container;
            if (!container) return;

            const rect = container.getBoundingClientRect();
            this.width = Math.max(1, Math.floor(rect.width));
            this.height = Math.max(1, Math.floor(rect.height));

            const scale = disableScale ? 1 : DPR;
            this.scale = scale;

            this.realWidth = canvas.width = Math.floor(this.width * scale);
            this.realHeight = canvas.height = Math.floor(this.height * scale);
            canvas.style.width = `${this.width}px`;
            canvas.style.height = `${this.height}px`;

            context.setTransform(scale, 0, 0, scale, 0, 0);
        }

        clear() {
            this.context.clearRect(0, 0, this.width, this.height);
        }

        fade(alpha = 0.18) {
            const ctx = this.context;
            ctx.save();
            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = `rgba(0, 0, 0, ${alpha})`;
            ctx.fillRect(0, 0, this.width, this.height);
            ctx.restore();
        }

        blendBackground(background, opacity = 0.08) {
            const ctx = this.context;
            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = opacity;
            ctx.drawImage(background, 0, 0, this.realWidth, this.realHeight, 0, 0, this.width, this.height);
            ctx.globalAlpha = 1;
        }

        paint(fn) {
            if (typeof fn !== 'function') return this;
            const ctx = this.context;
            ctx.save();
            fn(ctx, this);
            ctx.restore();
            return this;
        }

        repaint(fn) {
            if (typeof fn !== 'function') return this;
            this.clear();
            return this.paint(fn);
        }

        onResize(fn) {
            if (typeof fn === 'function') this.resizeHandlers.push(fn);
        }

        handleResize() {
            if (!this.resizeHandlers.length) return;
            this.adjust();
            for (let i = 0; i < this.resizeHandlers.length; i++) {
                this.resizeHandlers[i](this.context, this);
            }
        }

        renderIntoView(target) {
            this.container = target;
            this.canvas.style.position = 'absolute';
            this.canvas.style.left = '0px';
            this.canvas.style.top = '0px';
            target.appendChild(this.canvas);
        }

        remove() {
            window.removeEventListener('resize', this.handleResize);
            if (this.container && this.canvas.parentNode === this.container) {
                this.container.removeChild(this.canvas);
            }
        }
    }

    // ===== ELECTRON (integer grid steps, no string map, no shadowBlur) ===== //
    class Electron {
        constructor(x = 0, y = 0, { lifeTime = 2400, speed = 1, color = ELECTRON_COLOR } = {}) {
            this.x = x;
            this.y = y;
            this.lifeTime = lifeTime;
            this.expireAt = performance.now() + lifeTime;
            this.speed = speed;
            this.color = color;
            this.sprite = getElectronSprite(color);
            this.dir = getRandomInt(0, 3);
            this.distLeft = CELL_DISTANCE;
        }

        step() {
            const move = this.speed;
            this.x += DIR_X[this.dir] * move;
            this.y += DIR_Y[this.dir] * move;
            this.distLeft -= move;

            if (this.distLeft <= 0) {
                // Pick a new direction avoiding immediate reversal
                const opposite = this.dir ^ 1;
                let nextDir = getRandomInt(0, 2);
                if (nextDir >= opposite) nextDir++;
                this.dir = nextDir;
                this.distLeft = CELL_DISTANCE;
            }
        }
    }

    // ===== CELL ===== //
    class Cell {
        constructor(row = 0, col = 0, {
            electronCount = getRandomInt(1, 2),
            background = ELECTRON_COLOR,
            forceElectrons = false,
            electronOptions = {}
        } = {}) {
            this.background = background;
            this.electronOptions = electronOptions;
            this.forceElectrons = forceElectrons;
            this.electronCount = Math.min(electronCount, 4);
            this.startY = row * CELL_DISTANCE;
            this.startX = col * CELL_DISTANCE;
            this.nextUpdate = 0;
            this.expireAt = Infinity;
        }

        delay(ms = 0) {
            this.pin(ms * 1.5);
            this.nextUpdate = performance.now() + ms;
        }

        pin(lifeTime = Infinity) {
            this.expireAt = lifeTime === Infinity ? Infinity : performance.now() + lifeTime;
            pinnedCells.push(this);
            wakeLoop();
        }

        scheduleUpdate(now, t1 = CELL_REPAINT_INTERVAL[0], t2 = CELL_REPAINT_INTERVAL[1]) {
            this.nextUpdate = now + getRandomInt(t1, t2);
        }

        createElectrons() {
            const { startX, startY, electronCount, electronOptions, forceElectrons } = this;
            if (!electronCount) return;

            const available = forceElectrons
                ? electronCount
                : Math.min(electronCount, MAX_ELECTRONS - activeElectrons.length);
            if (available <= 0) return;

            const startIdx = getRandomInt(0, 3);
            for (let i = 0; i < available; i++) {
                const offset = END_POINTS_OFFSET[(startIdx + i) & 3];
                activeElectrons.push(new Electron(startX + offset[0], startY + offset[1], electronOptions));
            }
        }
    }

    // ===== LOOP LIFECYCLE (on-demand rendering) ===== //
    function wakeLoop() {
        idleFramesLeft = IDLE_FADE_FRAMES;
        if (!paused && rafId === null && shape.isAlive) {
            rafId = requestAnimationFrame(render);
        }
    }

    function stopLoop() {
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    // ===== SHAPE CONTROLLER ===== //
    const shape = {
        lastText: '',
        lastImage: null,
        lastMatrix: null,
        isAlive: false,

        get electronOptions() {
            return {
                speed: 2,
                color: FONT_COLOR,
                lifeTime: getRandomInt(280, 480)
            };
        },

        get cellOptions() {
            return {
                background: FONT_COLOR,
                electronCount: getRandomInt(1, 2),
                electronOptions: this.electronOptions
            };
        },

        get explodeOptions() {
            return {
                background: FONT_COLOR,
                electronCount: getRandomInt(1, 3),
                forceElectrons: true,
                electronOptions: {
                    speed: 2.5,
                    color: FONT_COLOR,
                    lifeTime: getRandomInt(450, 950)
                }
            };
        },

        init(container) {
            if (this.isAlive) return;
            elements.container = container;

            bgLayer = new FullscreenCanvas();
            mainLayer = new FullscreenCanvas();
            shapeLayer = new FullscreenCanvas({ disableScale: true, willReadFrequently: true });

            bgLayer.onResize(drawGrid);
            mainLayer.onResize(prepaint);
            bgLayer.renderIntoView(container);
            mainLayer.renderIntoView(container);

            shapeLayer.onResize(() => {
                if (this.lastText) {
                    this.fillText(this.lastText);
                } else if (this.lastImage) {
                    this.drawImage(this.lastImage);
                }
            });

            this.isAlive = true;
            prepaint();
            this.unbindEvents = handlePointer();
            wakeLoop();
        },

        clear() {
            const { lastMatrix } = this;
            this.lastText = '';
            this.lastImage = null;
            this.lastMatrix = null;
            pinnedCells.length = 0;

            if (lastMatrix) {
                this.explode(lastMatrix);
            }
            wakeLoop();
        },

        destroy() {
            if (!this.isAlive) return;
            stopLoop();
            clearTimeout(commandTimer);

            bgLayer.remove();
            mainLayer.remove();
            shapeLayer.remove();

            if (this.unbindEvents) this.unbindEvents();

            activeElectrons.length = 0;
            pinnedCells.length = 0;
            this.lastMatrix = null;
            this.lastText = '';
            this.lastImage = null;
            this.isAlive = false;
        },

        getMatrix() {
            const { width, height } = shapeLayer;
            const pixels = shapeLayer.context.getImageData(0, 0, width, height).data;
            const matrix = [];

            for (let i = 0; i < height; i += CELL_DISTANCE) {
                const rowOffset = i * width;
                for (let j = 0; j < width; j += CELL_DISTANCE) {
                    if (pixels[(j + rowOffset) * 4 + 3] > 20) {
                        matrix.push([
                            Math.floor(i / CELL_DISTANCE),
                            Math.floor(j / CELL_DISTANCE)
                        ]);
                    }
                }
            }
            return matrix;
        },

        drawImage(image) {
            if (!this.isAlive) return;
            const { naturalWidth: width, naturalHeight: height } = image;
            if (!width || !height) return;

            const scaleRatio = Math.min(
                (shapeLayer.width * 0.78) / width,
                (shapeLayer.height * 0.78) / height
            );

            this.clear();
            this.spiral();

            this.lastText = '';
            this.lastImage = image;

            shapeLayer.repaint((ctx) => {
                ctx.drawImage(
                    image,
                    (shapeLayer.width - width * scaleRatio) / 2,
                    (shapeLayer.height - height * scaleRatio) / 2,
                    width * scaleRatio,
                    height * scaleRatio
                );
                this.renderMatrix();
            });
        },

        fillText(text, { fontWeight = 'bold', fontFamily = FONT_FAMILY } = {}) {
            if (!this.isAlive) return;
            const { width, height } = shapeLayer;
            const hadText = Boolean(this.lastText);

            this.clear();

            if (text !== 0 && !text) {
                if (hadText) {
                    this.spiral({ reverse: true, lifeTime: 450, electronCount: 2 });
                }
                return;
            }

            this.spiral();
            this.lastImage = null;
            this.lastText = String(text);

            shapeLayer.repaint((ctx) => {
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.font = `${fontWeight} ${MAX_FONT_SIZE}px ${fontFamily}`;

                const measured = ctx.measureText(this.lastText).width || 1;
                const scale = width / measured;
                const fontSize = Math.min(MAX_FONT_SIZE, MAX_FONT_SIZE * scale * 0.8);

                ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
                ctx.fillText(this.lastText, width / 2, height / 2);

                this.renderMatrix();
            });
        },

        renderMatrix() {
            const matrix = (this.lastMatrix = shuffle(this.getMatrix()));
            const now = performance.now();
            for (let k = 0; k < matrix.length; k++) {
                const [i, j] = matrix[k];
                const cell = new Cell(i, j, this.cellOptions);
                cell.scheduleUpdate(now, 150, 450);
                cell.pin();
            }
            wakeLoop();
        },

        spiral({
            radius,
            increment = 0,
            reverse = false,
            lifeTime = 240,
            electronCount = 1,
            forceElectrons = true
        } = {}) {
            const { width, height } = mainLayer;
            const cols = Math.floor(width / CELL_DISTANCE);
            const rows = Math.floor(height / CELL_DISTANCE);
            const ox = Math.floor(cols / 2);
            const oy = Math.floor(rows / 2);

            let deg = getRandomInt(0, 360);
            let r = radius === undefined ? Math.floor(Math.min(cols, rows) / 3) : radius;

            const step = reverse ? 15 : -15;
            const max = Math.abs(360 / step);
            const toRad = Math.PI / 180;

            for (let cnt = 1; cnt <= max; cnt++) {
                const rad = deg * toRad;
                const i = oy + Math.floor(r * Math.sin(rad));
                const j = ox + Math.floor(r * Math.cos(rad));

                const cell = new Cell(i, j, {
                    electronCount,
                    forceElectrons,
                    background: CELL_HIGHLIGHT,
                    electronOptions: {
                        lifeTime,
                        speed: 3,
                        color: CELL_HIGHLIGHT
                    }
                });

                cell.delay(cnt * 14);
                deg += step;
                r += increment;
            }
            wakeLoop();
        },

        explode(matrix) {
            stripOld();
            const ctx = mainLayer.context;
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.fillStyle = FONT_COLOR;

            if (matrix && matrix.length) {
                const max = Math.min(40, Math.max(10, Math.floor(matrix.length / 16)));
                for (let idx = 0; idx < max; idx++) {
                    const [i, j] = matrix[idx];
                    const cell = new Cell(i, j, this.explodeOptions);
                    cell.createElectrons();
                    ctx.fillRect(cell.startX, cell.startY, CELL_SIZE, CELL_SIZE);
                }
            } else {
                const max = getRandomInt(10, 18);
                for (let idx = 0; idx < max; idx++) {
                    createRandomCell(this.explodeOptions, ctx);
                }
            }

            ctx.restore();
            wakeLoop();
        }
    };

    // ===== HELPERS ===== //
    function shuffle(array) {
        const arr = array.slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = arr[i];
            arr[i] = arr[j];
            arr[j] = tmp;
        }
        return arr;
    }

    function stripOld(limit = 800) {
        const now = performance.now();
        for (let i = activeElectrons.length - 1; i >= 0; i--) {
            if (activeElectrons[i].expireAt - now < limit) {
                swapRemove(activeElectrons, i);
            }
        }
    }

    function createRandomCell(options = {}, existingCtx = null) {
        if (activeElectrons.length >= MAX_ELECTRONS) return;
        const { width, height } = mainLayer;
        const cell = new Cell(
            getRandomInt(0, Math.floor(height / CELL_DISTANCE)),
            getRandomInt(0, Math.floor(width / CELL_DISTANCE)),
            options
        );
        cell.createElectrons();

        if (existingCtx) {
            existingCtx.fillRect(cell.startX, cell.startY, CELL_SIZE, CELL_SIZE);
        } else {
            const ctx = mainLayer.context;
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.fillStyle = cell.background;
            ctx.fillRect(cell.startX, cell.startY, CELL_SIZE, CELL_SIZE);
            ctx.restore();
        }
    }

    function drawGrid() {
        bgLayer.paint((ctx, { width, height }) => {
            ctx.fillStyle = BG_COLOR;
            ctx.fillRect(0, 0, width, height);
            ctx.fillStyle = BORDER_COLOR;

            for (let h = CELL_SIZE; h < height; h += CELL_DISTANCE) {
                ctx.fillRect(0, h, width, BORDER_WIDTH);
            }
            for (let w = CELL_SIZE; w < width; w += CELL_DISTANCE) {
                ctx.fillRect(w, 0, BORDER_WIDTH, height);
            }
        });
    }

    function drawItems(now) {
        const ctx = mainLayer.context;

        // 1. Batch-draw pinned cells due for repaint
        if (pinnedCells.length > 0) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            let lastColor = '';

            for (let i = pinnedCells.length - 1; i >= 0; i--) {
                const cell = pinnedCells[i];
                if (now >= cell.expireAt) {
                    swapRemove(pinnedCells, i);
                    continue;
                }
                if (now < cell.nextUpdate) continue;

                cell.scheduleUpdate(now);
                cell.createElectrons();

                if (cell.background !== lastColor) {
                    ctx.fillStyle = cell.background;
                    lastColor = cell.background;
                }
                ctx.fillRect(cell.startX, cell.startY, CELL_SIZE, CELL_SIZE);
            }
            ctx.restore();
        }

        // 2. Batch-draw active electrons using pre-rendered glow sprites
        if (activeElectrons.length > 0) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';

            for (let i = activeElectrons.length - 1; i >= 0; i--) {
                const e = activeElectrons[i];
                const remaining = e.expireAt - now;
                if (remaining <= 0) {
                    swapRemove(activeElectrons, i);
                    continue;
                }

                e.step();
                ctx.globalAlpha = remaining / e.lifeTime;
                const { canvas: spriteCanvas, half } = e.sprite;
                ctx.drawImage(spriteCanvas, e.x - half, e.y - half);
            }
            ctx.restore();
        }
    }

    function activateRandom(now) {
        if (!ambientEnabled || now < nextRandomAt) return;
        nextRandomAt = now + getRandomInt(400, 1100);
        createRandomCell();
    }

    function handlePointer() {
        let lastRow = -1;
        let lastCol = -1;
        const touchRecords = Object.create(null);

        function paintAt(isMove, clientX, clientY) {
            const rect = elements.container.getBoundingClientRect();
            const row = Math.floor((clientY - rect.top) / CELL_DISTANCE);
            const col = Math.floor((clientX - rect.left) / CELL_DISTANCE);

            if (isMove && row === lastRow && col === lastCol) return;
            lastRow = row;
            lastCol = col;

            const cell = new Cell(row, col, {
                background: CELL_HIGHLIGHT,
                forceElectrons: true,
                electronCount: isMove ? 1 : 3,
                electronOptions: {
                    speed: 3,
                    lifeTime: isMove ? 450 : 900,
                    color: CELL_HIGHLIGHT
                }
            });

            cell.createElectrons();
            const ctx = mainLayer.context;
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.fillStyle = cell.background;
            ctx.fillRect(cell.startX, cell.startY, CELL_SIZE, CELL_SIZE);
            ctx.restore();
            wakeLoop();
        }

        const onMouseDown = (e) => paintAt(false, e.clientX, e.clientY);
        const onMouseMove = (e) => paintAt(true, e.clientX, e.clientY);

        const onTouchStart = (e) => {
            for (let i = 0; i < e.touches.length; i++) {
                const t = e.touches[i];
                touchRecords[t.identifier] = { x: t.clientX, y: t.clientY };
                paintAt(false, t.clientX, t.clientY);
            }
        };

        const onTouchMove = (e) => {
            for (let i = 0; i < e.touches.length; i++) {
                const t = e.touches[i];
                const prev = touchRecords[t.identifier];
                if (!prev || prev.x !== t.clientX || prev.y !== t.clientY) {
                    touchRecords[t.identifier] = { x: t.clientX, y: t.clientY };
                    paintAt(true, t.clientX, t.clientY);
                }
            }
        };

        const onTouchEnd = (e) => {
            for (let i = 0; i < e.changedTouches.length; i++) {
                delete touchRecords[e.changedTouches[i].identifier];
            }
        };

        const el = elements.container;
        el.addEventListener('mousedown', onMouseDown);
        el.addEventListener('mousemove', onMouseMove);
        el.addEventListener('touchstart', onTouchStart, { passive: true });
        el.addEventListener('touchmove', onTouchMove, { passive: true });
        el.addEventListener('touchend', onTouchEnd, { passive: true });

        return function unbind() {
            el.removeEventListener('mousedown', onMouseDown);
            el.removeEventListener('mousemove', onMouseMove);
            el.removeEventListener('touchstart', onTouchStart);
            el.removeEventListener('touchmove', onTouchMove);
            el.removeEventListener('touchend', onTouchEnd);
        };
    }

    function prepaint() {
        drawGrid();
        mainLayer.clear();
    }

    function render(now) {
        if (paused || !shape.isAlive) {
            rafId = null;
            return;
        }

        mainLayer.fade(0.18);
        drawItems(now);
        activateRandom(now);

        const hasWork = pinnedCells.length > 0 || activeElectrons.length > 0 || ambientEnabled;
        if (hasWork) {
            idleFramesLeft = IDLE_FADE_FRAMES;
            rafId = requestAnimationFrame(render);
        } else if (idleFramesLeft > 0) {
            idleFramesLeft--;
            rafId = requestAnimationFrame(render);
        } else {
            // Canvas is clean and idle -> 0% CPU until next transition or interaction
            mainLayer.clear();
            rafId = null;
        }
    }

    // ===== COMMANDS & TRANSITIONS ===== //
    function queue() {
        const text = 'FENIX NINJA';
        let i = 0;
        const run = () => {
            if (i >= text.length) return;
            i++;
            if (text[i - 1] === ' ' && i < text.length) i++;
            shape.fillText(text.slice(0, i));
            commandTimer = setTimeout(run, 650);
        };
        run();
    }

    function countdown() {
        const arr = [3, 2, 1];
        let i = 0;
        const run = () => {
            if (i >= arr.length) {
                shape.clear();
                return galaxy();
            }
            shape.fillText(arr[i++]);
            commandTimer = setTimeout(run, 900);
        };
        run();
    }

    function galaxy() {
        shape.spiral({ radius: 0, increment: 1, lifeTime: 120, electronCount: 1 });
        commandTimer = setTimeout(galaxy, 32);
    }

    function ring() {
        shape.spiral();
        commandTimer = setTimeout(ring, 32);
    }

    function processImage(src) {
        const image = new Image();
        image.onload = () => shape.drawImage(image);
        image.onerror = () => shape.fillText('FNX');
        image.src = src;
    }

    function runCommand(rawValue) {
        clearTimeout(commandTimer);
        const value = (rawValue || '').trim();
        if (!value) return;

        ambientEnabled = true;
        switch (value) {
            case '#destroy':
                return shape.destroy();
            case '#init':
                return shape.init(elements.container);
            case '#explode':
                return shape.explode();
            case '#clear':
                return shape.clear();
            case '#queue':
                return queue();
            case '#countdown':
                return countdown();
            case '#galaxy':
                shape.clear();
                return galaxy();
            case '#ring':
                shape.clear();
                return ring();
            default:
                return shape.fillText(value);
        }
    }

    /**
     * Plays a crisp command transition (burst + optional short label) and
     * puts the canvas into 0% CPU standby once finished so content/videos run smoothly.
     */
    function transition(label, { duration = 700, onComplete, standby = true } = {}) {
        clearTimeout(commandTimer);
        if (!shape.isAlive) {
            if (typeof onComplete === 'function') onComplete();
            return;
        }

        ambientEnabled = false;
        paused = false;

        if (label) {
            shape.fillText(label);
        } else {
            shape.clear();
            shape.spiral({ lifeTime: 300, electronCount: 2 });
        }

        commandTimer = setTimeout(() => {
            if (standby) {
                shape.clear();
                ambientEnabled = false;
            }
            if (typeof onComplete === 'function') onComplete();
        }, duration);
    }

    function setAmbient(enabled) {
        ambientEnabled = Boolean(enabled);
        if (ambientEnabled) wakeLoop();
    }

    function pause() {
        paused = true;
        stopLoop();
    }

    function resume() {
        if (!shape.isAlive) return;
        paused = false;
        wakeLoop();
    }

    // Pause automatically when tab is hidden
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopLoop();
        } else if (!paused && shape.isAlive) {
            wakeLoop();
        }
    });

    // ===== INITIALIZATION ===== //
    function initAICanvas(options = {}) {
        elements.container = document.getElementById(options.containerId || 'ai-canvas-container');
        elements.input = document.getElementById(options.inputId || 'ai-input');
        elements.upload = document.getElementById(options.uploadId || 'ai-upload');

        if (!elements.container) return;

        shape.init(elements.container);

        if (elements.input) {
            elements.input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    const value = e.target.value;
                    e.target.value = '';
                    runCommand(value);
                }
            });
        }

        if (elements.upload) {
            elements.upload.addEventListener('change', () => {
                const file = elements.upload.files[0];
                if (!file) return;
                const objectUrl = URL.createObjectURL(file);
                const img = new Image();
                img.onload = () => {
                    shape.drawImage(img);
                    URL.revokeObjectURL(objectUrl);
                };
                img.src = objectUrl;
            });
        }
    }

    // ===== PUBLIC API ===== //
    window.AICanvas = {
        init: initAICanvas,
        destroy: () => shape.destroy(),
        loadImage: processImage,
        fillText: (text, opts) => shape.fillText(text, opts),
        clear: () => shape.clear(),
        explode: () => shape.explode(),
        spiral: (opts) => shape.spiral(opts),
        runCommand,
        transition,
        setAmbient,
        pause,
        resume,
        isRunning: () => rafId !== null
    };
})();
