class Gravity {


    constructor(x,y,power=120){
    
    this.x=x;
    this.y=y;
    
    this.power=power;
    
    }

    draw(ctx){
        ctx.save();ctx.translate(this.x,this.y);ctx.rotate(Game.pulse*.35);ctx.strokeStyle="rgba(196,156,255,.55)";ctx.lineWidth=2;
        for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,0,18+i*9,8+i*5,0,0,Math.PI*2);ctx.stroke();}
        ctx.beginPath();ctx.arc(0,0,5,0,Math.PI*2);ctx.fillStyle="#cf9dff";ctx.shadowColor="#ba83ff";ctx.shadowBlur=15;ctx.fill();ctx.restore();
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
