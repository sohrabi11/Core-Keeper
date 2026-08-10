class BasicWind {


constructor(power = 80, changeTime = 3) {

        this.power = power;

        this.changeTime = changeTime;

        this.change();

    }
    
    
    
    change(){
    
    let angle =
    Math.random()*Math.PI*2;
    
    
    this.x =
    Math.cos(angle)
    *this.power;
    
    
    this.y =
    Math.sin(angle)
    *this.power;
    
    
    }
    
    
    
update(dt) {

        this.timer = (this.timer || 0) + dt;


        if (this.timer > this.changeTime) {

            this.timer = 0;

            this.change();

        }

    }
    
    
    
    apply(ball,dt){
    
    
    Physics.applyForce(
        ball,
        this.x,
        this.y,
        dt
    );
    
    
    }
    
    
    
    }