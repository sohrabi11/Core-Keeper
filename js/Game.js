const Game = {


    canvas:null,
    
    ctx:null,
    
    
    ball:{},
    
    
    arena:{
    
    
        x:0,
        y:0,
        radius:150
    
    },
    
    
    
    mechanic:null,
    
    
    running:false,
    
    
    time:0,
    
    
    
    init(canvas){
    
    
    this.canvas=canvas;
    
    this.ctx=
    canvas.getContext("2d");
    
    
    
    this.resize();
    
    
    window.addEventListener(
    "resize",
    ()=>this.resize()
    );
    
    
    
    Input.init(canvas);
    
    
    },
    
    
    
    
    resize(){
    
    
    this.canvas.width =
    innerWidth;
    
    
    this.canvas.height =
    innerHeight;
    
    
    
    this.arena.x =
    innerWidth/2;
    
    
    this.arena.y =
    innerHeight/2;
    
    
    },
    
    
    
    
    start(level){
    
        UI.hideMenu();
    LevelManager.load(level);
    
    
    
    let config =
    LevelManager.current;
    
    
    
    this.time=0;
    
    
    this.running=true;
    
    
    
    this.arena.radius =
    config.radius;
    
    
    
    this.ball={
    
    
    x:this.arena.x,
    
    
    y:this.arena.y,
    
    
    vx:0,
    
    
    vy:0,
    
    
    radius:14
    
    
    };
    
    
    
    
    switch(config.type){
    
    
    case "basic":
    
    
    this.mechanic =
    new BasicWind(80);
    
    break;
    
    
    
    case "movingZone":
    
    
    this.mechanic =
    new MovingZone(
    this.arena
    );
    
    break;
    
    
    
    case "storm":
    
    
    this.mechanic =
    new Storm();
    
    break;
    
    
    
    case "gravity":
    
    
    this.mechanic =
    new Gravity(
    this.arena.x,
    this.arena.y
    );
    
    
    break;
    
    
    
    case "obstacles":
    
    
    this.mechanic =
    new Obstacles();
    
    
    break;
    
    
    
    case "chaos":
    
    
    this.mechanic =
    new Chaos(
    this.arena
    );
    
    
    break;
    
    
    }
    
    
    
    requestAnimationFrame(
    this.loop.bind(this)
    );
    
    
    
    },
    
    
    
    
    
    update(dt){
    
    
    this.time+=dt;
    
    
    
    /*
     Player Force
     */
    
    
    if(Input.active){
    
    
    let dx =
    this.ball.x -
    Input.x;
    
    
    
    let dy =
    this.ball.y -
    Input.y;
    
    
    
    let d =
    Math.sqrt(
    dx*dx+dy*dy
    );
    
    
    
    if(d>1 && d<180){
    
    
    Physics.applyForce(
    
    this.ball,
    
    dx/d*800,
    
    dy/d*800,
    
    dt
    
    );
    
    
    }
    
    
    
    }
    
    
    
    
    /*
     Level mechanic
     */
    
    
    if(
    this.mechanic
    ){
    
    
    
    if(
    this.mechanic.update
    )
    
    this.mechanic.update(dt);
    
    
    
    if(
    this.mechanic.apply
    )
    
    this.mechanic.apply(
    this.ball,
    dt
    );
    
    
    
    }
    
    
    
    
    
    Physics.move(
    this.ball,
    dt
    );
    
    
    
    Physics.drag(
    this.ball,
    0.985
    );
    
    
    
    Physics.limit(
    this.ball,
    500
    );
    
    
    
    
    
    /*
     Check arena
     */
    
    
    let dx =
    this.ball.x -
    this.arena.x;
    
    
    let dy =
    this.ball.y -
    this.arena.y;
    
    
    
    let distance =
    Math.sqrt(
    dx*dx+
    dy*dy
    );
    
    
    
    if(
    distance >
    this.arena.radius
    ){
    
    
    this.gameOver();
    
    
    }
    
    
    
    
    },
    
    
    
    
    
    gameOver(){
    
    
    this.running=false;
    
    
    alert(
    "GAME OVER"
    );
    
    
    },
    
    
    
    
    complete(){
    
    
    this.running=false;
    
    
    alert(
    "LEVEL COMPLETE"
    );
    
    
    },
    
    
    
    
    
    loop(time){
    
    
    if(!this.running)
    return;
    
    
    
    let dt =
    0.016;
    
    
    this.update(dt);
    
    
    Renderer.draw(
    this.ctx,
    this
    );
    
    
    
    requestAnimationFrame(
    this.loop.bind(this)
    );
    
    
    
    }
    
    
    
    };