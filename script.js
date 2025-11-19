let gameSeq = [];
let userSeq = [];



let btns = ["green","yellow","blue","pink"];
let started = false;

let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress",function () {
    if(started == false){
        console.log("start")
           started = true; 
          
    }
    levelUp();
});



function levelUp(){
    level++;

    h2.innerText = `Level ${level}`;}