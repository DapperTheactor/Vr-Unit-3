let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let rockets = [];
let ufos =[];
let dart;
let camera;
let hit=0;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene"); 
  camera = document.querySelector("a-camera");

// window.onclick = ()=>{
//     dart = new Dart();
//   } 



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

window.onload = function() {
  let savedScore = localStorage.getItem("score");
  if (savedScore) {
    this.hit = parseInt(savedScore, 10);
    score.setAttribute("value", `score: ${this.hit}`);
  }
};

function loop(){
 for(let rocket of rockets){
  rocket.launch();
  hit ++;
 }
 for(let ufo of ufos){
  ufo.invade();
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