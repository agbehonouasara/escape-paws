"use strict"
 let joueur1="O";
 let joueur2 ="X";
 let currplayer= joueur1;
let popup = document.getElementById("popup")
 // 0 , 1, 2, 3, 4, 5, 6, 7, 8
 let game_carte = ["", "", "", "", "", "", "", "", ""];
 let gameCells;

 let winConditions = [
    [0, 1, 2], // horizontal
    [3, 4, 5], // horizontal
    [6, 7, 8], // horizontal
    [0, 3, 6], //vertical
    [1, 4, 7], //vertical
    [2, 5, 8], //vertical
    [0, 4, 8], //diagonal
    [2, 4, 6]  // anti- diagonal
 ];
 let rejouerGameButton
 let gameOver = false;
 let btncont = document.getElementById("btncont")

 window.onload= function(){
    // recupération des cellules 
    gameCells =  document.getElementsByClassName("game-cell");
    for (let cell of  gameCells) {
        cell.addEventListener("click", placeCell); 
    }

    //bouton rejouer 
    rejouerGameButton = document.getElementById("gamerejouer");
    rejouerGameButton.addEventListener("click" , rejouerGame);
 }

 function placeCell() {


    if (gameOver) {
        return;
        
    }
    if (currplayer !== joueur1) {
        return;
        
    }

    const index = parseInt(this.getAttribute("data-cell-index"));
    if (game_carte[index] != ""){
        return;
    }
        this.innerText = currplayer;
        game_carte[index] = currplayer;
    
    currplayer = joueur2 ;
    
    checkWinner();

    // au tour de l'ordi

    if (! gameOver){
        setTimeout(computerPlay, 500);
    }
 }

 function checkWinner() {
    for (let winCondition of winConditions) {
        let a = game_carte[winCondition[0]];
        let b = game_carte[winCondition[1]];
        let c = game_carte[winCondition[2]];

        if (a==b && b==c && a!= "") {
            for (let i = 0; i< game_carte.length; i++) {
                if (winCondition.includes(i)) {
                    gameCells[i].classList.add("winning-game-cell");
                                        
                }          
            }
            gameOver = true;

            popup.classList.add("show");
            return;
        }
    }

    if (!game_carte.includes("")) {
        gameOver = true;
        
    }
 }

 function rejouerGame() {
    gameOver= false;
    game_carte = ["", "", "", "", "", "", "", "", ""];
    for( let cell of gameCells) {
        cell.innerText ="";
        cell.classList.remove("winning-game-cell");

    }  
    popup.classList.remove("show");  
 }

 function computerPlay() {
    if (gameOver) {
        return;
    }
    let emptyIndex =[];
    for (let i = 0; i < game_carte.length; i++) {
        if (game_carte[i] === "") {
            emptyIndex.push(i); 
        }
        
    }
    if (emptyIndex.length=== 0) {
        return;  
    }

    let ramdoIndex = emptyIndex[Math.floor(Math.random()* emptyIndex.length)];

    game_carte[ramdoIndex] = joueur2;
    gameCells[ramdoIndex].innerText = joueur2;

    currplayer = joueur1;

    checkWinner();
 }

 btncont.addEventListener("click",()=>{
    window.location.href="plan"
 })