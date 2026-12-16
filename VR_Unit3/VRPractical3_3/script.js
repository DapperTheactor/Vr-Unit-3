let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let rockets = [];
let ufos =[];
let dart;
let camera;
let enemies = []
let ammo_boxes = []
let ammo_count = 3
let enemy_killed = 0;
let time_text
let t = 60
let hit = 1;
let s = 0;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene"); 
  camera = document.querySelector("a-camera");
  time_text = document.getElementById("time");
  score = document.getElementById("score");

// this code is use to call the dart when ammo is 0 then wit does not call it  
  window.addEventListener("keydown",function(e){

    if(e.key == " " && ammo_count > 0  ){
      dart = new Dart();
      ammo_count--;
    }
  })
  
function countdown(){
  score_text.setAttribute("value",`score: ${hit}`);
  s++;
  setTimeout(countdown,1000);
}

function countdown(){
  time_text.setAttribute("value",`Time: ${t}`);
  t--;
  setTimeout(countdown,1000);
}

    for(let i =0; i < 100; i++){
    let x = rnd(-100,100);
    let y = rnd(50,0)
    let z = rnd(-100,100);
    let speed = rnd(2,6) / 100;
    rocket = new Rocket(x,y,z);
    rockets.push(rocket);
  }

    for(let i =0; i < 100; i++){
    let x = rnd(-100,100);
    let y = rnd(50,10)
    let z = rnd(-100,100);
    let speed = rnd(2,6) / 100;
    ufo = new Ufo(x,y,z);
    ufos.push(ufo);
  }

  loop();
})

function loop(){
 for(let rocket of rockets){
  if(dart && distance(rocket.obj,dart.obj) < 1){
      rocket.obj.setAttribute("opacity",0);
  rocket.launch();
 }
}

if(dart){
    dart.fire();
  }

 for(let ufo of ufos){
  ufo.invade();
  loop()
 }
  window.requestAnimationFrame( loop );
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