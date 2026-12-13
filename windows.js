let count = 0;

function openWindow(icon){
  for (let win of windows){
    if (win.app === icon.app){
      let existingIndex = windows.indexOf(win);
      windows.splice(existingIndex, 1);
      windows.push(win);
      activeWindow = win;
      return;
    }
  }
  
  let newWindow = {
    app: icon.app,
    x: width * 0.3 + windows.length * 30,
    y: height * 0.2 + windows.length * 30,
    w: width * 0.4,
    h: height * 0.5
  }

  windows.push(newWindow);
  activeWindow = newWindow;
}

function openEvidence(file){
  for (let win of windows){
    if (win.file === file && win.app !== "seventh"){
      let existingIndex = windows.indexOf(win);
      windows.splice(existingIndex, 1);
      windows.push(win);
      activeWindow = win;
      return;
    }
  }
  let newWindow;
  if (file.type === "text"){
    if (file.name === "Entry #4"){
      newWindow = {
        app: "entry",
        file: file,
        img: file.img,
        x: width * 0.3 + windows.length * 30,
        y: height * 0.2 + windows.length * 30,
        w: width * 0.4,
        h: height * 0.5
      }
    }
    else if (file.name === "Personal Logs"){
      newWindow = {
        app: "entry",
        file: file,
        img: file.img,
        x: width * 0.3 + windows.length * 20,
        y: height * 0.15 + windows.length * 20,
        w: width * 0.4,
        h: height * 0.55
      }
    }
    else if (file.name === "Need a hint?"){
      newWindow = {
        app: "entry",
        file: file,
        img: file.img,
        x: width * 0.3 + windows.length * 30,
        y: height * 0.2 + windows.length * 30,
        w: width * 0.4,
        h: height * 0.5
      }
    }
  }
  else if (file.type === "audio"){
    newWindow = {
      app: "audio",
      dragTime: 0,
      pausedTime: 0,
      file: file,
      img: file.img,
      w: width * 0.225,
      h: height * 0.25 - 10,
      x: width/2 - (width * 0.225)/2,
      y: height/2 - (height * 0.35 - 10)/2
    }
  }
  else if (file.type === "picture"){
    if (file.name === "MISSING"){
      newWindow = {
        app: "picture",
        file: file,
        img: file.img,
        x: width * 0.3 + windows.length * 30,
        y: height * 0.05,
        w: width * 0.35,
        h: height * 0.85
      }
      windowOpenTime = millis();
    }
    else if (file.name === "Image 2"){
      newWindow = {
        app: "picture",
        file: file,
        img: file.img,
        x: width * 0.35 + windows.length * 30,
        y: height * 0.2 + windows.length * 20,
        w: width * 0.275,
        h: height * 0.55
      }
    }
  }
  else if (file.name === "OPEN ME"){
    let seventhX = random(0, width);
    let seventhY = random(0, height);
    if (count === 0){
      displayedText1 = "";
      displayedText2 = "";
      charIndex = 0;
      currentText = 1;
      typeSpeed = 30;
      typingFinished = false;
      endingStarted = false;
      lastTypeTime = millis();

      newWindow = {
        app: "seventh",
        file: file,
        img: file.img,
        x: width * 0.35 + windows.length * 30,
        y: height * 0.2 + windows.length * 20,
        w: width * 0.275,
        h: height * 0.55
      }
      count++;
    }
    else {
      newWindow = {
        app: "seventh",
        file: file,
        img: file.img,
        x: seventhX,
        y: seventhY,
        w: width * 0.275,
        h: height * 0.55
      }
    }

  }
  file.viewed = true;
  windows.push(newWindow);
  activeWindow = newWindow;
}

function drawApp(win){
  if (win.app === "computer") computerErrorOpen = true;
  else if (win.app === "read") drawReadMe(win);
  else if (win.app === "files") drawFiles(win);
  else if (win.app === "decoder") drawDecoder(win);
  else if (win.app === "recycle") drawRecycle(win);
  else if (win.app === "entry") drawEntry(win);
  else if (win.app === "audio") drawSound(win);
  else if (win.app === "picture") drawPicture(win);
  else if (win.app === "seventh") drawSeventh(win);
}

function drawWindow(x, y, w, h, label){
  push();
  
  //main window
  fill(192);
  stroke(255);
  strokeWeight(2);
  rect(x, y, w, h);

  //title bar
  noStroke();
  fill(0, 0, 128);
  rect(x + 5, y + 5, w - 10, 25);

  //title text
  let matchedItem = icons.find(item => item.name === label) || evidence.find(item => item.name === label);
  let windowIcon;
  if (matchedItem){
    windowIcon = matchedItem.img;
  }
  else{
    windowIcon = textImg;
  }
  
  fill(255);
  textAlign(LEFT, CENTER);
  textSize(14);
  image(windowIcon, x + 20, y + 17, 35, 35);
  text(label, x + 32, y + 17);

  //close button
  fill(192);
  //stroke(255);
  rect(x + w - 27, y + 8, 20, 19);

  strokeWeight(2);

  stroke(255);
  line(x + w - 27, y + 8, x + w - 7, y + 8);
  line(x + w - 27, y + 8, x + w - 27, y + 27);

  stroke(64);
  line(x + w - 27, y + 27, x + w - 7, y + 27);
  line(x + w - 7, y + 8, x + w - 7, y + 27);

  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  text("X", x + w - 17, y + 17);

  //maximize button
  fill(192);
  stroke(255);
  rect(x + w - 55, y + 8, 20, 19);

  stroke(255);
  line(x + w - 55, y + 8, x + w - 35, y + 8);
  line(x + w - 55, y + 8, x + w - 55, y + 27);

  stroke(64);
  line(x + w - 55, y + 27, x + w - 35, y + 27);
  line(x + w - 35, y + 8, x + w - 35, y + 27);
  
  stroke(0);
  strokeWeight(1.5);
  noFill();
  rect(x + w - 50, y + 13, 10, 10);

  //minimize button
  fill(192);
  stroke(255);
  rect(x + w - 75, y + 8, 20, 19);

  strokeWeight(2);

  stroke(255);
  line(x + w - 75, y + 8, x + w - 55, y + 8);
  line(x + w - 75, y + 8, x + w - 75, y + 27);

  stroke(64);
  line(x + w - 75, y + 27, x + w - 55, y + 27);
  line(x + w - 55, y + 8, x + w - 55, y + 27);
  
  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(20);
  text("-", x + w - 65, y + 15);

  //shadow + highlights
  stroke(255);
  line(x, y, x + w, y);
  line(x, y, x, y + h);

  stroke(64);
  line(x, y + h, x + w, y + h);
  line(x + w, y, x + w, y + h);

  pop();
}

function drawMenu(x, y, w){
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
  text("View", x + 95, menuY + menuHeight/2);
  text("Help", x + 140, menuY + menuHeight/2);
  
  pop();
}