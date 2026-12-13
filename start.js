function drawStart(){
  background(0);
  image(startscreen, windowWidth/2, windowHeight/2, windowWidth * 0.9, windowHeight * 0.9);
  if (!startSoundPlayed){
    startSoundPlayed = true;
    startupSound.play();
  }
  startupSound.onended(() => {gameState = "lock"});
}

function drawLockScreen(){
  push();
  background('#008080');

  //window
  let x = width/2 - 300;
  let y = height/2 - 100;
  let w = 600;
  let h = 210;

  fill(192);
  stroke(255);
  strokeWeight(2);
  rect(x, y, w, h);

  //shadows
  stroke(64);
  line(x, y + h, x + w, y + h);
  line(x + w, y, x + w, y + h);

  //title bar
  noStroke();
  fill(0, 0, 128);
  rect(x + 5, y + 5, w - 10, 25);

  fill(255);
  textAlign(LEFT, CENTER);
  textSize(15);
  text("Welcome to Windows", x + 10, y + 17)

  //close button
  fill(192);
  stroke(255);
  rect(x + w - 27, y + 8, 20, 19);

  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  text("X", x + w - 17, y + 17);
  pop();

  image(keyImg, x + 70, y + 80, 120, 120);

  fill(0);
  textSize(16);
  textAlign(LEFT, CENTER);
  text("Type a username and password to log on to Windows.", x + 130, y + 60);
  text("Username:", x + 130, y + 100);
  text("Password:", x + 130, y + 140);
  text(loginMessage, x + 130, y + 180);

  //input boxes

  fill(255);
  rect(x + 200, y + 90, 250, 20);
  rect(x + 200, y + 130, 250, 20);

  fill(0);
  let displayOneInput = usernameInput;
  let displayTwoInput = passwordInput;
  //blinking
  if (usernameFocused && frameCount % 60 < 30){
    displayOneInput += "|";
  }
  if (passwordFocused && frameCount % 60 < 30){
    displayTwoInput += "|";
  }

  text(displayOneInput, x + 205, y + 100);
  text(displayTwoInput, x + 205, y + 140);
}

function checkLogin(){
  let enteredUser = usernameInput.trim().toLowerCase();
  let enteredPass = passwordInput.trim().toLowerCase();
  let validUser = "alester";
  let validPass = "5646363"
  
  if (enteredUser === validUser && enteredPass === validPass){
    gameState = "desktop";
    loginMessage = "";
    usernameFocused = false;
    passwordFocused = false;
    usernameInput = "";
    passwordInput = "";
  }
  else {
    loginMessage = "Invalid username or password. Try again."
    passwordInput = "";
  }
}