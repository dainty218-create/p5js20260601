let er = 0;
let eg = 0;
let eb = 0;
function setup() {createCanvas(600, 400);}
function draw() {
  background("#FBEFA5");
  stroke(1);
  strokeWeight(1);
  fill("#4A3030");
  strokeWeight(0);
 arc(220, 126, 250, 230, radians(180), radians(360)); // 머리카락윗부분
  quad(95, 126, 345, 126, 345, 426, 95, 426); // 머리카락아래
  bezier(95, 126, 78, 226, 78, 326, 95, 426); // 머리볼륨왼
  bezier(345, 126, 360, 226, 363, 326, 345, 426); // 머리볼륨오
 fill("#3A2525");
  quad(130, 207, 112, 338, 327, 336, 312, 199);
 strokeWeight(0);
  fill("#FEF3E2");
  rect(185, 266, 65, 125); // 목
  rect(135, 66, 170, 150); // 얼굴위
 strokeWeight(1);
  bezier(135, 213, 168, 306, 268, 306, 305, 213); // 얼굴턱부분
  arc(135, 181, 40, 60, radians(90), radians(270)); // 왼귀
  arc(308, 181, 40, 60, radians(-100), radians(97)); // 오른귀
  arc(135, 181, 35, 45, radians(90), radians(270)); // 왼귀안쪽
  arc(305, 181, 35, 45, radians(-100), radians(95)); // 오른귀안쪽
 fill("#4A3030");
  arc(320, 66, 150, 160, radians(90), radians(180)); // 오른쪽 앞머리
  arc(125, 66, 290, 160, radians(0), radians(90)); // 왼쪽앞머리
 fill("#F6D6D6");
  strokeWeight(0);
  circle(162, 191, 50); // 왼쪽볼터치
  circle(278, 191, 50); // 오른쪽볼터치
let ex = 0;
  let ey = 0;
if (mouseX < 190) {ex = -3;}
  if (mouseX > 250) {ex = 3;}
  if (mouseY < 156) {ey = -2;}
  if (mouseY > 186) { ey = 2;}
// 왼쪽 눈
  if (mouseIsPressed) {
    stroke(0);
    strokeWeight(4);
    line(155, 171, 180, 176);
    line(180, 176, 205, 171);
    line(170, 174, 169, 184);
    line(161, 173, 158, 182);
  } else if (keyIsPressed && (key == 'e' || key == 'E')) {
    stroke(0);
    strokeWeight(4);
    line(155, 171, 180, 176);
    line(180, 176, 205, 171); // 감은 눈
    line(170, 174, 169, 184); // 속눈썹
    line(161, 173, 158, 182);
  } else {
    strokeWeight(1);
    fill(255);
    ellipse(180, 171, 65, 45); // 왼눈흰자
    fill(er, eg, eb);
    ellipse(193 + ex, 171 + ey, 30, 30); // 왼눈검
    fill(150);
    ellipse(193 + ex, 171 + ey, 15, 15); // 왼눈동자회색
    fill(255);
    ellipse(186 + ex, 171 + ey, 10, 7); // 왼눈동자광채
    stroke(0);
    strokeWeight(3);
    line(155, 156, 148, 148); // 왼쪽속눈썹2
    line(149, 162, 140, 156); // 왼쪽속눈썹1
  }

  // 오른쪽 눈
  if (mouseIsPressed) {
    stroke(0);
    strokeWeight(4);
    line(235, 171, 260, 176);
    line(260, 176, 285, 171);
    line(270, 174, 271, 184);
    line(279, 173, 282, 182);
  } else {
    strokeWeight(1);
    fill(255);
    ellipse(260, 171, 65, 45); // 오른눈흰자
    fill(er, eg, eb);
    ellipse(248 + ex, 171 + ey, 30, 30); // 오른눈검
    fill(150);
    ellipse(248 + ex, 171 + ey, 15, 15); // 오른눈동자회색
    fill(255);
    ellipse(242 + ex, 171 + ey, 10, 7); // 오른눈광채
 stroke(0);
    strokeWeight(3);
    line(285, 156, 292, 148); // 오른쪽속눈썹1
    line(291, 162, 300, 156);} // 오른쪽속눈썹2
strokeWeight(1);
  fill("#262626");
  triangle(207, 131, 207, 138, 149, 126); // 왼눈썹
  triangle(233, 131, 233, 138, 291, 126); // 오른쪽눈썹
fill("#EED9C4");
  strokeWeight(0);
  circle(218, 196, 15); // 코 그림자
strokeWeight(1);
  line(219, 177, 216, 199); // 콧대
fill(0);
  arc(220, 216, 100, 90, radians(0), radians(180)); // 입

  fill(255);
  rect(180, 216, 20, 10); // 윗니1
  rect(200, 216, 20, 10); // 윗니2
  rect(220, 216, 20, 10); // 윗니3
  rect(240, 216, 20, 10); // 윗니4

  fill("#F6D6D6");
  ellipse(220, 241, 35, 20); // 혀

  fill("#003049");
  arc(120, 356, 110, 60, radians(180), radians(270)); // 왼쪽어깨
  arc(320, 356, 110, 60, radians(-90), radians(0)); // 오른쪽어깨

  strokeWeight(0);
  quad(65, 426, 65, 356, 375, 356, 375, 426); // 몸통
  rect(120, 326, 200, 30); // 어깨 사이
strokeWeight(1);
  triangle(180, 293, 155, 312, 220, 356); // 후드집업모자왼
  triangle(260, 293, 285, 312, 220, 356); // 후드집업모자오른쪽
fill("#00263A");
  triangle(155, 306, 132, 325, 220, 356); // 후드집업모자왼2
  triangle(283, 306, 302, 325, 220, 356); // 후드집업모자오2

  fill(255);
  quad(178, 341, 166, 336, 158, 413, 173, 412); // 후드끈 왼
  quad(262, 341, 274, 336, 282, 413, 267, 412); // 후드끈 오
 fill("#F6D6D6");
  quad(170, 97, 140, 122, 111, 74, 117, 66); // 큰머리핀 밖
fill("#FBEFA5");
  quad(131, 127, 115, 140, 99, 104, 103, 93); // 작은머리핀 밖
fill("#4A3030");
  quad(139, 110, 154, 95, 122, 75, 119, 78); // 큰머리핀 안
  quad(114, 129, 119, 122, 104, 101, 102, 104); // 작은머리핀 안
fill("#F6D6D6");
  circle(126, 205, 13); // 귀걸이왼쪽원형
  triangle(318, 187, 328, 197, 330, 182); // 귀걸이오른쪽삼각형
fill("#FBEFA5");
  rect(112, 187, 10); // 귀걸이오른쪽원형
  circle(314, 205, 13); // 귀걸이왼쪽사각형
  // 말풍선
  fill(255);
  triangle(445, 184, 457, 199, 419, 217); // 말풍선꼬리
  ellipse(494, 160, 130, 100); // 말풍선
if (keyIsPressed && (key == 'e' || key == 'E')) {
    noStroke();
    fill("#FF6B81");
    arc(475, 150, 40, 40, radians(180), radians(360));
    arc(515, 150, 40, 40, radians(180), radians(360));
    triangle(455, 150, 535, 150, 495, 190);
    stroke(0);
    strokeWeight(1);
  } else {
    fill(255);
    arc(494, 166, 60, 60, radians(0), radians(180)); // 웃는 입
    fill(er, eg, eb);
    ellipse(488, 159, 8, 22); // 왼쪽 눈
    ellipse(503, 159, 8, 22); // 오른쪽 눈
  }

  // 막대사탕
  fill("#F6D6D6");
  circle(mouseX, mouseY, 50);

  quad(
    mouseX - 15, mouseY - 27,
    mouseX - 24, mouseY - 20,
    mouseX + 16, mouseY + 25,
    mouseX + 24, mouseY + 17
  );

  fill(255);
  quad(
    mouseX - 22, mouseY + 12,
    mouseX - 19, mouseY + 17,
    mouseX - 50, mouseY + 48,
    mouseX - 54, mouseY + 44
  );

  fill(255);
  circle(mouseX + 18, mouseY - 7, 10);
  circle(mouseX + 17, mouseY + 4, 6);

  strokeWeight(1);
  point(mouseX, mouseY);
}

function keyPressed() {
  if (key == 'r' || key == 'R') {
    er = random(255);
    eg = random(255);
    eb = random(255);
  }

  if (key == 's' || key == 'S') {
    saveGif("mysketch", 10);
  }
}
