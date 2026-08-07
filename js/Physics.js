const Physics = {


    applyForce(obj,fx,fy,dt){
    
    
    obj.vx += fx * dt;
    
    obj.vy += fy * dt;
    
    
    },
    
    
    
    move(obj,dt){
    
    
    obj.x += obj.vx * dt;
    
    obj.y += obj.vy * dt;
    
    
    },
    
    
    
    limit(obj,max){
    
    
    let speed =
    Math.sqrt(
    obj.vx*obj.vx+
    obj.vy*obj.vy
    );
    
    
    
    if(speed>max){
    
    
    obj.vx =
    obj.vx/speed*max;
    
    
    obj.vy =
    obj.vy/speed*max;
    
    
    }
    
    
    },
    
    
    
    drag(obj,value){
    
    
    obj.vx*=value;
    
    obj.vy*=value;
    
    
    }
    
    
    
    };