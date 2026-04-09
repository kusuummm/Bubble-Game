var timer=60;
var score=0;
var hitrn;
var timerint;
var gameStarted = false;

function showStartScreen() {
    document.querySelector("#pbtm").innerHTML = `
        <div id="startScreen">
            <button id="startBtn">Start Game</button>
        </div>
    `;

    document.querySelector("#startBtn").addEventListener("click", startGame);
}

function startGame() {
    gameStarted = true;
    timer = 60;
    score = 0;

    document.querySelector("#timerval").textContent = timer;
    document.querySelector("#scoreval").textContent = score;

    makeBubble();
    runtimer();
}

function makeBubble(){
    var clutter="";
    var bubbleNumbers = [];
    for(var i=1;i<=154;i++){
        var rn=Math.floor(Math.random()*100);
        bubbleNumbers.push(rn);
        clutter+=`<div class="bubble">${rn}</div>`
    }

    document.querySelector("#pbtm").innerHTML=clutter;

    hitrn = bubbleNumbers[Math.floor(Math.random() * bubbleNumbers.length)];
    document.querySelector("#hitval").textContent = hitrn;
}

function resetGame() {
    timer = 60;
    score = 0;

    document.querySelector("#timerval").textContent = timer;
    document.querySelector("#scoreval").textContent = score;
    document.querySelector("#pbtm").style.backgroundColor = "#fff";

    getNewHit();
    makeBubble();
    runtimer();
}

function runtimer(){
    var timerint=setInterval(function(){
        if(timer>0){
            timer--;
            document.querySelector("#timerval").textContent=timer;
        }
        else{
            clearInterval(timerint);
            document.querySelector("#pbtm").innerHTML=`
            <h1>Game Over</h1>
            <br>
            <h2>Your Score is ${score}</h2>
            <br>
            <button id="restartBtn">Restart Game</button>`;
            document.querySelector("#restartBtn").addEventListener("click", function(){
            resetGame();
    });
            
        }
    },1000)

}

function getNewHit(){
    hitrn=Math.floor(Math.random()*100);
    document.querySelector("#hitval").textContent=hitrn;
}

function increaseScore(){
    score+=10;
    document.querySelector("#scoreval").textContent=score;
}

function updateHitFromRemainingBubbles() {
    var bubbles = document.querySelectorAll(".bubble");

    if (bubbles.length === 0) {
        makeBubble();
        return;
    }

    var randomBubble = bubbles[Math.floor(Math.random() * bubbles.length)];
    hitrn = Number(randomBubble.textContent);
    document.querySelector("#hitval").textContent = hitrn;
}

document.querySelector("#pbtm").addEventListener("click",function(dets){
    if (!dets.target.classList.contains("bubble")) {
        return;
    }
    var clickednum=Number(dets.target.textContent);
    if(clickednum===hitrn){
        increaseScore();
        makeBubble();
    }
})

runtimer();
getNewHit();
makeBubble();
showStartScreen();