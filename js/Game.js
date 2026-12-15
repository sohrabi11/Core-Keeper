const Game = {
    canvas: null, ctx: null, ball: {}, arena: { x: 0, y: 0, radius: 150 }, mechanic: null,
    running: false, time: 0, elapsed: 0, score: 0, lastFrame: 0, pulse: 0,

    init(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.resize();
        window.addEventListener("resize", () => this.resize());
        Input.init(canvas);
    },

    resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.canvas.width = Math.round(innerWidth * dpr);
        this.canvas.height = Math.round(innerHeight * dpr);
        this.canvas.style.width = `${innerWidth}px`;
        this.canvas.style.height = `${innerHeight}px`;
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        this.arena.x = innerWidth / 2;
        this.arena.y = innerHeight / 2;
    },

    start(level) {
        const config = LevelManager.load(level);
        if (!config) return;
        UI.hideMenu();
        UI.hideComplete();
        this.time = 0;
        this.elapsed = 0;
        this.score = 0;
        this.running = true;
        this.arena.radius = Math.min(config.arenaRadius || 150, innerWidth * .38, innerHeight * .34);
        this.arena.x = innerWidth / 2; this.arena.y = innerHeight / 2;
        this.ball = { x: this.arena.x, y: this.arena.y, vx: 0, vy: 0, radius: 14 };
        this.mechanic = null;
        const power = config.windPower || 80;
        switch (config.type) {
            case "wind": case "rotatingWind": case "smallArena": case "blackout":
                this.mechanic = new BasicWind(power, config.windChangeTime || 3);
                if (config.type === "rotatingWind") this.mechanic.rotating = true;
                break;
            case "movingZone": this.mechanic = new MovingZone(this.arena); break;
            case "storm": this.mechanic = new Storm(config.windCount || 4, config.stormPower || 120); break;
            case "gravity": this.mechanic = new Gravity(this.arena.x, this.arena.y, config.gravityPower || 120); break;
            case "obstacles": this.mechanic = new Obstacles(config.obstacleCount || 6, this.arena); break;
            case "dualBall": this.mechanic = new BasicWind(power, 2); this.extraBall = { x: this.arena.x + 30, y: this.arena.y, vx: 0, vy: 0, radius: 11 }; break;
            case "chaos": this.mechanic = new Chaos(this.arena); break;
            default: this.mechanic = new BasicWind(power); break;
        }
        UI.setLevelTitle(config.name);
        this.lastFrame = performance.now();
        requestAnimationFrame(this.loop.bind(this));
    },

    update(dt) {
        const config = LevelManager.current;
        this.elapsed += dt;
        this.time = Math.max(0, config.duration - this.elapsed);
        this.pulse += dt;
        const force = Input.getForce(this.ball);
        if (force.x || force.y) Physics.applyForce(this.ball, force.x, force.y, dt);
        if (this.mechanic?.update) this.mechanic.update(dt, this.ball);
        if (this.mechanic instanceof Chaos) this.mechanic.update(dt, this.ball);
        if (this.mechanic?.apply) this.mechanic.apply(this.ball, dt);
        Physics.move(this.ball, dt);
        Physics.drag(this.ball, .985);
        Physics.limit(this.ball, 500);
        if (this.mechanic?.check) this.mechanic.check(this.ball);
        if (this.extraBall) {
            const f = Input.getForce(this.extraBall);
            if (f.x || f.y) Physics.applyForce(this.extraBall, f.x, f.y, dt);
            this.mechanic?.apply?.(this.extraBall, dt);
            Physics.move(this.extraBall, dt); Physics.drag(this.extraBall, .985); Physics.limit(this.extraBall, 500);
            if (this.outOfBounds(this.extraBall)) return this.gameOver();
        }
        if (this.outOfBounds(this.ball)) return this.gameOver();
        this.score = Math.floor(this.elapsed * 100);
        document.getElementById("timer").textContent = `${this.time.toFixed(1)}s`;
        document.getElementById("score").textContent = `Score ${this.score.toLocaleString()}`;
        if (this.time <= 0) this.complete();
    },

    outOfBounds(ball) {
        const dx = ball.x - this.arena.x, dy = ball.y - this.arena.y;
        return Math.hypot(dx, dy) + ball.radius > this.arena.radius;
    },

    gameOver() {
        this.running = false;
        this.extraBall = null;
        UI.showResult(false, this.score, Math.max(0, this.time));
    },

    complete() {
        this.running = false;
        this.extraBall = null;
        const stars = this.elapsed < LevelManager.current.duration * .55 ? 3 : this.elapsed < LevelManager.current.duration * .8 ? 2 : 1;
        SaveManager.completeLevel(LevelManager.current.id, stars, this.score);
        UI.showResult(true, this.score, stars);
    },

    loop(now) {
        if (!this.running) return;
        const dt = Math.min((now - this.lastFrame) / 1000, .033);
        this.lastFrame = now;
        this.update(dt);
        Renderer.draw(this.ctx, this);
        if (this.running) requestAnimationFrame(this.loop.bind(this));
    }
};
