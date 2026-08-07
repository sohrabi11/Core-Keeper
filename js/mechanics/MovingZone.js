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
    
    
    
    }