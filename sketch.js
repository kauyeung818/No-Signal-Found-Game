let gameState = "start";
let icons = [];
let evidence = [];
let font;

let computerImg;
let textImg;
let folderImg;
let recycleImg;
let interview1;
let interview2;
let soundImg;
let pictureImg;
let decoderImg;
let shutdownImg;
let errorImg;

let missingOG;
let missingOne;
let missingTwo;
let missingThree;
let windowOpenTime = 0;
let glitchDuration = 60;
let glitchSound;

let image2;
let image3;

let windowX;
let windowY;
let windowW;
let windowH;

let draggingWindow = null;
let offsetX = 0;
let offsetY = 0;

let windows = [];
let activeWindow = null;

let startMenuOpen = false;
let shutdownMenuOpen = false;
let shutdownFocused = false;
let restartFocused = false;

let computerErrorOpen = false;
let lockedErrorOpen = false;
let crashSound;
let crashSoundPlayed = false;
let popupSound;

let decoderOpen = false;
let decoderInput = "";
let decoderMessage = "WAITING..."
let decoderFocused = false;

let staticSound;
let radioVoice;
let radioFilter;
let audioStarted = false;
let isRecordingPlaying = false;

let displayTime;
let timeSlider;

let currentTargetFile = null;
let startSoundPlayed = false;
let usernameInput = "";
let passwordInput = "";
let usernameFocused = false;
let passwordFocused = false;
let loginMessage = "";

function preload(){
  font = loadFont('assets/W95FA.ttf');
  startscreen = loadImage('assets/startscreen.jpg');
  keyImg = loadImage('assets/password.png');
  cursor = loadImage('assets/cursor.png');

  computerImg = loadImage('assets/computer.png');
  textImg = loadImage('assets/read.png');
  folderImg = loadImage('assets/folder.png');
  recycleImg = loadImage('assets/recyclebin.png');
  soundImg = loadImage('assets/sound.png');
  pictureImg = loadImage('assets/image.png');
  decoderImg = loadImage('assets/decoder.png');
  shutdownImg = loadImage('assets/shutdown.png');
  errorImg = loadImage('assets/error.png');
  crashSound = loadSound('assets/crashSound.mp3');
  popupSound = loadSound('assets/popupSound.wav');

  missingOG = loadImage('assets/missingOG.png');
  missingOne = loadImage('assets/missingOne.png');
  missingTwo = loadImage('assets/missingTwo.png');
  missingThree = loadImage('assets/missingThree.png');
  glitchSound = loadSound('assets/glitchSound.mp3');

  image2 = loadImage('assets/image2.png');
  image3 = loadImage('assets/image3.jpeg');
  
  startupSound = loadSound('assets/startupsound.mp3');
  clickSound = loadSound('assets/click.mp3');
  interview1 = loadSound('assets/interview1.wav');
  interview2 = loadSound('assets/interview2.wav');

  //radio sounds
  //staticSound = new p5.Noise("white");
  staticSound = loadSound('assets/static.mp3');
  radioVoice = loadSound('assets/radiovoice.mp3');
  radioFilter = new p5.LowPass();

  radioVoice.disconnect();
  radioVoice.connect(radioFilter);
}

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent('crt-screen');
  textFont(font);
  imageMode(CENTER);
  textAlign(CENTER, CENTER);
  noCursor();
  //cursor('assets/cursor.png');

  glitchSound.setVolume(0.5);

  staticSound.setVolume(0);
  staticSound.loop();
  radioVoice.loop();
  radioVoice.setVolume(0);
  staticSound.pan(1);
  radioVoice.pan(1);

  interview1.setVolume(1);
  interview2.setVolume(1);

  audioStarted = true;

  windowW = width * 0.4;
  windowH = height * 0.5;
  windowX = width/2 - windowW/2;
  windowY = height/2 - windowH/2;

  port = createSerial();
  let usedPorts = usedSerialPorts();
  if (usedPorts.length > 0) {
    port.open(usedPorts[0], 9600);
  }

  //creates arrays full of icon objects
  icons = [
    {
      name: "My Computer",
      img: computerImg,
      app: "computer",
      x: 20,
      y: 0
    },
    {
      name: "README.txt",
      img: textImg,
      app: "read",
      x: 20,
      y: 80},
    {
      name: "Files",
      img: folderImg,
      app: "files",
      x: 20,
      y: 160},
    {
      name: "Decoder",
      img: decoderImg,
      app: "decoder",
      x: 20,
      y: 240},
    {
      name: "Recycle Bin",
      img: recycleImg,
      app: "recycle",
      x: 20,
      y: height - 135}
  ]

  evidence = [
    {
      name:"Entry #4",
      img: textImg,
      type: "text",
      frequency: 590,
      content: "Case:\n" +
      "Entry #4\n\n" +
      "There are currently three confirmed disappearances just this month. Something tells me they're all connected, but the victims have no apparent connection to each other. Different ages, occupations, backgrounds, etc.\n\n" +
      "Except for one thing. Two of the victims had been reportedly attending the same religious service, the one at St. Monica's. An organization named the Choir of the Amber Lord runs it twice a week. I tried asking around, but no one knows anything out of the ordinary. I'm not sure if this is just a fluke or not. I'll continue updating these entries.\n\n" +
      "Note: Stop using the office computer to search up things. I think someone's been accessing my files.",
      unlocked: false,
      viewed: false
    },
    {
      name:"MISSING",
      img: pictureImg,
      type: "picture",
      frequency: 1400,
      hasGlitched: false,
      unlocked: false,
      viewed: false
    },
    {
      name:"Interview 1",
      img: soundImg,
      type: "audio",
      frequency: 740,
      sound: interview1,
      unlocked: false,
      viewed: false
    },
    {
      name:"Image 2",
      img: pictureImg,
      type: "picture",
      frequency: 1270,
      unlocked: false,
      viewed: false
    },
    {
      name:"Personal Logs",
      img: textImg,
      type: "text",
      frequency: 680,
      content: "I haven't been sleeping well lately.\n\n" +
      "Every time I close my eyes to rest, I keep thinking about that phone call. I've tried tracing the number, but it led me nowhere. And when I do sleep, I keep having these strange dreams. I can never remember them, but I wake up sweating and out of breath.\n\n" +
      "Yesterday, I attended one of the Choir's sessions. On the surface, nothing seems out of the ordinary, but I swear there was something off about the members. Something inhuman. For one, they dress in all black and every one of them looks pale and gaunt. I don't know how to explain it.\n\n" +
      "When I returned to my office, I received a newsletter from them. It was just sitting there on my desk, inviting me to come to their next session. I don't remember giving them my real name.\n\n" +
      "I've decided to take a break from the investigation for a few days. Something isn't adding up.",
      unlocked: false,
      viewed: false
    },
    {
      name:"Interview 2",
      img: soundImg,
      type: "audio",
      frequency: 860,
      sound: interview2,
      unlocked: false,
      viewed: false
    },
    {
      name:"OPEN ME",
      img: textImg,
      unlocked: false,
      viewed: false
    },
    {
      name:"Need a hint?",
      img: textImg,
      type: "text",
      content: "Try taking a look at the radio's LED, or pay attention to the static.",
      unlocked: true
    }
  ]

  currentTargetFile = evidence[Math.floor(random(evidence.length))];
  //console.log(currentTargetFile);
}

function testRadio() {
  // Map your mouse X position across the canvas to simulate turning the pot
  freq = int(map(mouseX, 0, width, 540, 1600, true));

  // Run your exact same station-checking logic
  signalFound = isValidFrequency(freq);

  // Display debug info on screen so you can see where you are tuning
  fill(255);
  textSize(16);
  text("Frequency: " + freq + " kHz", width/2, 140);
  text("Signal Strength: " + nf(signalStrength, 1, 2), width/2, 180);
  //text("Signal Strength: " + signalStrength, 100, 180);
}

function draw() {
  drawArduino();
  updateRadioAudio();
  if (gameState === "start"){
    drawStart();
  }
  else if (gameState === "lock"){
    drawLockScreen();
  }
  else if (gameState === "desktop"){
    drawDesktop();
    for (let win of windows){
      drawApp(win);
    }
    if (startMenuOpen){
      drawStartMenu();
    }
    if (shutdownMenuOpen){
      drawShutdownMenu();
    }
    if (computerErrorOpen){
      drawMyComputer();
    }
    if (lockedErrorOpen){
      drawErrorLocked();
    }
  }
  else if (gameState === "shutdown"){
    drawShutdown();
  }
  else if (gameState === "end"){
    drawCrashScreen();
  }
  image(cursor, mouseX + 9, mouseY + 8);
  //testRadio();
  //console.log(currentTargetFile.frequency);
}