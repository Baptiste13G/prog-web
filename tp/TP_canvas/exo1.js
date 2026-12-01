function draw() {
// on déclare un élément canvas qui correspond à l'id de la balise canvas
var canvas = document.getElementById("espace_de_dessin");
// on déclare notre feuille de dessin ctx qui sera une version 2D du canvas
   var ctx = canvas.getContext("2d");
/*
// on déclare une couleur de remplissage
 ctx.fillStyle = "rgb(200,0,0)";
// on ajoute un rectangle à notre feuille de dessin ctx
 ctx.fillRect (10, 10, 55, 50);
// on change la couleur de remplissage avec une opacité de 0.5
 ctx.fillStyle = "rgba(0, 0, 200, 0.5)";
 // on ajoute un nouveau rectangle;
 ctx.fillRect (30, 30, 55, 50);
 // On dessine un cercle
 ctx.beginPath();
  ctx.fillStyle="green";
  ctx.arc(100, 100, 20, 0, 2 * Math.PI);
  ctx.fill();
// Un demi cercle
ctx.beginPath();
ctx.fillStyle="#FF4422";
ctx.arc(60, 100, 20, 0, -Math.PI);
ctx.fill();
  dessiner un triangle
 // tracé du triangle
ctx.beginPath();
ctx.moveTo(100, 100);
ctx.lineTo(100, 300);
ctx.lineTo(300, 300);
ctx.closePath();*/

var cx = canvas.width / 2;
var cy = canvas.height / 2;


// mise en forme de la bordure
ctx.lineWidth = 5;
ctx.strokeStyle = '#666666';
ctx.stroke();
// remplissage
ctx.fillStyle = "#FFCC00";
ctx.fill();
// un emoji
ctx.beginPath();
ctx.arc(cx, cy, 100, 0, Math.PI * 2, true);
ctx.fillStyle = "yellow";
ctx.fill();
ctx.stroke();

ctx.beginPath();
ctx.moveTo(cx + 50, cy + 25);
ctx.arc(cx, cy + 25, 50, 0, Math.PI, false); // sourire
ctx.stroke();

// oeil gauche
ctx.beginPath();
ctx.arc(cx - 25, cy - 25, 10, 0, Math.PI * 2, true);
ctx.fillStyle = "black";
ctx.fill();

// oeil droit
ctx.beginPath();
ctx.arc(cx + 25, cy - 25, 10, 0, Math.PI * 2, true);
ctx.fillStyle = "black";
ctx.fill();

/*Mon carré

 // tracé du carré
ctx.strokeStyle = 'red';
ctx.strokeRect(100,100,100,100);*/


 }

 document.addEventListener('DOMContentLoaded', draw);