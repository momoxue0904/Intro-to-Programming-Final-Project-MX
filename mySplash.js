class Splash {

 constructor() {
   
  this.splashBorder = 100;
  fill(255);
  stroke(255, 0, 0)
  rect(this.splashBorder, this.splashBorder, windowWidth-this.splashBorder*2, windowHeight-this.splashBorder*2);
  // draw a rectangle like this in a 3D enviornment
  // rect(this.splashBorder-(windowWidth/2), this.splashBorder-(windowHeight/2), windowWidth-this.splashBorder*2, windowHeight-this.splashBorder*2);
  fill(0, 0, 222);
  strokeWeight(3)
   
  line(windowWidth-this.splashBorder-40, this.splashBorder+20,windowWidth-this.splashBorder-20, this.splashBorder+40)
   line(windowWidth-this.splashBorder-20, this.splashBorder+20,windowWidth-this.splashBorder-40, this.splashBorder+40)
   
  this.title = createDiv("Insect Light Trap Simulator");
  this.title.style('color:deeppink');
  this.title.style('font-family: Arial, Helvetica, sans-serif');
  this.title.position(this.splashBorder+20, this.splashBorder+20);
  
  this.name = createDiv("Momo Xue");
  this.name.position(this.splashBorder+20, this.splashBorder+60);
  
  this.info = createDiv("This is my final project for the course Intro to Programming. This is my first time using p5js so this is quite basic but hopefully a fun piece of code. This is a simulator based on real-life entomological field work, which noctornal insected are attrated to a light source and they can be collected. This recreate a nighttime scene where different insects that have different colors drawn toward a light source and land on a white sheet. Different insects will have different rarity. By clicking the insects, they will become part of your bug specimen collection. If not, they might fly away after a while, just like what they'll do in the wild. <p> Have fun being a cyber-entomologist and collecting some cool bugs! <p> <a href=https://editor.p5js.org/MomoXue/full/_kaz3pHTF>view code</a>");
  
  this.info.position(this.splashBorder+20, this.splashBorder+100);
  this.info.size(windowWidth-this.splashBorder*2-50, windowHeight-this.splashBorder*2-50)
   

  
}
  
  update(){
       if(mouseX > windowWidth-this.splashBorder-40 && 
          mouseX < windowWidth-this.splashBorder-20 
          && mouseY < this.splashBorder+40 
          && mouseY > this.splashBorder+20
     ){
     return true
   }
  }
 
  hide(){
    this.title.remove()
    this.name.remove()
    this.info.remove()
  }
}

