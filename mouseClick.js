function doubleClicked(){
  if (startMenuOpen || shutdownMenuOpen || computerErrorOpen || lockedErrorOpen){
    return;
  }

  for (let i = windows.length - 1; i >= 0; i--){
    let win = windows[i];
    if (
      mouseX > win.x &&
      mouseX < win.x + win.w &&
      mouseY > win.y &&
      mouseY < win.y + win.h
    ){
      if (win.app === "files"){
        let columns = int((win.w - (win.w * 0.02) * 2)/70);
        //console.log(columns);
      
        //spacing between each file
        let spacingX = 70;
        let spacingY = 60;

        let boxY = win.y + 55;

        let totalFiles;
        if (evidence[6].unlocked){
          totalFiles = evidence.length - 1;
        }
        else {
          totalFiles = evidence.length - 2;
        }
        
        for (let i = 0; i < totalFiles; i++){
      
          //calculating which column + row
          let col = i % columns;
          let row = int(i / columns);
      
          let fileX = win.x + 50 + col * spacingX;
          let fileY = boxY + 30 + row * spacingY;
          
          if (
            mouseX > fileX - 30 &&
            mouseX < fileX + 30 &&
            mouseY > fileY - 30 &&
            mouseY < fileY + 30
          ){
            if (evidence[i].unlocked){
              openEvidence(evidence[i]);
            }
            else {
              drawErrorLocked();
              //console.log("This file is locked.");
            }
          }
        }
      }
      else if (win.app === "recycle"){
        let boxY = win.y + 55;
        let hintX = win.x + 60;
        let hintY = boxY + 30;

        if(
          mouseX > hintX - 40 &&
          mouseX < hintX + 40 &&
          mouseY > hintY - 40 &&
          mouseY < hintY + 40
        ){
          openEvidence(evidence[7]);
        }
      }
      return;
    }
  }

  for (let icon of icons){
    if (
      mouseX > icon.x &&
      mouseX < icon.x + 60 &&
      mouseY > icon.y &&
      mouseY < icon.y + 60
    ){
      openWindow(icon);
      return;
      
      //console.log(icon.app);
    }
  }
}

function keyPressed(){
  for (let win of windows){
    if (win.app === "decoder"){
      if (key === 'Enter'){
        decodeFrequency();
        decoderFocused = false;
      }
      else if (key === 'Backspace'){
        decoderInput = decoderInput.slice(0, -1);
      }
      else if (key >= '0' && key <= '9'){
        if (decoderInput.length < 6){
          decoderInput += key;
        }
      }
    }
  }

  if (usernameFocused){
    if (key === 'Enter' && passwordInput === ""){
      usernameFocused = false;
      passwordFocused = true;
    }
    else if (key === 'Backspace'){
      usernameInput = usernameInput.slice(0, -1);
    }
    else if(
      key.length === 1 &&
      keyCode !== SHIFT &&
      keyCode !== ALT &&
      keyCode !== CONTROL
    ){
      usernameInput += key;
    }
    return false;
  }

  if (passwordFocused){
    if (key === 'Enter'){
      passwordFocused = false;
      checkLogin();
    }
    else if (key === 'Backspace'){
      passwordInput = passwordInput.slice(0, -1);
    }
    else if(
      key.length === 1 &&
      keyCode !== SHIFT &&
      keyCode !== ALT &&
      keyCode !== CONTROL
    ){
      passwordInput += key;
    }
    return false;
  }

  return false;
}

function mousePressed(){
  clickSound.play();
  userStartAudio();
  if (!port.opened() && !hasPrompted){
    hasPrompted = true;
    port.open(9600);
  }

  if (gameState === "lock"){
    let x = width/2 - 300;
    let y = height/2 - 100;
    let w = 600;
    let h = 180;

    //checking if mouse is in input boxes
    if (
      mouseX > x + 200 &&
      mouseX < x + 450 &&
      mouseY > y + 90 &&
      mouseY < y + 110
    ){
      passwordFocused = false;
      usernameFocused = true;
      console.log("username focused");
    }
    else{
      usernameFocused = false;
    }

    if (
      mouseX > x + 200 &&
      mouseX < x + 450 &&
      mouseY > y + 130 &&
      mouseY < y + 150
    ){
      usernameFocused = false;
      passwordFocused = true;
      console.log("password focused");
    }
    else{
      passwordFocused = false;
    }
  }

  if (gameState === "desktop"){
    //clicking START button
    if (
      mouseX > 5 &&
      mouseX < 80 &&
      mouseY > height - 35 &&
      mouseY < height - 5
    ){
      startMenuOpen = !startMenuOpen;
      return;
    }
    else if (
      startMenuOpen &&
      (mouseX < 5 ||
      mouseX > 175 ||
      mouseY < height - 80 ||
      mouseY > height - 40)
    ){
      startMenuOpen = false;
    }

    if (
      startMenuOpen &&
      mouseX > 5 &&
      mouseX < 175 &&
      mouseY > height - 80 &&
      mouseY < height - 40
    ){
      startMenuOpen = false;
      shutdownMenuOpen = true;
      return;
    }

    //clicking shutdown option
    if (shutdownMenuOpen){
      let w = width * 0.2;
      let h = height * 0.25 - 10;
      let x = width/2 - w/2;
      let y = height/2 - h/2;
      if (
        mouseX > x + 70 &&
        mouseX < x + 232 &&
        mouseY > y + 80 &&
        mouseY < y + 100
      ){
        restartFocused = false;
        shutdownFocused = true;
      }
      if (
        mouseX > x + 70 &&
        mouseX < x + 213 &&
        mouseY > y + 100 &&
        mouseY < y + 120
      ){
        shutdownFocused = false;
        restartFocused = true;
      }

      //clicking yes
      if (
        mouseX > x + 155 &&
        mouseX < x + 215 &&
        mouseY > y + 140 &&
        mouseY < y + 160
      ){
        if (shutdownFocused){
          gameState = "shutdown";
          startMenuOpen = false;
          shutdownMenuOpen = false;
          shutdownFocused = false;
          restartFocused = false;
        }
        else if (restartFocused){
          gameState = "start";
          startMenuOpen = false;
          shutdownMenuOpen = false;
          shutdownFocused = false;
          restartFocused = false;
        }
      }
      //clicking no
      else if (
        mouseX > x + 225 &&
        mouseX < x + 285 &&
        mouseY > y + 140 &&
        mouseY < y + 160
      ){
        shutdownMenuOpen = false;
      }
      return;
    }

    if (computerErrorOpen || lockedErrorOpen){
      let w = width * 0.2;
      let h = height * 0.25 - 10;
      let x = width/2 - w/2;
      let y = height/2 - h/2;
      if (
        mouseX > x + 115 &&
        mouseX < x + 195 &&
        mouseY > y + 120 &&
        mouseY < y + 150
      ){
        computerErrorOpen = false;
        lockedErrorOpen = false;
        for (let i = windows.length - 1; i >= 0; i--){
          if (windows[i].app === "computer"){
            windows.splice(i, 1);
          }
        }
      }
      return;
    }

    for (let i = windows.length - 1; i >= 0; i--){
      let win = windows[i];
      if (win.app === "seventh"){
        openEvidence(evidence[6]);
        popupSound.play();
        //console.log("opened seventh");
        return;
      }

      //check if mouse is inside window
      if (
        mouseX > win.x &&
        mouseX < win.x + win.w &&
        mouseY > win.y &&
        mouseY < win.y + win.h
      ){
        //bring the clicked window to the front of the array
        windows.splice(i, 1);
        windows.push(win);
        activeWindow = win;

        //check if mouse is on close button
        if (
        mouseX > win.x + win.w - 27 &&
        mouseX < win.x + win.w - 7 &&
        mouseY > win.y + 8 &&
        mouseY < win.y + 27
        ){
          if (win.app === "audio" && win.file.sound.isPlaying()){
            win.file.sound.stop();
          }
        
          win.isOpen = false;
          windows.splice(windows.indexOf(win), 1);
          
          
          if (windows.length > 0){
            activeWindow = windows[windows.length - 1];
          }
          else{
            activeWindow = null;
          }
          return;
        }

        //check if mouse is on title bar for dragging
        if (mouseY < win.y + 30){
          draggingWindow = win;
          offsetX = mouseX - win.x;
          offsetY = mouseY - win.y;
          return;
        }

        if (win.app === "audio"){
          playAudio(win);
        }

        //mouse checking to see if it can input in decoder
        if (win.app === "decoder"){
          let inputX = win.x + win.w * 0.2;
          let inputY = win.y + 190;
          let inputW = win.w * 0.6;
          let inputH = 55;
      
          // Input field clicked
          if (
            mouseX > inputX &&
            mouseX < inputX + inputW &&
            mouseY > inputY + 20 &&
            mouseY < inputY + inputH
          ){
            decoderFocused = true;
          }
          else {
            decoderFocused = false;
          }

          if (
            mouseX > win.x + win.w/2 - 65 &&
            mouseX < win.x + win.w/2 + 65 &&
            mouseY > win.y + 260 &&
            mouseY < win.y + 295
          ){
            decodeFrequency();
            decoderFocused = false;
          }
        }
        return;
      }
      
    }
  }

  activeWindow = null;
}

function mouseDragged(){
  if (draggingWindow){
    draggingWindow.x = mouseX - offsetX;
    draggingWindow.y = mouseY - offsetY;
  }

  if (activeWindow && activeWindow.app === "audio" && activeWindow.sliderIsDragging){
    dragSlider(activeWindow);
    return;
  }
}

function mouseReleased(){
  if (activeWindow && activeWindow.app === "audio" && activeWindow.sliderIsDragging){
    releaseAudioSlider(activeWindow);
  }
  draggingWindow = null;
}