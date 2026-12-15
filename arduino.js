let port;
let freq = 0;
let potValue = 0;
let signalFound;
let previousSignal;
let signalStrength = 0;

let hasPrompted = true;

let testMode = true;
let testFrequency = 540;

function drawArduino(){
  if (!port.opened()) return;

	let inData = port.readUntil("\n");
  //console.log("read");

	if (inData && inData.length > 0) {
		let trimmed = inData.trim();
		
		if (trimmed.length > 0){
		  let parsed = Number(trimmed);
      if (Number.isNaN(potValue)) return;
      
      potValue = parsed;

      //console.log(potValue);
      freq = int(map(potValue, 0, 1023, 540, 1600));
		  //console.log("Frequency: " + freq);
      sendFrequency();
		}
  }
    
}

function sendFrequency(){
  signalFound = isValidFrequency(freq);
  updateRadioAudio();

  //console.log("Freq:", freq, "Signal found:", signalFound);
  if (signalFound){
    port.write(1 + "," + freq + "\n");
    //port.write(1);
  }
  else{
    //port.write(0);
    port.write(0 + "," + freq + "\n");
  }
  console.log(freq);
  previousSignal = signalFound;
}

function isValidFrequency(input){
	if (!currentTargetFile || !Number.isFinite(input) || !Number.isFinite(currentTargetFile.frequency)){
    signalStrength = 0;
    return false;
  }
	let difference = Math.abs(input - currentTargetFile.frequency);
  signalStrength = constrain(map(difference, 350, 0, 0, 1), 0, 1);
	if (difference <= 20){
		return true;
	}
	else{
		return false;
	}
}

function updateRadioAudio(){
  if (!audioStarted) return;
  
  if (isRecordingPlaying){
    staticSound.setVolume(0.05);
    radioVoice.setVolume(0.05);
    radioFilter.freq(400);
    return;
  }

  //less static as signal is stronger
  let staticVolume = map(signalStrength, 0, 1, 0.7, 0.1);
  //louder volume as signal is stronger
  let voiceVolume = map(signalStrength, 0, 1, 0, 1)
  //weaker signal = more muffled
  let cutoff = map(signalStrength, 0, 1, 800, 12000);

  if (signalStrength > 0.9){
    staticVolume = 0;
  }

  //staticSound.amp(staticVolume, 0.2);
  staticSound.setVolume(staticVolume);
  radioVoice.setVolume(voiceVolume, 0.2);
  radioFilter.freq(cutoff);
}

//creating a button to connect to a port!
function choosePort() {
  if (port.opened()) {
    //we can toggle our port open and close
    port.close();
  } else {
    port.open(9600);
  }
}