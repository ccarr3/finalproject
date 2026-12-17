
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
var platX = 900;
var platY = 250;
var button = new GameObject();
var avatar = new GameObject(`#roll1`);
var ground = new GameObject();
var platform = new GameObject();
var wall = new GameObject();
var level = new GameObject();
var bg = [];
var bgAmount = 12;
var bgX = 0
var loseScreen = new GameObject();
var winScreen = new GameObject();
var goal = new GameObject();
var sign = new GameObject();
var bgMusic = document.getElementById("BGMusic");
var winSFX = document.getElementById("WinSound");
var loseSFX = document.getElementById("LoseSound");
var hitSFX = document.getElementById("HitSound");


function init()
{
    state = menu


    platX = 600;
    platY = 250;
    bgX = 0;

    avatar.w = 48;
    avatar.h = 48;
    avatar.canJump = true;

    loseScreen.w = 800
    loseScreen.h = 500
    
    winScreen.w = 800
    winScreen.h = 500

    level.x = 0; 
    level.y = 0;

    ground.color = `brown`;
    ground.w = c.width;
    ground.h = c.height*.25;
    ground.y = c.height - ground.h/2;
    ground.world = level
    ground.setImage(`#bigplatform`)

    sign.w = 48;
    sign.h = 48;
    sign.y = ground.y - 85;
    sign.x = ground.x - 100;
    sign.world = level;
    sign.setImage(`#sign`)

    platform.w = 200;
    platform.h = 34;
    platform.x = 9999;
    platform.color = `tan`
    platform.world = level

    wall.h = 200;
    wall.w = 34;
    wall.color = `purple`
    wall.x = 9999;
    wall.world = level

    for(var i=0; i<platAmount; i++)
    {
        platforms[i] = new GameObject();
        platforms[i].w = 200;
        platforms[i].h = 32;
        platforms[i].setImage(`#platform`)
        platX = platX + 380
        platforms[i].x = platX
        platY = platY - 100 * rand(-1.7,1.7)
        platforms[i].y = platY
        platforms[i].world = level


    }
    for(var i=0; i<bgAmount; i++)
    {
        bg[i] = new GameObject();
        bg[i].w = 800;
        bg[i].h = 500;
        bg[i].setImage(`#background`)
        bg[i].x = bgX
        bgX = bgX + 500


    }

    goal.w = 40;
    goal.h = 160;
    goal.x = platX + 100
    goal.y = platY - 100
    goal.world = level
    goal.setImage(`#goal`)
    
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
    hitSFX.currentTime = 0;
    hitSFX.play();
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
    if(sp == true)
    {
        bgMusic.currentTime = 0;
        bgMusic.loop = true;
        bgMusic.play();
        state = game;
    }
    button.setImage(`#title`);
    button.graphic();
}

function win()
{
    winScreen.setImage(`#winscreen`);
    winScreen.graphic();
    bgMusic.pause();

    setTimeout(restartFromScreen, 500)
}
function lose()
{
    loseScreen.setImage(`#losescreen`);
    loseScreen.graphic();
    bgMusic.pause();

    setTimeout(restartFromScreen, 500)
}

function restartFromScreen(){
    if(state == win||state == lose){
        if(sp == true){
            init();
        }
    }
}


function game()
{
    

    console.log(avatar.y)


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
        for(var i = 0; i< platforms.length; i++){
            while(platforms[i].isOverPoint(avatar.bottom()) && avatar.vy >= 0)
            {
                //avatar.vy = 0;
                avatar.y--;
                offset.y--;
                //avatar.canJump = true;
                squish();
        
            }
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
    
    for(var i = 0; i<bg.length; i++){
        bg[i].graphic();
    }
    for(var i = 0; i< platforms.length; i++){
        platforms[i].graphic();
    }
    
    ground.graphic();
    platform.render();
    wall.render();
    avatar.graphic();
    goal.graphic();
    sign.graphic();

    if(avatar.y >= 410){
    loseSFX.currentTime = 0;
    loseSFX.play();
    state = lose;
    }

    if(goal.isOverPoint(avatar.right()) && avatar.vy >= 0)
    {
    winSFX.currentTime = 0;
    winSFX.play();
    state = win;
    }

    

}
