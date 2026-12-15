class RotatingWind {

    constructor(power = 80, speed = 1.2) {

        this.power = power;

        this.speed = speed;

        this.angle = 0;

    }



    update(dt) {

        this.angle += dt * this.speed;

    }



    apply(ball, dt) {

        Physics.applyForce(

            ball,

            Math.cos(this.angle) * this.power,

            Math.sin(this.angle) * this.power,

            dt

        );

    }

}