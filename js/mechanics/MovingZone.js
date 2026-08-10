class MovingZone {

    constructor(arena, speed = 70) {

        this.arena = arena;

        this.speed = speed;

        this.time = 0;

    }



    update(dt) {

        this.time += dt;


        this.arena.x =

            innerWidth / 2 +

            Math.cos(this.time) * this.speed * 1.4;


        this.arena.y =

            innerHeight / 2 +

            Math.sin(this.time) * this.speed;

    }

}