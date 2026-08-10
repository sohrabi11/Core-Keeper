class Obstacles {


    constructor(count = 5) {

        this.items = [];


        for (let i = 0; i < count; i++) {
    
    
    this.items.push({
    
    x:
    Math.random()*innerWidth,
    
    y:
    Math.random()*innerHeight,
    
    r:20
    
    });
    
    
    }
    
    
    }
    
    
    
    draw(ctx){
    
    
    ctx.fillStyle=
    "gray";
    
    
    for(let o of this.items){
    
    
    ctx.beginPath();
    
    
    ctx.arc(
    o.x,
    o.y,
    o.r,
    0,
    Math.PI*2
    );
    
    
    ctx.fill();
    
    
    }
    
    
    }
    
    
    
    check(ball){
    
    
    for(let o of this.items){
    
    
    let dx =
    ball.x-o.x;
    
    
    let dy =
    ball.y-o.y;
    
    
    let d =
    Math.sqrt(
    dx*dx+dy*dy
    );
    
    
    
    if(
    d <
    ball.radius+o.r
    ){
    
    ball.vx*=-1;
    
    ball.vy*=-1;
    
    
    }
    
    }
    
    
    }
    
    
    }