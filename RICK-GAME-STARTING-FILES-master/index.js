const clouds = document.querySelectorAll(".hole");
const scoreBoard = document.querySelector(".score");
const head = document.querySelectorAll(".head");
let lastcloud;

let timeUp = false;
let score = 0;

function randomTime(min, max) {
  return Math.round(Math.random() * (max - min) + min);
}

function randomCloud(clouds) {
  const indexcloud = Math.floor(Math.random() * clouds.length);
    selectcloud = clouds[indexcloud];

    if (selectcloud === lastcloud) {
        return randomCloud(clouds);
}
    lastcloud = selectcloud;
       return selectcloud;
}

function showHead1() {
  const time = randomTime(600, 1000);
  const cloud = randomCloud(clouds);
    cloud.classList.add("up");
    setTimeout(() => {
      cloud.classList.remove("up");
      if (!timeUp) showHead1();
    }, time);
}

function showHead2() {
  const time = randomTime(400, 800);
  const cloud = randomCloud(clouds);
    cloud.classList.add("up");
    setTimeout(() => {
      cloud.classList.remove("up");
      if (!timeUp) showHead2();
    }, time);
}

function showHead3() {
  const time = randomTime(200, 400);
  const cloud = randomCloud(clouds);
    cloud.classList.add("up");
    setTimeout(() => {
      cloud.classList.remove("up");
      if (!timeUp) showHead3();
    }, time);
}

function playerscore(event) {
  if (!event.isTrusted) return;
    score++;
    this.parentNode.classList.remove("up");
    scoreBoard.textContent = score;
}
head.forEach(head => head.addEventListener("click", playerscore));

function startGame1() {
  scoreBoard.textContent = 0;
  timeUp = false;
  score = 0;
  showHead1();
  
  setTimeout(() => {
    timeUp = true;
    scoreBoard.textContent = `End ! Score : ${score}`;
  }, 10000);
}

function startGame2() {
  scoreBoard.textContent = 0;
  timeUp = false;
  score = 0;
  showHead2();
  
  setTimeout(() => {
    timeUp = true;
    scoreBoard.textContent = `End ! Score : ${score}`;
  }, 10000);
}

function startGame3() {
  scoreBoard.textContent = 0;
  timeUp = false;
  score = 0;
  showHead3();
  
  setTimeout(() => {
    timeUp = true;
    scoreBoard.textContent = `End ! Score : ${score}`;
  }, 10000);
}

var i=0;
var text1 = "novice";

var j=0;
var text2 = "intermediate";

var k=0;
var text3 = "expert";

function typeWriter1() {
  if (i < text1.length) {
    document.getElementById("demo1").innerHTML += text1.charAt(i);
    i++;
    setTimeout(typeWriter1, speed);
  }
}

function typeWriter2() {
  if (j < text2.length) {
    document.getElementById("demo2").innerHTML += text2.charAt(j);
    j++;
    setTimeout(typeWriter2, speed);
  }
}

function typeWriter3() {
  if (k < text3.length) {
    document.getElementById("demo3").innerHTML += text3.charAt(k);
    k++;
    setTimeout(typeWriter3, speed);
  }
}

function myClick() {
    for(var i=1; i<=3; i++) {
        document.getElementById("demo" + i).addEventListener("click",
            function(){ document.getElementById("demo1").style.display = "none"; 
                        document.getElementById("demo2").style.display = "none";
                        document.getElementById("demo3").style.display = "none"; }
        );
    }
}

document.getElementById("morty-play").addEventListener("click", function() {
    typeWriter1();
    typeWriter2();
    typeWriter3();
    myClick();
});