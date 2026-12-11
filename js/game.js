
var c = document.querySelector(`canvas`)
var ctx = c.getContext(`2d`)
var fps = 1000/60
var timer = setInterval(main, fps)
var bounceTime = setInterval(bounceCheck, fps)

function bounceCheck(){
    if(bounce < avatar.vy){
        bounce = avatar.vy;
    }
    if(avatar.vy > 28){
          avatar.vy = 28;
    }
    if(avatar.vy < -28){
          avatar.vy = -28;
    }
    // if(avatar.vy < 0){
    //     bounce = 0
    // }
    if(bounce < 12){
         //if(avatar.vy > 12){
             bounce = 12
         //}
     }
    if(bounce > 25){
             bounce = 25
     }
    }
    
    function main()
    {
    ctx.clearRect(0,0,c.width,c.height); 
    // console.log("x" + avatar.x)
    // console.log("y" + avatar.y)
    procAnim();
    state()
}

//setup
var state;
var rotation = 0;
var playerSprite = `#roll1`;
var bounce = 0;
var squishCooldown = 0;
var platforms = [];
var platAmount = 20;
var button = new GameObject();
var avatar = new GameObject(`#roll1`);
var ground = new GameObject();
var platform = new GameObject();
var wall = new GameObject();
var level = new GameObject();


function init()
{
    state = menu

    avatar.w = 48;
    avatar.h = 48;
    avatar.canJump = true;

    level.x = 0; 
    level.y = 0;

    ground.color = `brown`;
    ground.w = c.width;
    ground.h = c.height*.25;
    ground.y = c.height - ground.h/2;
    ground.world = level

    platform.w = 200;
    platform.h = 34;
    platform.color = `tan`
    platform.world = level

    wall.h = 200;
    wall.w = 34;
    wall.color = `purple`
    wall.x = 600;
    wall.world = level

    for(var i=0; i<platAmount; i++)
    {
        platforms[i] = new GameObject();
        platforms[i].w = 200;
        platforms[i].h = 34;
        platforms[i].color = (`green`)
        if(i=-1){
            platforms[i].x = 800
        }else{
            platforms[i].x = platforms[i+1].x - 100
        }
        platforms[i].world = level
        
    }

}

init();

function procAnim(){
    if(avatar.vy < 12){
    if(rotation >=0 && rotation<=1){
        playerSprite = `#roll1`;
    }
    if(rotation >=1 && rotation<=2){
        playerSprite = `#roll2`;
    }
    if(rotation >=2 && rotation<=3){
        playerSprite = `#roll3`;
    }
    if(rotation >=3 && rotation<=4){
        playerSprite = `#roll4`;
    }
    if(rotation >4){
        rotation = 0.1
    }
    if(rotation <0){
        rotation = 4
    }
    }
    if(avatar.vy >= 15){
    playerSprite = `#fall`;
    }
    if(avatar.vy <= -20){
    playerSprite = `#jump`;
    }
    avatar.setImage(playerSprite);
}

function squish(){
    avatar.setImage(`#squish`);
    setTimeout(unsquish, 50);
}
function unsquish(){
    procAnim();
    avatar.canJump = true;
}

/*---------------Game Screens (states)----------------*/
function menu()
{
    if(clicked(button))
    {
        state = game;
    }
    button.render()
}

function win()
{

}
function lose()
{

}

function game()
{
    if(avatar.canJump == true)
    {
        avatar.canJump = false;
        if(sp == true){
            avatar.vy = bounce * -1;
            bounce = bounce * 1;
        }
        else{
            avatar.vy = bounce * -0.9;
            bounce = bounce* 0.9
        }
        
    }

    if(a == true)
    {
        avatar.vx += -1;
        rotation += -0.15;

    }
    if(d == true)
    {
        avatar.vx += 1;
        rotation += 0.15;

    }
    if(sp == true && avatar.canJump == false)
    {
        avatar.vy += 0.5
    }

    avatar.vx *= .85;
    avatar.vy += 1;
    avatar.move();

    //used to move the level. 
    var offset = {x:avatar.vx, y:avatar.vy}

    while(ground.isOverPoint(avatar.bottom()))
    {
        //avatar.vy = 0;
        avatar.y--;
        offset.y--;
        //avatar.canJump = true;
        squish();

    }
    while(platform.isOverPoint(avatar.bottom()) && avatar.vy >= 0)
    {
        //avatar.vy = 0;
        avatar.y--;
        offset.y--;
        //avatar.canJump = true;
        squish();

    }
    while(wall.isOverPoint(avatar.right()) && avatar.vx >= 0)
     {
         avatar.vx = avatar.vx * -0.01;
         avatar.x--;
         offset.x--;
     }

    /*-------Level movement threshold----*/
    //if(avatar.x > 500 || avatar.x < 300)
    //{
        //Level movement code
        //level.x -= offset.x;
        //avatar.x -= offset.x;
        //level.y -= offset.y;
        //avatar.y -= offset.y;
    //}

    //----- Camera Code -----------
        var dx = c.width/2 - avatar.x
        var dy = c.height/2 - avatar.y
        
        level.x += dx*.05; 
        avatar.x += dx*.05; 
        level.y += dy*.15; 
        avatar.y += dy*.15; 
    //----------------------------*/
    
    for(var i = 0; i< platforms.length; i++){
        platforms[i].render();
        console.log(platforms[i].x, platforms[i].y, platforms[i].w, platforms[i].h);
    }

    ground.render();
   // platform.render();
    wall.render();
    avatar.graphic();
    
}
