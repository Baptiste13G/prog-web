function draw() {
  var canvas = document.getElementById("espace_de_dessin");
   var ctx = canvas.getContext("2d");

// on utilise une variable booléenne pour indiquer si le crayon est levé ou non

var dessine=false;

// une variable qui va gérer le nombre de tour de rotation

var nbre_tour=0;

canvas.addEventListener("mousedown", function() {
    dessine = true;
  });
canvas.addEventListener("mouseup", function() {
    dessine = false;
  });
canvas.addEventListener("mousemove", dessiner);

 // si souris est en mouvement
 function dessiner(evt){
   // on dessine si le stylo est abaissé
   if (dessine==true){
   var mousePos = getMousePos(canvas, evt);
   

   nbre_tour=nbre_tour+1;
    // on sauvegarde l'état du dessin
   ctx.save();
   //on translate l'origine du canvas à la position de la souris
ctx.translate(mousePos.x,mousePos.y);
// rotation de la page
   ctx.rotate((Math.PI / 180) * 25*nbre_tour);
// on dessine un carré
   ctx.strokeStyle = 'green';
   ctx.lineWidth = 3;
   ctx.strokeRect(20, 20, 20, 20);
   ctx.stroke();
       // on restore le canvas à l'état précédent la rotation
   ctx.restore();
   
  }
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