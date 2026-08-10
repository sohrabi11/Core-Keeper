class Gravity {

    constructor(arena, power = 120) {

        this.arena = arena;

        this.power = power;

    }



    apply(ball, dt) {

        let dx = this.arena.x - ball.x;

        let dy = this.arena.y - ball.y;


        let d = Math.sqrt(dx * dx + dy * dy);


        if (d < 10) return;


        Physics.applyForce(

            ball,

            dx / d * this.power,

            dy / d * this.power,

            dt

        );

    }

}