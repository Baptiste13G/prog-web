/*function paramListener(i){
    return function() {
        if(boActivate){
            result.textContent = i.getAttribute("number")
        }
    }
}

function ajouteEcouteur(){
    var paragraph=document.getElementsByTagName("p");
    for(var i=0;i<paragraph.length;i++){
        var myp = paragraph[i];
        myp.addEventListener('mouseover',function(event){
            if(boActivate){
                //result.textContent = i; ça ne marche pas la boucle est finie au moment de l'evt
                result.textContent = this.getAttribute("number")
            }
        }, false);
        myp.addEventListener("mouseout", function(){
            if(boActivate){
                result.textContent=""
            }
        }, false);
    }
}

ajouteEcouteur();

myb.addEventListener('click', function(){
    if(boActivate){
        boActivate=false;
        myb.textContent="activer";
        } else {
            }})

//utilisation de removeEventListener
document.getElementById('bouton').addEventListener(
    'click',
    function clique(){
        alert("Vous avez cliquez sur moi");
        //on utilise exactement les mêmes arguments !
        this.removeEventListener('click', clique, true);
        //this.disabled=true;
        },true
    );

f=function(i){
    return f(){
        console.log(i);
    }
}*/

myMain = function(){
    //var form = document.getElementById("form");
    //var result = document.getElementById("resultat")
    
    
    var form2=document.getElementById('form2');
    document.getElementById("css").disabled=false;
    document.getElementById("css2").disabled=true;
    document.getElementById("css3").disabled=true;
    document.getElementById("css4").disabled=true;

    document.forms[1].addEventListener('submit',function(event){
        var result = document.getElementById("10");
        var prix = parseInt(document.getElementById('prix').value)*0.9;
        result.textContent = prix.toFixed(2) + '$';
        result.style.color = (prix<100)?"red":"blue";

        var result2 = document.getElementById("20");
        var prix2 = parseInt(document.getElementById('prix').value)*0.8;
        result2.textContent = prix2.toFixed(2) + '$';
        result2.style.color = (prix2<100)?"red":"blue";

        var result3 = document.getElementById("50");
        var prix3 = parseInt(document.getElementById('prix').value)*0.5;
        result3.textContent = prix3.toFixed(2) + '$';
        result3.style.color = (prix3<100)?"red":"blue";
        event.preventDefault();
    });
}

window.addEventListener('DOMContentLoaded',myMain);