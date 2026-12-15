class Obstacles {


    constructor(count=6,arena=Game.arena){
    
    this.items=[];
    
    
    for(let i=0;i<count;i++){
    
    
    this.items.push({
    
    x:
    arena.x+(Math.random()-.5)*arena.radius*1.35,
    
    y:
    arena.y+(Math.random()-.5)*arena.radius*1.35,
    
    r:20
    
    });
    
    
    }
    
    
    }
    
    
    
    draw(ctx){
    
    
    ctx.fillStyle="#ffb27b";
    
    
    for(let o of this.items){
    
    
    ctx.beginPath();
    
    
    ctx.shadowColor="#ff8e69";ctx.shadowBlur=15;
    ctx.arc(
    o.x,
    o.y,
    o.r,
    0,
    Math.PI*2
    );
    
    
    ctx.fill();
    
    
    }
    ctx.shadowBlur=0;
    
    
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
