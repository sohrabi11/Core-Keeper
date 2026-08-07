class Chaos {


    constructor(arena){
    
    
    this.storm =
    new Storm();
    
    
    this.gravity =
    new Gravity(
    arena.x,
    arena.y
    );
    
    
    this.zone =
    new MovingZone(
    arena
    );
    
    
    }
    
    
    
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