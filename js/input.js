const Input = {


    x:0,

    y:0,


    active:false,



    init(canvas){



        canvas.addEventListener(
            "mousemove",
            e=>{


                this.x =
                    e.clientX;


                this.y =
                    e.clientY;


                this.active = true;


            }
        );






        canvas.addEventListener(
            "mousedown",
            e=>{


                this.x =
                    e.clientX;


                this.y =
                    e.clientY;


                this.active = true;


            }
        );






        canvas.addEventListener(
            "mouseup",
            ()=>{


                this.active = false;


            }
        );








        canvas.addEventListener(
            "touchstart",
            e=>{


                const touch =
                    e.touches[0];


                this.x =
                    touch.clientX;


                this.y =
                    touch.clientY;



                this.active = true;



            }
        );







        canvas.addEventListener(
            "touchmove",
            e=>{


                e.preventDefault();



                const touch =
                    e.touches[0];



                this.x =
                    touch.clientX;



                this.y =
                    touch.clientY;



            },
            {
                passive:false
            }
        );







        canvas.addEventListener(
            "touchend",
            ()=>{


                this.active = false;


            }
        );



    },





    getForce(ball){


        if(!this.active)
            return {
                x:0,
                y:0
            };





        let dx =
            ball.x -
            this.x;



        let dy =
            ball.y -
            this.y;



        let distance =
            Math.sqrt(
                dx*dx +
                dy*dy
            );





        if(distance > 200)
        {

            return {
                x:0,
                y:0
            };


        }






        if(distance < 1)
        {

            distance = 1;

        }







        const power = 700;





        return {


            x:
            (dx / distance)
            *
            power,



            y:
            (dy / distance)
            *
            power



        };



    }



};