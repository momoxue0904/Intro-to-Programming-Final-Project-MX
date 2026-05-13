var mode = 0;

let bugs = [];
let collection = [];
let collectedNames = [];

let popup = "";
let popupTimer = 0;

let lightX, lightY;
let sheet;

let osc;

let bugTypes = [
  {name: "Moth", color: [220, 220, 200], rarity: 0.3, freq: 220, wave: "sine"},
  {name: "Beetle", color: [240, 200, 50], rarity: 0.2, freq: 120, wave: "square"},
  {name: "Katydid", color: [100, 220, 120], rarity: 0.2, freq: 400, wave: "triangle"},
  {name: "Wasp", color: [255, 180, 0], rarity: 0.15, freq: 300, wave: "sawtooth"},
  {name: "Fly", color: [180, 180, 180], rarity: 0.15, freq: 500, wave: "triangle"}
];


function setup() {
  createCanvas(windowWidth, windowHeight);
  splash = new Splash();
  
sheet = {
  x: width/2 - 180,
  y: height/2,
  w: 360,
  h: 160
};

lightX = sheet.x + sheet.w/2;
lightY = sheet.y - 80;

osc = new p5.Oscillator();
osc.start();
osc.amp(0);
  
  mySlider = createSlider() // gui example. use the .position method in the draw function
}

function draw() {
  if (mouseIsPressed == true && splash.update() == true) {
    mode = 1;
  }
  
  if (mode == 1) {
    splash.hide();
    
    // your code here, so delete from here...
    background(20, 20, 35);

drawLight();
drawSheet();

if (random(1) < 0.008 && bugs.length < 10) {
  let b = new Bug(getRandomBugType());
  bugs.push(b);
  playBugSound(b.type);
}

for (let i = bugs.length - 1; i >= 0; i--) {
  let b = bugs[i];
  b.move();
  b.display();

  if (b.y < -50) {
    bugs.splice(i, 1);
  }
}

drawCollection();
drawPopup();
    // ... to here
  }
}


function drawBugShape(type, x, y, scaleFactor = 1) {
  push();
  translate(x, y);
  scale(scaleFactor);

  noStroke();

  if (type.name === "Moth") {
    fill(type.color);
    ellipse(-6, 0, 14, 10);
    ellipse(6, 0, 14, 10);
    fill(80);
    ellipse(0, 0, 6, 10);
  }

  else if (type.name === "Beetle") {
    fill(type.color);
    ellipse(0, 0, 12, 14);
    stroke(0);
    line(0, -7, 0, 7);
    noStroke();
    fill(50);
    ellipse(0, -8, 6, 6);
  }

  else if (type.name === "Katydid") {
    fill(type.color);
    ellipse(0, 0, 16, 6);
    stroke(0);
    line(-6, 2, -10, 8);
    line(6, 2, 10, 8);
  }

  else if (type.name === "Wasp") {
    fill(255, 200, 0);
    ellipse(0, 0, 14, 6);
    stroke(0);
    line(-3, -3, -3, 3);
    line(3, -3, 3, 3);
    noStroke();
    fill(200, 200, 255, 150);
    ellipse(-2, -5, 8, 6);
    ellipse(2, -5, 8, 6);
  }

  else if (type.name === "Fly") {
    fill(type.color);
    ellipse(0, 0, 8, 6);
    fill(220, 220, 255, 150);
    ellipse(-3, -4, 6, 5);
    ellipse(3, -4, 6, 5);
    fill(50);
    ellipse(0, -4, 4, 4);
  }

  pop();
}

function drawLight() {
  noStroke();
  fill(255, 255, 180, 80);
  ellipse(lightX, lightY, 120);
  fill(255);
  ellipse(lightX, lightY, 20);
}

function drawSheet() {
  fill(230);
  rect(sheet.x, sheet.y, sheet.w, sheet.h);
}

class Bug {
  constructor(type) {
    this.type = type;
    this.x = random(width);
    this.y = random(-50, 0);

    this.targetX = random(sheet.x, sheet.x + sheet.w);
    this.targetY = random(sheet.y, sheet.y + sheet.h);

    this.state = "flying";
    this.timer = 0;
    this.maxTime = random(300, 500);

    this.offset = random(1000);
  }

  move() {
    if (this.state === "flying") {
      let dx = this.targetX - this.x;
      let dy = this.targetY - this.y;

      let wiggle = map(noise(this.offset), 0, 1, -2, 2);
      this.offset += 0.01;

      this.x += dx * 0.02 + wiggle;
      this.y += dy * 0.02;

      if (dist(this.x, this.y, this.targetX, this.targetY) < 5) {
        this.state = "landed";
        this.timer = 0;
      }
    }

    else if (this.state === "landed") {
      this.timer++;

      if (this.timer > this.maxTime) {
        this.state = "leaving";
      }
    }

    else if (this.state === "leaving") {
      this.y -= 2;
      this.x += random(-1, 1);
    }
  }

  display() {
    let angle = atan2(this.targetY - this.y, this.targetX - this.x);

    push();
    translate(this.x, this.y);
    rotate(angle);
    drawBugShape(this.type, 0, 0, 1);
    pop();
  }
}

function playBugSound(type) {
  osc.setType(type.wave);
  osc.freq(type.freq);
  osc.amp(0.3, 0.05);
  osc.amp(0, 0.3);
}

function mousePressed() {

  userStartAudio();

  for (let i = bugs.length - 1; i >= 0; i--) {
    let b = bugs[i];

    if (b.state === "landed") {
      let d = dist(mouseX, mouseY, b.x, b.y);

      if (d < 12) {
        collection.push(b.type);

        if (!collectedNames.includes(b.type.name)) {
          collectedNames.push(b.type.name);

          popup = "New species: " + b.type.name;
          popupTimer = 120;

          if (collectedNames.length === 5) {
            popup = "Congratulations, Entomologist!";
            popupTimer = 180;
          }
        }

        bugs.splice(i, 1);
      }
    }
  }
}

function drawCollection() {
  fill(255);
  textSize(14);

  text("Collection:", width - 160, 20);
  text(collectedNames.length + " / 5 species", width - 160, 40);

  let cols = 4;
  let spacingX = 30;
  let spacingY = 30;

  for (let i = 0; i < collection.length; i++) {

    let col = i % cols;
    let row = floor(i / cols);

    let x = width - 140 + col * spacingX;
    let y = 80 + row * spacingY;

    drawBugShape(collection[i], x, y, 0.6);
  }
}

function drawPopup() {
  if (popupTimer > 0) {
    fill(255);
    textAlign(CENTER);
    textSize(20);

    text(popup, width/2, 40);

    popupTimer--;
  }
}

function getRandomBugType() {

  let r = random(1);
  let sum = 0;

  for (let i = 0; i < bugTypes.length; i++) {

    sum += bugTypes[i].rarity;

    if (r < sum) {
      return bugTypes[i];
    }
  }

  return bugTypes[0];
}