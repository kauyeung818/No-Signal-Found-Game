let displayedText1 = "";
let displayedText2 = "";
let charIndex = 0;
let typeSpeed = 30;

let lastTypeTime = 0;
let endingTime = 0;
let typingFinished = false;
let endingStarted = false;

let currentText = 1;

function checkViewed(){
  let checkingFiles = [];
  for (let i = 0; i < evidence.length - 1; i++){
    let file = evidence[i];
    if (file.viewed){
      checkingFiles.push(file);
    }
  }
  if (checkingFiles.length === 6){
    console.log("yay");
  }
  return (checkingFiles.length === 6);
}

function typeWriter(text) {
  if (charIndex < text.length) {
    let elapsed = millis() - lastTypeTime;
    if (elapsed > typeSpeed) {
      let charsToAdd = max(1, floor(elapsed/max(typeSpeed, 1)));
      let endIndex = min(charIndex + charsToAdd, text.length);
      let chunk = text.slice(charIndex, endIndex);

      if (currentText === 1){
        displayedText1 += chunk;
      }
      else {
        displayedText2 += chunk;
      }
      charIndex = endIndex;
      lastTypeTime = millis();

      if (currentText === 1){
        if (chunk === "."){
          lastTypeTime += 300;
        }
        else if(chunk === ","){
          lastTypeTime += 100;
        }
        else if (chunk === "\n"){
          lastTypeTime += 350;
        }
      }
    }
  } 
  else {
    typingFinished = true;
  }
}

function drawSeventh(win){
  push();
  
  let x = win.x;
  let y = win.y;
  let w = win.w;
  let h = win.h
  console.log("drew seventh");
  
  drawWindow(x, y, w, h, "OPEN ME");
  drawMenu(x, y, w);

  //white rectangle
  fill(255);
  stroke(0);

  let padding = w * 0.02;
  let menuY = y + 30;
  let menuHeight = 25;

  let boxY = menuY + menuHeight;
  let boxHeight = h - (boxY - y) - padding;
  
  rect(x + padding, boxY, w - padding * 2, boxHeight);

  let titleHeight = h * 0.1;

  //text
  fill(0);
  noStroke();
  textAlign(LEFT, TOP);

  let textX = x + padding * 2;
  let textY = boxY + padding * 2;
  let textW = w - padding * 4;
  let textH = boxHeight - padding * 4;

  let finalText1 = 
    "To whoever has found this message,\n\n" +
    "We are grateful for your attention.\n\n" +
    "You have spent a considerable amount of time examining what has been left behind. " +
    "But some things are not meant to be found. Some doors are not meant to be opened.\n\n" +
    "We know what you have seen.\n\n" +
    "We know what you have heard.\n\n" +
    "Be not afraid. You have done nothing wrong. This is not the bad ending.\n\n" +
    "After all, The Lord welcomes all who seek Him.\n\n" +
    "Be not afraid. Be not afraid. Be not afraid. Be not afraid.";

  let finalText2 = "Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid. Be not afraid.  Be not afraid.";
  textSize(h * 0.035);
  
  if (currentText === 1) {
    typeWriter(finalText1);
    text(displayedText1, textX, textY, textW, textH);
    if (typingFinished) {
      currentText = 2;
      charIndex = 0;
      typingFinished = false;
      lastTypeTime = millis();
    }
  }
  else if (currentText === 2) {
    typeSpeed = 2;
    text(displayedText1, textX, textY, textW, textH);
    typeWriter(finalText2);
    stroke(5);
    fill("red");
    text(displayedText2, textX, y + 415, textW, textH);

    if (typingFinished && !endingStarted){
      endingStarted = true;
      //endingTime = millis();
    }
  }

  if (endingStarted){
    gameState = "end";
  }



  pop();
}

function drawCrashScreen(){
  if (!crashSoundPlayed){
    crashSoundPlayed = true;
    crashSound.play();
  }
  staticSound.setVolume(0);
  radioVoice.setVolume(0);
  radioFilter.freq(0);

  background("#0827F5");
  fill(255);
  noStroke();
  textAlign(LEFT, TOP);

  textSize(80);
  text(":)", width * 0.1, height * 0.2);

  textSize(20);
  text("A problem has been detected and your system has been terminated.", width * 0.1, height * 0.4);

  textSize(14);
  text("ERROR: THANK YOU.", width * 0.1, height * 0.5);
}