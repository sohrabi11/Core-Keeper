const Renderer = {


    draw(ctx,game){
    
    
    
    ctx.clearRect(
    0,
    0,
    innerWidth,
    innerHeight
    );
    
    
    
    
    
    // background
    
    ctx.fillStyle =
    "#10131a";
    
    
    ctx.fillRect(
    0,
    0,
    innerWidth,
    innerHeight
    );
    
    
    
    
    
    // Arena
    
    
    ctx.beginPath();
    
    
    ctx.arc(
    
    game.arena.x,
    
    game.arena.y,
    
    game.arena.radius,
    
    0,
    
    Math.PI*2
    
    );
    
    
    
    ctx.strokeStyle =
    "rgba(255,255,255,.5)";
    
    
    ctx.lineWidth=3;
    
    
    ctx.stroke();
    
    
    
    
    
    
    // Ball
    
    
    ctx.beginPath();
    
    
    ctx.arc(
    
    game.ball.x,
    
    game.ball.y,
    
    game.ball.radius,
    
    0,
    
    Math.PI*2
    
    );
    
    
    
    ctx.fillStyle =
    "#6f85ff";
    
    
    ctx.fill();
    
    
    
    
    
    // Obstacles
    
    
    if(
    game.mechanic instanceof Obstacles
    ){
    
    
    game.mechanic.draw(ctx);
    
    
    }
    
    
    
    
    }
    
    
    };