class Storm {

    constructor(power = 120) {

        this.power = power;

        this.winds = [];


        for (let i = 0; i < 4; i++) {

            let angle = Math.random() * Math.PI * 2;

            this.winds.push({

                x: Math.cos(angle),

                y: Math.sin(angle)

            });

        }

    }



    apply(ball, dt) {

        for (let w of this.winds) {

            Physics.applyForce(

                ball,

                w.x * this.power,

                w.y * this.power,

                dt

            );

        }

    }

}