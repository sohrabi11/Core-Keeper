class Gravity {


    constructor(x,y){
    
    this.x=x;
    this.y=y;
    
    this.power=120;
    
    }
    
    
    
    apply(ball,dt){
    
    
    let dx =
    this.x-ball.x;
    
    
    let dy =
    this.y-ball.y;
    
    
    
    let d =
    Math.sqrt(
    dx*dx+
    dy*dy
    );
    
    
    
    if(d<10)
    return;
    
    
    
    Physics.applyForce(
    
    ball,
    
    dx/d*this.power,
    
    dy/d*this.power,
    
    dt
    
    );
    
    
    }
    
    
    
    }