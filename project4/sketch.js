function setup() 
{
  createCanvas(600, 400);
  colorMode(RGB); 
}

function draw() 
{
  let bg1 = color('#44ACFF');
  let bg2 = color('#1E5B8A');
  let bgMix = (sin(millis() * 0.001) + 1) / 2; 
  
  background(lerpColor(bg1, bg2, bgMix));

  stroke(25, 25, 25);
  strokeWeight(1);
  
  line(400, 0, 400, 400);
  line(0, 100, 600, 100);
  line(0, 300, 600, 300);

  let cPink1 = color('#FE9EC7');
  let cPink2 = color('#FFB6C1');
  
  let myPink = lerpColor(cPink1, cPink2, (cos(millis() * 0.001) + 1) / 2);

  fill(myPink);
  square(0, 0, 100);
  square(300, 200, 100);
  square(400, 0, 200);

  let candySize = sin(frameCount * 0.08) * 20;
  
  arc(300, 300, 200 + candySize, 200 + candySize, 0, PI);

  triangle(200, 300, 200, 200, 100, 300);
  triangle(100, 300, 100, 400, 200, 400);

  let chocoY = sin(frameCount * 0.05) * 8; 
  
  fill('#FFC570');

  
  rect(410, 10 + chocoY, 80, 80);
  rect(510, 110 + chocoY, 80, 80);
  
  fill(255);
  
  rect(510, 10 + chocoY, 80, 80);
  rect(410, 110 + chocoY, 80, 80);

  fill(myPink);
  
  line(410, 10 + chocoY, 490, 90 + chocoY); 
  line(490, 10 + chocoY, 410, 90 + chocoY);
  line(510, 10 + chocoY, 590, 90 + chocoY); 
  line(590, 10 + chocoY, 510, 90 + chocoY);
  line(410, 110 + chocoY, 490, 190 + chocoY); 
  line(490, 110 + chocoY, 410, 190 + chocoY);
  line(510, 110 + chocoY, 590, 190 + chocoY); 
  line(590, 110 + chocoY, 510, 190 + chocoY);
  
  rect(420, 20 + chocoY, 60, 60); 
  rect(520, 20 + chocoY, 60, 60);
  rect(420, 120 + chocoY, 60, 60); 
  rect(520, 120 + chocoY, 60, 60);

  fill('#FFC570');
  
  quad(300, 200, 350, 200, 300, 300, 350, 300);
  quad(350, 200, 400, 200, 350, 300, 400, 300);

  let sunX = cos(frameCount * 0.05) * 10;
  fill('#FFC570');
  
  triangle(250 + sunX, 10, 215 + sunX, 70, 285 + sunX, 70);
  triangle(250 + sunX, 90, 215 + sunX, 30, 285 + sunX, 30);
  circle(250 + sunX, 50, 50);
  fill(255, 255, 255, random(150, 255));
  circle(255 + sunX, 40, 10);


  let starSize = sin(frameCount * 0.1) * 10;
  fill('#FFC570');
  
  ellipse(350, 50, 70 + starSize, 20 + starSize * 0.3);
  ellipse(350, 50, 20 + starSize * 0.3, 70 + starSize);
  fill(255, 255, 255, random(150, 255));
  circle(350, 50, 10 + starSize * 0.2);

  let yellowSize = sin(frameCount * 0.1) * 10;
  let yellowAlpha = 150 + sin(millis() * 0.0015) * 105; 
  fill(255, 197, 112, yellowAlpha); 
  arc(0, 0, 60 + yellowSize, 60 + yellowSize, 0, PI);
  arc(100, 0, 60 + yellowSize, 60 + yellowSize, radians(90), radians(180));
  arc(100, 100, 60 + yellowSize, 60 + yellowSize, radians(180), radians(270));
  arc(0, 100, 60 + yellowSize, 60 + yellowSize, radians(270), radians(360));

  fill('#FFC570'); 
  
  rect(100, 100, 100, 100);
  rect(0, 200, 100, 200);

  quad(500, 300, 600, 200, 600, 400, 500, 400);
  arc(100, 200, 200, 200, radians(180), radians(270));

  let greenY = sin(frameCount * 0.05) * -15; 
  fill('#A0D585');
  ellipse(500, 350 + greenY, 100, 100);
  quad(465, 310 + greenY, 480, 299 + greenY, 525, 397 + greenY, 510, 405 + greenY);
  
  fill(255, 255, 255, random(150, 255));
  ellipse(500, 310 + greenY, 10, 10);
  ellipse(520, 320 + greenY, 15, 20);

  fill('#A0D585');
  arc(0, 400, 170, 170, radians(-90), 0);
  quad(-10, 400, 10, 410, 80, 350, 60, 326);
  rect(100, 0, 100, 100);
  rect(200, 100, 100, 200);
 
  fill(255); 
  arc(300, 300, 150 + candySize * 0.75, 150 + candySize * 0.75, 0, PI);
  fill(myPink); 
  arc(300, 300, 100 + candySize * 0.5, 100 + candySize * 0.5, 0, PI);
  fill(255); 
  arc(300, 300, 50 + candySize * 0.25, 50 + candySize * 0.25, 0, PI);

  fill(myPink);
  quad(200, 100, 250, 100, 200, 200, 250, 200);
  quad(250, 100, 300, 100, 250, 200, 300, 200);
  quad(200, 200, 250, 200, 200, 300, 250, 300);
  quad(250, 200, 300, 200, 250, 300, 300, 300);

  let angle = radians(-frameCount * 0.8);
  fill('#FFC570');
  
  arc(400, 200, 200, 200, radians(8) + angle, radians(83) + angle);
  
  arc(400, 200, 200, 200, radians(187) + angle, radians(263) + angle);
  
  fill(255);
  
  arc(400, 200, 200, 200, radians(10) + angle, radians(20) + angle);
  arc(400, 200, 200, 200, radians(30) + angle, radians(40) + angle);
  arc(400, 200, 200, 200, radians(50) + angle, radians(60) + angle);
  arc(400, 200, 200, 200, radians(70) + angle, radians(80) + angle);
  arc(400, 200, 200, 200, radians(190) + angle, radians(200) + angle);
  arc(400, 200, 200, 200, radians(210) + angle, radians(220) + angle);
  arc(400, 200, 200, 200, radians(230) + angle, radians(240) + angle);
  arc(400, 200, 200, 200, radians(250) + angle, radians(260) + angle);
  
  let redSize = sin(frameCount * 0.15) * 8;
  fill('#FA6868');
  
  circle(400, 200, 85 + redSize);
  fill(255, 255, 255, random(150, 255)); 
  circle(380, 190, 20 + redSize * 0.2); 
  circle(390, 220, 10 + redSize * 0.1);

  fill(255, 255, 255, random(150, 255));
  
  ellipse(6, 333, 25, 15); 
  circle(26, 340, 10);
  
  fill(255);
  
  quad(90, 275, 100, 275, 100, 400, 90, 400);

  let blueSize = cos(frameCount * 0.1) * 10;
  let blueAlpha = 150 + cos(millis() * 0.0015) * 105;
  
  fill(68, 172, 255, blueAlpha);
  
  arc(100, 0, 60 + blueSize, 60 + blueSize, 0, radians(90));
  arc(200, 0, 60 + blueSize, 60 + blueSize, radians(90), radians(180));
  arc(200, 100, 60 + blueSize, 60 + blueSize, radians(180), radians(270));
  arc(100, 100, 60 + blueSize, 60 + blueSize, radians(270), radians(360));

  let leftAlpha = 180 + sin(millis() * 0.001) * 75; 
  
  fill(255, 255, 255, leftAlpha); 
  arc(100, 200, 150, 150, radians(90), 0);
  
  fill(250, 104, 104, leftAlpha); 
  arc(100, 200, 100, 100, radians(90), 0);
  
  fill(68, 172, 255, leftAlpha);
  arc(100, 200, 50, 50, radians(90), 0);

  stroke(255, 255, 255, leftAlpha);
  strokeWeight(20);
  point(100, 200);
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('20260601_과제 4_임지민.gif', 10);
  }
}