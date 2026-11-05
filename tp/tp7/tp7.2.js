var myMain = function(){
    var moteur = document.getElementById("moteur");
    var type3 = document.getElementById("type3");
    var type5 = document.getElementById("type5");
    var op1 = document.getElementById("op1");
    var op2 = document.getElementById("op2");
    var op3 = document.getElementById("op3");
    var form = document.getElementById("formulaire");
    form.onsubmit = function(e){
        e.preventDefault();
        var total=16400;
        if(moteur.value=="essence 1.6"){
            total+=2000;
        }
        if(moteur.value=="DCI"){
            total+=3000;
        }
        if(type5.checked){
            total+=1000;
        }
        if(op1.checked){
            total+=2000;
        }
        if(op2.checked){
            total+=300;
        }
        if(op3.checked){
            total+=100;
        }
        document.getElementById("total").textContent = total;
    }
}

document.addEventListener("DOMContentLoaded", myMain);