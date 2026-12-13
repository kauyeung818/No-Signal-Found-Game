function drawReadMe(win){
  push();
  
  let x = win.x;
  let y = win.y;
  let w = win.w;
  let h = win.h
  
  drawWindow(x, y, w, h, "README.txt");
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

  let readMeText = 
    "If you're reading this, something terrible has happened.\n\n" +
    "I was assigned to a case and followed a trail of missing persons reports. They led me to this religious organization: the Choir of the Amber Lord.\n\n" +
    "I've left all my findings behind. Some of the files got corrupted and they're no longer recoverable, but I managed to save six of them. They're password protected, but if you're the right person, you'll know what to do.\n\n" +
    "If you're the right person, you'll piece it together and finish what I started.\n\n" +
    "Goodbye.";

  textSize(h * 0.04);
  text(readMeText, textX, textY, textW, textH);
  fill("red");
  text("the Choir of the Amber Lord.", textX + 185, textY + 62);


  pop();
}

function drawFiles(win){
  push();
  
  let x = win.x;
  let y = win.y;
  let w = win.w;
  let h = win.h;
  
  drawWindow(x, y, w, h, "Files");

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

  //draw files
  let columns = int((w - padding * 2)/70);
  //console.log(columns);

  //spacing between each file
  let spacingX = 70;
  let spacingY = 60;
  let totalFiles;
  if (checkViewed() && !evidence[6].unlocked){
    evidence[6].unlocked = true;
  }
  if (evidence[6].unlocked){
    totalFiles = evidence.length - 1;
    console.log("unlocked");
  }
  else {
    totalFiles = evidence.length - 2;
  }

  for (let i = 0; i < totalFiles; i++){
    let file = evidence[i];

    //calculating which column + row
    let col = i % columns;
    let row = int(i / columns);
    //console.log(row);

    let fileX = x + 60 + col * spacingX;
    //let fileX = x + 50 + col * spacingX;
    //let fileY = boxY;
    let fileY = boxY + 40 + row * spacingY;

    if (!file.unlocked){
      tint(100);
    }
    if (file.img === soundImg){
      image(file.img, fileX - 5, fileY, 80, 80);
    }
    else {
      image(file.img, fileX, fileY, 80, 80);
    }
    noTint();
    
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(14);
    let fileName;
    if (file.unlocked){
      fileName = file.name;
    }
    else {
      fileName = "???";
    }
    text(fileName, fileX - 5, fileY + 30);
  }
  
  pop();
}

function drawDecoder(win){
  push();

  decoderOpen = true;
  let x = win.x;
  let y = win.y;
  let w = win.w;
  let h = win.h
  
  drawWindow(x, y, w, h, "Decoder");
  //drawMenu(x, y, w);

  fill(0);
  stroke(0);
  let padding = w * 0.02;
  let menuY = y + 30;
  let menuHeight = 25;

  let boxY = menuY + menuHeight;
  let boxHeight = h - (boxY - y) - padding;
  
  rect(x + padding, menuY + 10, w - padding * 2, boxHeight + 15);

  // Heading
  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(25);
  text("FREQUENCY DECODER", x + w/2, y + 105);

  textSize(17);
  text("Enter intercepted radio frequency:", x + w/2, y + 150);

  // Input box
  let inputX = x + w * 0.2;
  let inputY = y + 190;
  let inputW = w * 0.6;
  let inputH = 35;

  textSize(15);
  text(decoderMessage, x + w/2, inputY);

  strokeWeight(2);
  fill(255);
  rect(inputX, inputY+20, inputW, inputH);

  noStroke();
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(18);

  let displayInput = decoderInput;
  //blinking
  if (decoderFocused && frameCount % 60 < 30){
    displayInput += "|";
  }

  text(displayInput, inputX + inputW/2, inputY + 20 + inputH/2);

  // Decode button
  drawButton(x + w/2 - 65, inputY + 70, 130, 35, "DECODE");
  
  pop();
}

function drawRecycle(win){
  push();
  
  let x = win.x;
  let y = win.y;
  let w = win.w;
  let h = win.h
  
  drawWindow(x, y, w, h, "Recycle Bin");
  
  fill(255);
  stroke(0);
  let padding = w * 0.02;
  let menuY = y + 30;
  let menuHeight = 25;

  let boxY = menuY + menuHeight;
  let boxHeight = h - (boxY - y) - padding;
  
  rect(x + padding, menuY + 10, w - padding * 2, boxHeight);

  fill(0);
  textAlign(LEFT, CENTER);
  textSize(13);
  strokeWeight(0);
  text("1 object(s)", x + padding + 5, y + h - padding - 2)

  //draw files
  let columns = int((w - padding * 2)/70);
  //console.log(columns);

  //spacing between each file
  let spacingX = 70;
  let spacingY = 60;

  let col = 0 % columns;
  let row = int(0 / columns);

  let fileX = x + 60;
  let fileY = boxY + 30;

  imageMode(CENTER, CENTER);
  image(evidence[7].img, fileX, fileY - 10, 80, 80);
  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(14);
  text(evidence[7].name, fileX, fileY + 20);

  pop();
}

function drawMyComputer(){
  push();
  computerErrorOpen = true;
  let w = width * 0.2;
  let h = height * 0.25 - 10;
  let x = width/2 - w/2;
  let y = height/2 - h/2;
  
  //main window
  fill(192);
  stroke(255);
  strokeWeight(2);
  rect(x, y, w, h);

  //title bar
  noStroke();
  fill(0, 0, 128);
  rect(x + 5, y + 5, w - 10, 25);

  fill(255);
  textAlign(LEFT, CENTER);
  textSize(14);
  text("Error", x + 15, y + 17);
  image(errorImg, x + 40, y + 80, 85, 80);
  fill(0);
  text("This program could not be opened.", x + 70, y + 70);
  drawButton(x + 115, y + 120, 80, 30, "OK");

  pop();
}

function drawErrorLocked(win){
  push();
  lockedErrorOpen = true;
  let w = width * 0.2;
  let h = height * 0.25 - 10;
  let x = width/2 - w/2;
  let y = height/2 - h/2;
  
  //main window
  fill(192);
  stroke(255);
  strokeWeight(2);
  rect(x, y, w, h);

  //title bar
  noStroke();
  fill(0, 0, 128);
  rect(x + 5, y + 5, w - 10, 25);

  fill(255);
  textAlign(LEFT, CENTER);
  textSize(14);
  text("Error", x + 15, y + 17);
  image(errorImg, x + 40, y + 80, 85, 80);
  fill(0);
  text("This file is locked. This file is locked. This file is locked.", x + 70, y + 70);
  drawButton(x + 115, y + 120, 80, 30, "OK");

  pop();
}

function drawStartMenu(){
  push();

  let x = 5;
  let y = height - 80;
  let w = 170;
  let h = 40;


  fill(190);
  rect(x, y, w, h);

  stroke(255);
  line(x, y, x + w, y);
  line(x, y, x, y + h);

  stroke(64);
  line(x, y + h - 1, x + w, y + h - 1);
  line(x + w, y, x + w, y + h - 1);

  noStroke();

  let isHover = mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h;
  if (isHover){
    fill(0, 0, 128);
    rect(x + 5, y + 3, w - 10, h - 8);
    fill(255);
  }
  else{
    fill(0);
  }

  image(shutdownImg, 30, y + 20, 55, 55);
  
  text("Shut Down...", 90, y + 20);

  pop();
}

function drawShutdownMenu(){
  push();

  let w = width * 0.2;
  let h = height * 0.25 - 10;
  let x = width/2 - w/2;
  let y = height/2 - h/2;
  
  
  //main window
  fill(192);
  stroke(255);
  strokeWeight(2);
  rect(x, y, w, h);

  //title bar
  noStroke();
  fill(0, 0, 128);
  rect(x + 5, y + 5, w - 10, 25);

  fill(255);
  textAlign(LEFT, CENTER);
  textSize(14);
  text("Shut Down Windows", x + 15, y + 17);

  fill(0);
  noStroke();
  image(shutdownImg, x + 35, y + 70, 80, 80);
  text("Are you sure you want to:", x + 70, y + 60);
  text("Shut down the computer?", x + 90, y + 90);
  text("Restart the computer?",  x + 90, y + 110);

  fill(255);
  circle(x + 77, y + 90, 10);
  circle(x + 77, y + 110, 10);
  stroke(64);
  noFill();
  arc(x + 77, y + 90, 10, 10, PI - 0.5, PI + HALF_PI + 0.5);
  arc(x + 77, y + 110, 10, 10, PI - 0.5, PI + HALF_PI + 0.5);

  noStroke();
  if (shutdownFocused){
    fill(0);
    circle(x + 77, y + 90, 5);
  }
  else if (restartFocused){
    fill(0);
    circle(x + 77, y + 110, 5);
  }

  drawButton(x + 155, y + 140, 60, 20, "Yes");
  drawButton(x + 225, y + 140, 60, 20, "No");

  pop();
}

function drawEntry(win){
  push();

  let x = win.x;
  let y = win.y;
  let w = win.w;
  let h = win.h;
  
  drawWindow(x, y, w, h, win.file.name);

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

  if (win.file.type === "text"){
    fill(0);
    noStroke();
    textAlign(LEFT, TOP);
    textSize(16);

    if (win.file.name === "Entry #4"){
      rect(x + 65, y + 62, 100, 20);
    }

    text(
      win.file.content,
      x + 25,
      y + 65,
      w - 50,
      h - 70
    );
  }
  
  pop();
}

function drawPicture(win){
  push();

  let x = win.x;
  let y = win.y;
  let w = win.w;
  let h = win.h;
  
  drawWindow(x, y, w, h, win.file.name);

  drawMenu(x, y, w);

  if (win.file.name === "MISSING"){
    let elapsed = millis() - windowOpenTime;
    let imgW = missingOne.width/4 + 100;
    let imgH = missingOne.height/4 + 100

    if (!win.file.hasGlitched && elapsed < 100){
      glitchSound.play();
      image(missingOG, x + 265, y + 375, imgW, imgH);
    }
    else if (!win.file.hasGlitched && elapsed < 300){
      image(missingOne, x + 265, y + 375, imgW, imgH);
    }
    else if (!win.file.hasGlitched && elapsed < 400){
      image(missingThree, x + 265, y + 375, imgW, imgH);
    }
    else if (!win.file.hasGlitched && elapsed < 600){
      image(missingTwo, x + 265, y + 375, imgW, imgH);
    }
    else {
      image(missingOG, x + 265, y + 375, imgW, imgH);
      win.file.hasGlitched = true;
    }
  }
  else if (win.file.name === "Image 2"){
    let imgW = image3.width/2 + 160;
    let imgH = image3.height/2 + 160
    image(image3, x + 207.5, y + 250, imgW, imgH);
  }
  

  pop();
}

function decodeFrequency(){
  let input = Number(decoderInput);
  if (decoderInput === ""){
    decoderMessage = "PLEASE ENTER A FREQUENCY.";
    return;
  }
  
  for (let i = 0; i < evidence.length - 2; i++){
    let file = evidence[i];
    let difference = Math.abs(input - file.frequency);
    if (difference <= 20){
      if (file.unlocked){
        decoderMessage = "FREQUENCY ALREADY DECODED."
      }
      else {
        file.unlocked = true;
		    chooseNextFile();
        decoderMessage = "FREQUENCY DECODED! CHECK FILES.";
        console.log("Unlocked:", file.name);
      }
      decoderInput = "";
      setTimeout(() => decoderMessage = "WAITING...", 2000)
      return;
    }
  }
  decoderMessage = "NO MATCHING FREQUENCY FOUND.";
  decoderInput = "";
  setTimeout(() => decoderMessage = "WAITING...", 2000)
}

function chooseNextFile(){
  let lockedFiles = [];
  for (let i = 0; i < evidence.length - 2; i++){
    let f = evidence[i];
    if (!f.unlocked){
      lockedFiles.push(f);
    }
  }
  //console.log(lockedFiles);
  if (lockedFiles.length === 0){
    currentTargetFile = null;
    sendFrequency();
    return null;
  }
  let index = Math.floor(random(lockedFiles.length));
  currentTargetFile = lockedFiles[index];
  sendFrequency();
  return currentTargetFile;
}