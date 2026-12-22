"use strict"
/* le code va s'executer lorsque la page est entierement chargee */
window.onload=  function()
{
    /*recuperation du conteneur du puzzel */
    const puzzel =  this.document.getElementById("puzzel");
    const fragment= document.createDocumentFragment();
    //melange aleatoire des pieces du puzzel

    while(puzzel.children.length){
        const randomIndex = Math.floor(Math.random() * puzzel.children.length);
        fragment.appendChild(puzzel.children [randomIndex]);
    }
    //reinsertion des pieces melange dans le puzzel
    puzzel.appendChild(fragment);

}
//declencher en debut du drag d'une piece
function drag(event){

    //stocker l'id de l'element
    event.dataTransfer.setData("text", event.target.id);

} 
//autorisation du depot
function dropOver(event){
    event.preventDefault();

}
//declencher le depot
function drop(event){
    event.preventDefault();
    //récuperer l'id de la pièce 
    const renta = event.dataTransfer.getData("text");
     
    const piece = document.getElementById(renta);
    if (!piece) {
        return;
        
    }
    // trouver la bonne piece
    const box =  event.target.closest(".box2");
    if (!box) {
        return;
        
    }

     // une seule pièce par case *
     if (box.children.length > 0) {
        return;
    }


    /*ajoute la piece deposer sur la zone cible */
    box.appendChild(piece);


    checkPuzzleSolved();
}

function checkPuzzleSolved() {

    // Récupère toutes les cases finales 
    const boxes = document.querySelectorAll(".box2");

    // Vérifie chaque case une par une 
    for (let box of boxes) {

        // Si la condition de jeu
        
        if ( box.children.length === 0) {
            return;
        }

        const pieceId = box.children[0].id;

        const expected = "block" + dataset.pos;
        if (pieceId !== expected){
           
            return;
        }
    }
    showWin();
}


function showWin() {

    // Affiche le bouton "Continuer" 
    const btn= document.getElementById("btn");
    btn.classList.remove("hidden");
    btn.style.display = "block";
    console.log("Finito Fini");
}

 // Exemple : aller à une autre page
window.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btn");
    btn.addEventListener("click", () => {
        window.location.href = "/chambreSeb";
    });
});//la suite du jeu

   
  
