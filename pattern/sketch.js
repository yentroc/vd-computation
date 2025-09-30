// moving pattern project

const GRID = 8; 
const CELL = 1080 / GRID;
// 1080 / 2 = 540

function setup() {
  createCanvas(1080, 1080);
  noStroke();
  frameRate(2);
  //noLoop();
}

function draw() {
  background(255,255,220);
  const cz = random(40,CELL);
  const sz = random(40,CELL);

  for (let gy = 0; gy < GRID; gy++) {
    for (let gx= 0; gx < GRID; gx++) {

    //THIS CODE IS RUN 4 TIMES IN TOTAL WITH DOUBLE LOOP

    //console.log('gy= '+gy);
    const cy = gy * CELL + CELL / 2;
    const cx = gx * CELL + CELL / 2;
    //circle(cx, cy, random(300, 500));
    //translate(cx, cy);


    // 0 * 540 + 540 / 2
    // 0 + 270

    push();
    blendMode(MULTIPLY);
    fill('cyan');
    circle(cx, cy, cz);
    pop();

    push();
    blendMode(MULTIPLY);
    translate(cx,cy);
    fill('pink');
    rectMode(CENTER);
    //const sz = random(300,cz);
    rect(0, 0, sz, sz);
    pop();
    }
  }
}

function keyPressed() {
  if (key == 's') {
    saveGif('mySketch', 5);
  }
}