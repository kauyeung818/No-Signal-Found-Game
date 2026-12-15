function drawDesktop(){
  background('#008080');
  
  stroke('white');
  fill(190);
  rect(0, height - 40, width, 40);

  textAlign(CENTER, CENTER);
  textSize(14);
  drawButton(5, height - 35, 75, 30, "START");
  drawIcons();
  //recording1.play();
}

function drawShutdown(){
  background(0);
  textAlign(CENTER, CENTER);
  fill("#E05A1E");
  textSize(20);
  noStroke();
  text("It's now safe to turn off your computer.", width/2, height/2);
}

function drawIcons(){
  push();
  
  imageMode(CENTER);
  textAlign(CENTER, CENTER);
  for (let i = 0; i < icons.length - 1; i++){
    let icon = icons[i];
    image(icon.img, icon.x + 35, icon.y + 35, 80, 80);
    
    fill(255);
    noStroke();
    textSize(14);

    text(icon.name, icon.x + 35, icon.y + 70);
  }
  
  if (icons[5].unlocked){
    image(icons[5].img, icons[5].x + 35, icons[5].y + 35, 80, 80);
    
    fill(255);
    noStroke();
    textSize(14);

    text(icons[5].name, icons[5].x + 35, icons[5].y + 70);
  }
  
  pop();
}

function drawButton(x, y, w, h, label){
  push();
  textAlign(CENTER, CENTER);
  strokeWeight(2);
  fill(192);
  noStroke();
  rect(x, y, w, h);

  let isHover = mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h;
  if (isHover && mouseIsPressed){
    stroke(64);
    line(x, y, x + w, y);
    line(x, y, x, y + h);

    stroke(255);
    line(x, y + h, x + w, y + h);
    line(x + w, y, x + w, y + h);
  }
  else {
    stroke(255);
    line(x, y, x + w, y);
    line(x, y, x, y + h);

    stroke(64);
    line(x, y + h, x + w, y + h);
    line(x + w, y, x + w, y + h);
  }

  noStroke();
  fill(0);
  text(label, x + w/2, y + h/2);
  pop();

  

}