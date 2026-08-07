class Storm {


    constructor(){
    
    
    this.winds=[];
    
    
    for(let i=0;i<4;i++){
    
    let angle =
    Math.random()*Math.PI*2;
    
    
    this.winds.push({
    
    x:Math.cos(angle)*150,
    
    y:Math.sin(angle)*150
    
    });
    
    
    }
    
    
    }
    
    
    
    apply(ball,dt){
    
    
    for(let w of this.winds){
    
    
    Physics.applyForce(
    ball,
    w.x,
    w.y,
    dt
    );
    
    
    }
    
    
    }
    
    
    
    }