function drawSoundMenu(x, y, w){
  push();

  let menuY = y + 30;
  let menuHeight = 25;

  fill(192);
  noStroke();
  rect(x + 5, menuY, w - 10, menuHeight);

  fill(0);
  textAlign(LEFT, CENTER);
  textSize(14);
  text("File", x + 15, menuY + menuHeight/2);
  text("Edit", x + 55, menuY + menuHeight/2);
  text("Effects", x + 90, menuY + menuHeight/2);
  text("Help", x + 140, menuY + menuHeight/2);
  
  pop();
}

function drawSound(win){
  //console.log("drawSound");
  push();

  let w = win.w;
  let h = win.h;
  let x = win.x;
  let y = win.y;
  
  let sound = win.file.sound;
  let sliderX = x + 20;
  let sliderY = y + 118;
  let sliderW = w - 40;
  let duration = sound.duration();
  
  drawWindow(x, y, w, h, win.file.name);

  drawSoundMenu(x, y, w);

  //position box
  rect(x + 20, y + 60, 75, 40);
  stroke(64);
  line(x + 20, y + 60, x + 95, y + 60);
  line(x + 20, y + 60, x + 20, y + 100);
  stroke(255);
  line(x + 20, y + 100, x + 95, y + 100);
  line(x + 95, y + 60, x + 95, y + 100);
  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  text("Position:", x + 57.5, y + 70);
  text(formatTime(displayTime), x + 57.5, y + 85);

  //black rectangle
  fill(0);
  rect(x + 105, y + 60, 130, 40);

  //length box
  fill(192);
  rect(x + w - 95, y + 60, 75, 40);
  stroke(64);
  line(x + w - 95, y + 60, x + w - 20, y + 60);
  line(x + w - 95, y + 60, x + w - 95, y + 100);
  stroke(255);
  line(x + w - 95, y + 100, x + w - 20, y + 100);
  line(x + w - 20, y + 60, x + w - 20, y + 100);
  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  text("Length:", x + w - 57.5, y + 70);
  text(formatTime(duration), x + w - 57.5, y + 85);
  
  if (sound.isPlaying()){
    displayTime = sound.currentTime()
    win.pausedTime = displayTime;
  }
  else {
    displayTime = win.pausedTime;
  }

  let progress = constrain(displayTime/duration, 0, 1);
  let thumbX = sliderX + progress * sliderW;

  //slider
  fill(0);
  rect(sliderX, sliderY - 3, sliderW, 4);

  //thumb slider
  fill(192);
  rect(thumbX - 6, sliderY - 9, 12, 18);
  stroke(255);
  line(thumbX - 6, sliderY - 9, thumbX + 6, sliderY - 9);
  line(thumbX - 6, sliderY - 9, thumbX - 6, sliderY + 9);
  stroke(64);
  line(thumbX - 6, sliderY + 9, thumbX + 6, sliderY + 9);
  line(thumbX + 6, sliderY - 9, thumbX + 6, sliderY + 9);

  //let buttonLabel;
  noStroke();
  fill(64)
  //go to start
  drawButton(x + 75, y + 140, 60, 30);
  rect(x + 96.5, y + 145, 3.5, 20);
  triangle(x + 100, y + 155, x + 115, y + 145, x + 115, y + 165);
  //play and pause button
  drawButton(x + 140, y + 140, 60, 30);
  if (sound.isPlaying()){
    rect(x + 162.5, y + 147.5, 15, 15);
  }
  else {
    triangle(x + 165, y + 145, x + 165, y + 165, x + 180, y + 155);
  }
  //end
  drawButton(x + 205, y + 140, 60, 30);
  rect(x + 238.5, y + 145, 3.5, 20);
  triangle(x + 238.5, y + 155, x + 223.5, y + 145, x + 223.5, y + 165);
  
  pop();
}

function playAudio(win){
  let buttonX = win.x + 140;
  let buttonY = win.y + 140;
  let sound = win.file.sound;

  //go to start button
  if (
    mouseX > win.x + 75 &&
    mouseX < win.x + 135 &&
    mouseY > win.y + 140 &&
    mouseY < win.y + 170
  ){
    let wasPlaying = sound.isPlaying();
    sound.stop();
    win.pausedTime = 0;
    displayTime = 0;
    if (wasPlaying){
      sound.play();
    }
  }

  //play and pause button
  if (
    mouseX > buttonX &&
    mouseX < buttonX + 60 &&
    mouseY > buttonY &&
    mouseY < buttonY + 30
  ){
    if (sound.isPlaying()){
      sound.pause();
      console.log("Paused");
      isRecordingPlaying = false;
    }
    else {
      sound.play();
      console.log("Playing");
      isRecordingPlaying = true;
    }
  }

  sound.onended(() => {isRecordingPlaying = false});

  //end button
  if (
    mouseX > win.x + 205 &&
    mouseX < win.x + 265 &&
    mouseY > win.y + 145 &&
    mouseY < win.y + 165
  ){
    sound.stop();
    win.pausedTime = sound.duration();
    displayTime = sound.duration();
  }
}

function updateSliderDrag(win){
  let sliderX = win.x + 20;
  let sliderW = win.w - 40;
  let pct = constrain((mouseX - sliderX) / sliderW, 0, 1);
  win.dragTime = pct * win.file.sound.duration();
}

function formatTime(seconds){
  let mins = floor(seconds/60);
  let secs = floor(seconds % 60);
  //nf pads digits, so 5 turns into 05 (2 digits)
  return(mins + ":" + nf(secs, 2));
}