class Chaos {

    constructor(arena, config = {}) {

        this.arena = arena;

        this.storm = new Storm(config.stormPower || 150);

        this.gravity = new Gravity(arena, config.gravityPower || 100);

        this.zone = new MovingZone(arena, config.zoneSpeed || 60);

    }



    update(dt) {

        this.zone.update(dt);

    }



    apply(ball, dt) {

        this.storm.apply(ball, dt);

        this.gravity.apply(ball, dt);

    }

}