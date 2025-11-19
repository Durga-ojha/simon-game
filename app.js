let gameSeq = [];
let userSeq = [];



let btns = ["green","yellow","blue","pink"];
let started = false;

let level = 0;
let highScore = localStorage.getItem("highScore") || 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress",function () {
    if(started == false){
        console.log("start")
           started = true; 
           levelUp();
    }
   
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function (){
    btn.classList.remove("flash");  
    },250);
};




function levelUp(){
    userSeq =[];
    level++;

    h2.innerHTML = `high Score : ${highScore} <br> Level ${level} `;

// // choose random btns
let ranIdx = Math.floor(Math.random() * 3);
let ranCol = btns[ranIdx];
let randBtn = document.querySelector(`.${ranCol}`);
// console.log(ranIdx);
// console.log(ranCol);
// console.log(randBtn);
gameSeq.push(ranCol);
console.log(gameSeq);
btnFlash(randBtn);

}


// funct check ans 

function checkAns(idx){
    // console.log("curr level : ", level);
 
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        if(level > highScore){
            highScore = level;
            localStorage.setItem("highScore", highScore);
        }
        h2.innerHTML = `Game over! Your score was <b>${level}</b> <br>
        Press any key to start the game. <br> High score : <b>${highScore}</b>`;

        
        
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },350)
        reset();
    }
}

// kaam jo btn press hone ke baad hona chahiye
function btnPress(){
    console.log(this);
    let btn = this;
    btnFlash(btn);


 userCol = btn.getAttribute("id");
 console.log(userCol);
 userSeq.push(userCol);


 checkAns(userSeq.length-1);

}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}


function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}