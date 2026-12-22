let rnd = (l,u) => Math.random() * (u-l) + l
let scene, camera, bullet, enemies = [], ammo_count = 20, blocks = [] ;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");

  window.addEventListener("keydown",function(e){
    //the player can fire if they have ammor base of 20
    if(e.key == " " && ammo_count > 0  ){
      bullet = new Bullet();
      ammo_count--;
    }
  })
  
for(let i = 0; i < 40; i++){
    let x = rnd(-100,100);
    let z = rnd(-100,100);
    blocks.push(new Block(x,z));
  }
  setTimeout(loop,100);

  setTimeout(countdown,100);
})





function loop(){
  if(bullet){
    bullet.fire();
  }
 
   for(let block of blocks){
    if(bullet && distance(block.obj,bullet.obj) < 1){
      block.obj.setAttribute("opacity",0);
      bullet.obj.setAttribute("opacity",0);
    }
  }

  window.requestAnimationFrame(loop);
}

function countdown(){

  setTimeout(countdown,1000);
}

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}