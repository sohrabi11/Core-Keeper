class MovingZone {


    constructor(arena){
    
    this.arena=arena;
    
    this.time=0;
    
    }
    
    
    
    update(dt){
    
    this.time+=dt;
    
    
    this.arena.x =
    innerWidth/2 +
    Math.cos(this.time)
    *100;
    
    
    this.arena.y =
    innerHeight/2 +
    Math.sin(this.time)
    *70;
    
    
    }

    draw(ctx){
        const r=this.arena.radius;ctx.save();ctx.globalAlpha=.7;ctx.strokeStyle="#ffd477";ctx.lineWidth=3;ctx.setLineDash([8,8]);
        ctx.beginPath();ctx.arc(this.arena.x,this.arena.y,r,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
        ctx.beginPath();ctx.arc(this.arena.x,this.arena.y,r+5,Game.pulse,Game.pulse+Math.PI*.65);ctx.strokeStyle="#fff0c4";ctx.lineWidth=2;ctx.stroke();ctx.restore();
    }
    
    
    
    }
