const logo = document.querySelector("#logocrazyracers");
const playbtn = document.querySelector("#playbtn");
const shopbtn = document.querySelector("#shopbtn");
const abtbtn = document.querySelector("#aboutbtn");
const obstacle1 = document.querySelector("#ob1-black");
const obstacle2 = document.querySelector("#ob2-grey");
const obstacle3 = document.querySelector("#ob3-red");
const obstacle4 = document.querySelector("#ob4-white");
let usercar = document.querySelector("#user-car");
const startitems = document.querySelector(".startmenuitemcon");
const overcon = document.querySelector("#gameovercon");
const sign1 = document.querySelector("#gameoversign1");
const sign2 = document.querySelector("#gameoversign2");
const sign3 = document.querySelector("#gameoversign3");
const sign4 = document.querySelector("#gameoversign4");
const sign5 = document.querySelector("#gameoversign5");
const overbg = document.querySelector("#gameoverbg");
const accitext = document.querySelector("#accident");
const suctext = document.querySelector("#success");
const againbtn = document.querySelector("#playagainbtn");
const homebtn = document.querySelector("#homebtn");
const barline = document.querySelector("#barline");
const barcolor = document.querySelector("#barcolor");
const locationcon = document.querySelector("#locationcon");
const gamearea = document.querySelector("#gamearea");
const other = document.querySelector("#other");
const cars = document.querySelectorAll(".cars");
const road = document.querySelector("#road");
const body = document.querySelector("body");
const nextbtn = document.querySelector("#nextbtn")
const congra = document.querySelector("#congra")
let aftershop = document.querySelector("#aftershopbtn")
let usercars = document.querySelectorAll(".usercarsop")
let monghicarcon = document.querySelector("#monghicarcon")
let monghicar = document.querySelector("#monghicar")
let whitecarcon = document.querySelector("#whitecarcon")
let whitecar = document.querySelector("#whitecar")
let yellowcarcon = document.querySelector("#yellowcarcon")
let yellowcar = document.querySelector("#yellowcar")
let crrcar = document.querySelector("#crrcar")
let screen = document.querySelector("#screen")
let redcarcon = document.querySelector("#redcarcon")
let redcar = document.querySelector("#redcar")
const savedCar = localStorage.getItem("selectedcar");
const forred = document.querySelector("#imgforred")
let imgofselect = document.querySelector("#imgofselectedcar")
let blackcarcon = document.querySelector("#blackcarcon")
let blackcar = document.querySelector("#blackcar")
let purplecarcon = document.querySelector("#purplecarcon")
let purplecar = document.querySelector("#purplecar")
let backbtn = document.querySelector("#backbtn")
let backcon = document.querySelector("#backbtncon")
let headabt = document.querySelector("#headingforabt")
let maincontent = document.querySelector("#pmaincontent")
let swamitxt = document.querySelector("#swamitxt")
if (savedCar) usercar.src = savedCar;
let usercarposition = 160;
let step = 5;
let collisionAnim;
let spawnTimeout;
const obstacles = [obstacle1, obstacle2, obstacle3, obstacle4];
const gameoversigns = [sign1, sign2, sign3, sign4, sign5];
function getRandomX() {
    const roadWidth = road.offsetWidth;
    const carWidth = usercar.offsetWidth;
    const minX = 0;
    const maxX = roadWidth - carWidth;
    return Math.floor(Math.random() * (maxX - minX + 1)) + minX;
}
function getRandomDelay() {
    return Math.floor(Math.random() * 2000) + 1500;
}
function spawnObstacle() {
  let obsTemplate = obstacles[Math.floor(Math.random() * obstacles.length)];
  let obs = obsTemplate.cloneNode(true);
  obs.classList.add("obstacles");
  gamearea.appendChild(obs);
  let randomX = getRandomX();
  obs.style.left = randomX + "px";
  obs.style.top = "-100px";
  obs.style.display = "block";
  obs.style.position = "absolute";
  let posY = -100;
  function fall() {
    posY += 2;
    obs.style.top = posY + "px";
    if (posY < gamearea.offsetHeight) {
      requestAnimationFrame(fall);
    } else {
      obs.remove();
    }
  }
  fall();
  spawnTimeout = setTimeout(spawnObstacle, getRandomDelay());
}
function hideAllGameElements() {
    screen.style.display = "none"
    obstacles.forEach(o => o.style.display = "none");
    usercars.forEach(c => c.style.display = "none");
    barline.style.display = "none";
    barcolor.style.display = "none";
    locationcon.style.display = "none";
    road.style.display = "none";
    usercar.style.display = "none";
    overbg.style.display = "none";
    againbtn.style.display = "none";
    homebtn.style.display = "none";
    suctext.innerText = "";
    accitext.innerText = "";
    gameoversigns.forEach(s => s.style.display = "none");
    nextbtn.style.display = "none"
    congra.style.display = "none"
    backbtn.style.display = "none"
    headabt.style.display = "none"
    maincontent.style.display = "none"
    swamitxt.style.display = "none"
}
hideAllGameElements();
function startGame() {
    hideAllGameElements();
    spawnObstacle()
    usercar.classList.remove("blur")
    road.classList.remove("blur")
    obstacles.forEach(o => o.classList.remove("blur"));
    body.style.background = "none"
    body.style.backgroundColor = "green"
    obstacles.forEach(o => o.style.removeProperty("display"));
    gamearea.style.removeProperty("display");
    overcon.style.removeProperty("display");
    other.style.removeProperty("display");
    cars.forEach(c => c.style.removeProperty("display"));
    locationcon.style.removeProperty("display");
    barline.style.removeProperty("display");
    road.style.removeProperty("display");
    usercar.style.removeProperty("display");
    barcolor.style.removeProperty("display");
    road.classList.add("move-road");
    obstacle1.classList.add("move-ob1");
    obstacle2.classList.add("move-ob2");
    obstacle3.classList.add("move-ob3");
    obstacle4.classList.add("move-ob4");
    usercarposition = 170;
    usercar.style.left = usercarposition + "px";
    logo.style.display = "none";
    playbtn.style.display = "none";
    shopbtn.style.display = "none";
    abtbtn.style.display = "none";
    restartBar();
    checkCollision();
}
function moveCar(event) {
    if(event.key === "ArrowLeft") {
        usercarposition -= step;
        if(usercarposition < 0) usercarposition = 0;
    } else if(event.key === "ArrowRight") {
        usercarposition += step;
        if(usercarposition > gamearea.offsetWidth - usercar.offsetWidth) {
            usercarposition = gamearea.offsetWidth - usercar.offsetWidth;
        }
    }
    usercar.style.left = usercarposition + "px";
}
function isColliding(car, obstacle) {
    const carRect = car.getBoundingClientRect();
    const obsRect = obstacle.getBoundingClientRect();
    const verticalOverlap = carRect.bottom >= obsRect.top && carRect.top <= obsRect.bottom;
    const horizontalOverlap = carRect.right >= obsRect.left && carRect.left <= obsRect.right;
    return verticalOverlap && horizontalOverlap;
}
function checkCollision() {
    const currentObstacles = document.querySelectorAll(".obstacles");
    currentObstacles.forEach(obstacle => {
        if (isColliding(usercar, obstacle)) {
            console.log("get hit!");
            gameOver(obstacle);
            obstacle.style.top = "-5rem"
        }
    });
    collisionAnim = requestAnimationFrame(checkCollision);
}
function gameOver(obs) {
    cancelAnimationFrame(collisionAnim);
    clearTimeout(spawnTimeout);
    const currentObstacles = document.querySelectorAll(".obstacles");
    currentObstacles.forEach(o => o.remove());
    road.classList.remove("move-road");
    obstacle1.classList.remove("move-ob1");
    obstacle2.classList.remove("move-ob2");
    obstacle3.classList.remove("move-ob3");
    obstacle4.classList.remove("move-ob4");
    obstacles.forEach(o => o.classList.add("blur"));
    usercar.classList.add("blur");
    road.classList.add("blur");
    overbg.style.display = "block";
    againbtn.style.display = "block";
    homebtn.style.display = "block";
    accitext.innerText = "ACCIDENT";
    const randomSign = gameoversigns[Math.floor(Math.random() * gameoversigns.length)];
    randomSign.style.display = "block";
    barline.style.animationPlayState = "paused";
    barcolor.style.animationPlayState = "paused";
}
function restartBar() {
    barline.style.animation = "none";
    barline.offsetHeight;
    barline.style.animation = "move-line 60s linear 1s forwards";
    barcolor.style.animation = "none";
    barcolor.offsetWidth;
    barcolor.style.animation = "fillBar 60s linear 1s forwards";
}
function restartGame() {
    obstacles.forEach(o => {
        o.classList.remove("blur");
        o.style.top = "-5rem";
    });
    usercar.classList.remove("blur");
    road.classList.remove("blur");
    overbg.style.display = "none";
    againbtn.style.display = "none";
    homebtn.style.display = "none";
    accitext.innerText = "";
    gameoversigns.forEach(s => s.style.display = "none");
    startGame();
}
function goHome() {
    cancelAnimationFrame(collisionAnim);
    hideAllGameElements();
    cars.forEach(c => c.style.display = "none");
    body.style.background = "linear-gradient(90deg, rgba(48,42,155,1) 0%, rgba(148,120,208,1) 30%, rgba(122,184,204,1) 50%, rgba(148,120,208,1) 70%, rgba(86,83,237,1) 100%)";
    logo.style.removeProperty("display");
    playbtn.style.removeProperty("display");
    shopbtn.style.removeProperty("display");
    abtbtn.style.removeProperty("display");
    road.classList.remove("move-road");
    obstacle1.classList.remove("move-ob1");
    obstacle2.classList.remove("move-ob2");
    obstacle3.classList.remove("move-ob3");
    obstacle4.classList.remove("move-ob4");
}
function winGame() {
    clearTimeout(spawnTimeout);

    const currentObstacles = document.querySelectorAll(".obstacles");
    currentObstacles.forEach(o => o.remove());
    congra.style.removeProperty("display")
    nextbtn.style.removeProperty("display")
    homebtn.style.removeProperty("display")
    obstacles.forEach(o => o.classList.add("blur"));
    usercar.classList.add("blur");
    road.classList.add("blur");
    road.classList.remove("move-road");
    overbg.style.display = "block";
    suctext.innerText = "SUCCESS";
    road.classList.remove("move-road");
}
let levelnum = document.querySelector("#level")
let levelnumafter = 1
nextbtn.addEventListener("click",() => {
    levelnumafter++
    levelnum.innerText = levelnumafter
    localStorage.setItem("level",levelnumafter)
    restartGame()
})
function hideAllshopElements(){
    logo.style.display = "none"
    playbtn.style.display = "none"
    shopbtn.style.display =  "none"
    abtbtn.style.display = "none"
}
forred.style.display = "none"
function displayshopelement(){
    usercars.forEach(c => c.style.removeProperty("display"));
    screen.style.removeProperty("display")
    backbtn.style.removeProperty("display")
}
monghicarcon.addEventListener("click",() => {
    const monghicar = "./ai_monghi_car.png"
    usercar.src = monghicar
    localStorage.setItem("selectedcar",monghicar)

    imgofselect.src = "./monghi-car.png"
})
whitecarcon.addEventListener("click",() => {
    const whitecar = "./ai_white_car.png"
    usercar.src = whitecar
    localStorage.setItem("selectedcar",whitecar)
    imgofselect.src = ".white-car.png"
})
yellowcarcon.addEventListener("click",() => {
    const yellowcar = "./ai car yellow.png"
    usercar.src = yellowcar
    localStorage.setItem("selectedcar",yellowcar)
    imgofselect.src = "./yellow-car.png"
})
blackcarcon.addEventListener("click",() => {
    const blackcar = "./ai_black_car_3.png"
    usercar.src = blackcar
    localStorage.setItem("selectedcar",blackcar)
    imgofselect.src = "./black-car.png"
})
purplecarcon.addEventListener("click",() => {
    const purplecar = "./ai_purple_car.png"
    usercar.src = purplecar
    localStorage.setItem("selectedcar",purplecar)
    imgofselect.src = "./puple-car.png"
})
redcarcon.addEventListener("click",() => {
    const redcar = "./user-car.png"
    usercar.src = redcar
    localStorage.setItem("selectedcar",redcar)
    imgofselect.src = "./ai_red_car.png"
})
const selectedskin = localStorage.getItem("selectedcar")
function openshop() {
    usercars.forEach((o) => {
        o.style.backgroundColor = "#17C3B2"
    })
    body.style.background = "none"
    body.style.backgroundColor = "blue"
    hideAllshopElements()
    displayshopelement()
    screen.src = selectedskin
}
backbtn.addEventListener("click",() => {
    usercars.forEach((o) => {
        o.style.display = "none"
    })
    body.style.background = "linear-gradient(90deg, rgba(48,42,155,1) 0%, rgba(148,120,208,1) 30%, rgba(122,184,204,1) 50%, rgba(148,120,208,1) 70%, rgba(86,83,237,1) 100%)"
    screen.style.display = "none"
    backbtn.style.display = "none"
    logo.style.removeProperty("display")
    playbtn.style.removeProperty("display")
    shopbtn.style.removeProperty("display")
   abtbtn.style.removeProperty("display")
})
function hideAllabtElements() {
    logo.style.display = "none"
    playbtn.style.display = "none"
    shopbtn.style.display =  "none"
    abtbtn.style.display = "none"    
}
function displayabtelement() {
    headabt.style.removeProperty("display")
    maincontent.style.removeProperty("display") 
    swamitxt.style.removeProperty("display")
}
function openabt() {
    hideAllabtElements()
    displayabtelement()
    body.style.background = "none"
    body.style.backgroundColor = "black"
}
abtbtn.addEventListener("click",openabt)
shopbtn.addEventListener("click",openshop)
playbtn.addEventListener("click", startGame);
document.addEventListener("keydown", moveCar);
againbtn.addEventListener("click", restartGame);
homebtn.addEventListener("click", goHome);
barcolor.addEventListener("animationend", winGame);