class Chaos {


    constructor(arena){
    
    
    this.storm =
    new Storm(4,150);
    
    
    this.gravity =
    new Gravity(
    arena.x,
    arena.y,100
    );
    
    
    this.zone =
    new MovingZone(
    arena
    );
    
    
    }

    draw(ctx){this.storm.draw(ctx);this.gravity.draw(ctx);this.zone.draw(ctx);}
    
    
    
    update(dt,ball){
    
    
    this.storm.apply(
    ball,
    dt
    );
    
    
    this.gravity.apply(
    ball,
    dt
    );
    
    
    this.zone.update(
    dt
    );
    
    
    }
    
    
    
    }
