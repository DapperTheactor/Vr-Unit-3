let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene;
let rockets = [];
let ufos =[];
let houses =[];


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")

  for(let r = -10; r < 10; r += 9)
  for(let c = -10; c < 10; c += 9)
  houses.push(new House(r,0,c))

 for(let i =0; i < 100; i++){
    let x = rnd(-20,50);
    let y = rnd(20,40)
    let z = rnd(-20,50);
    let speed = rnd(1,20) / 100;
    ufo = new Ufo(x,y,z);
    ufos.push(ufo);
  }
  
  for(let i =0; i < 100; i++){
    let x = rnd(-20,50);
    let y = rnd(6,40)
    let z = rnd(-20,50);
    let speed = rnd(2,6) / 100;
    rocket = new Rocket(x,y,z);
    rockets.push(rocket);
  }

      
  loop();
})
function loop(){
  for(let house of houses){
   house.update();
  }

  for(let ufo of ufos){
   ufo.invade();
  }

  for(let rocket of rockets){
   rocket.launch();
  }

    
  window.requestAnimationFrame(loop);
}