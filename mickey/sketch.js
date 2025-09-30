// mickey mouse project

function setup() {
  createCanvas(600, 800);
  //background(222);
  background(152, 219, 154);
  noStroke();

  // Order of code matters, top to bottom
  // overriding previous properties as it goes down the code lines 
  //strokeWeight(10);
  //point(20,20);


  //line(30,30,570,770);
  //line(x1,y1,x2,y2);

  //triangle (80, 225, 108, 110, 136, 225);


}

//let x = 1;
function draw() {
  //background(222);

  //text(x,10,10);
  //x = x + 1;

  //background(mouseX/2.35);

  // ears
  fill('black');
  circle(390,130,180);
  circle(160,130,180);

  //face
  fill('black');
  circle(280,290,300);

  fill('#F4E2C2');
  circle(280,290,260);

  fill('white');
  circle(220,250,60);
  circle(330,250,60);

  fill('black');
  circle(220,250,30);
  circle(330,250,30);



  // nose
  fill('black');
  circle(280, 315, 30);


  // mouth
  fill('red');
  circle(280, 370, 50);

  // body
  fill('black');
  circle(280,580,310);

  fill('red');
  circle(280,580,230);

  fill('white');
  circle(230,610,40);
  circle(320,610,40);


  // arms 
  fill('white');
  circle(130,510,100);

  fill('white');
  circle(430,510,100);


  // shoes
  fill('yellow');
  circle(350,750,70);

  fill('yellow');
  circle(200,750,70);

}



