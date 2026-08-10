const Game = {

    canvas: null,

    ctx: null,

    ball: {},

    arena: {

        x: 0,

        y: 0,

        radius: 150

    },

    mechanic: null,

    running: false,

    time: 0,

    prevTime: 0,

    score: 0,

    currentLevel: null,



    init(canvas) {

        this.canvas = canvas;

        this.ctx = canvas.getContext("2d");

        this.resize();

        window.addEventListener("resize", () => this.resize());

        Input.init(canvas);

    },



    resize() {

        this.canvas.width = innerWidth;

        this.canvas.height = innerHeight;

        this.arena.x = innerWidth / 2;

        this.arena.y = innerHeight / 2;

    },



    start(level) {

        LevelManager.load(level);

        let config = LevelManager.current;

        if (!config) return;


        this.currentLevel = config;

        this.time = 0;

        this.prevTime = 0;

        this.score = 0;

        this.running = true;

        this.arena.radius = config.arenaRadius || config.radius || 150;


        this.ball = {

            x: this.arena.x,

            y: this.arena.y,

            vx: 0,

            vy: 0,

            radius: 14

        };


        switch (config.type) {

            case "basic":

                this.mechanic = new BasicWind(config.windPower || 80, config.windChangeTime || 3);

                break;

            case "rotatingWind":

                this.mechanic = new RotatingWind(config.windPower || 80, config.windSpeed || 1.2);

                break;

            case "movingZone":

                this.mechanic = new MovingZone(this.arena, config.zoneSpeed || 70);

                break;

            case "storm":

                this.mechanic = new Storm(config.stormPower || 120);

                break;

            case "gravity":

                this.mechanic = new Gravity(this.arena, config.gravityPower || 120);

                break;

            case "obstacles":

                this.mechanic = new Obstacles(config.obstacleCount || 5);

                break;

            case "chaos":

                this.mechanic = new Chaos(this.arena, config);

                break;

            default:

                this.mechanic = null;

        }


        UI.hideMenu();

        UI.setLevelTitle(config.name);

        UI.setTimer(Math.ceil(config.duration));

        UI.setScore(0);


        requestAnimationFrame(this.loop.bind(this));

    },



    update(dt) {

        this.time += dt;

        let config = this.currentLevel;


        let force = Input.getForce(this.ball);

        if (force.x || force.y) {

            Physics.applyForce(this.ball, force.x, force.y, dt);

        }


        if (this.mechanic) {

            if (this.mechanic.update) this.mechanic.update(dt);

            if (this.mechanic.apply) this.mechanic.apply(this.ball, dt);

            if (this.mechanic.check) this.mechanic.check(this.ball);

        }


        Physics.move(this.ball, dt);

        Physics.drag(this.ball, Math.pow(0.985, dt / 0.016));

        Physics.limit(this.ball, 500);


        let dx = this.ball.x - this.arena.x;

        let dy = this.ball.y - this.arena.y;

        let distance = Math.sqrt(dx * dx + dy * dy);


        if (distance > this.arena.radius) {

            this.gameOver();

            return;

        }


        this.score += dt * (10 + 6 * Math.max(0, 1 - distance / this.arena.radius));


        if (this.time >= config.duration) {

            this.complete();

        }

    },



    gameOver() {

        this.running = false;

        setTimeout(() => this.start(this.currentLevel.id), 800);

    },



    complete() {

        this.running = false;


        let config = this.currentLevel;

        let dx = this.ball.x - this.arena.x;

        let dy = this.ball.y - this.arena.y;

        let dr = Math.sqrt(dx * dx + dy * dy);


        let stars = dr < this.arena.radius * 0.35 ? 3 : (dr < this.arena.radius * 0.7 ? 2 : 1);

        let score = Math.round(this.score);


        SaveManager.completeLevel(config.id, stars, score);

        UI.showComplete(stars, score);

    },



    loop(time) {

        if (!this.running) return;


        if (!this.prevTime) this.prevTime = time;

        let dt = Math.min((time - this.prevTime) / 1000, 0.05);

        this.prevTime = time;


        this.update(dt);


        Renderer.draw(this.ctx, this);


        let remaining = Math.max(0, Math.ceil(this.currentLevel.duration - this.time));

        UI.setTimer(remaining);

        UI.setScore(Math.round(this.score));


        requestAnimationFrame(this.loop.bind(this));

    }

};