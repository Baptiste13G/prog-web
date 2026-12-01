function draw() {
  
   var canvas = document.getElementById("espace_de_dessin");
   var ctx = canvas.getContext("2d");

// on installe 1 détecteur d'événements sur l'élément canvas
canvas.addEventListener("mousemove",dessiner_avec_la_souris, false); 


 // si souris est en mouvement
 function dessiner_avec_la_souris(evt){
 // on récupère les coordonnées de la souris dans le canvas
var mousePos = getMousePos(canvas, evt);
// on dessine un cercle plein
ctx.beginPath();
ctx.strokeStyle="red";
ctx.arc(mousePos.x, mousePos.y, 6, 0, 2*Math.PI); 
ctx.stroke();
  } 

// fonction qui détermine la position de la souris par rapport à la page et
// par rapport à la position du canvas dans la page
// x et y sont alors les coordonnées de la souris par rapport à l'espace du canvas
function getMousePos(canvas, evt) {
         var rect = canvas.getBoundingClientRect();
         return {
           x: evt.clientX - rect.left,
           y: evt.clientY - rect.top
         };
       }
}

document.addEventListener('DOMContentLoaded', draw);