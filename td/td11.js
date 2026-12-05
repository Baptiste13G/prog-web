/*function main(){
    var c = document.getElementById("container");
    var l = document.getElementById("log");
    for(var i = 0; i<10; i++){
        var b = document.createElement('button');
        b.textContent = "Bouton"+i;
        b.addEventListener('click', function(v){
            return function(){
                l.textContent = v;
            }
        }(i))
    };
    c.appendChild(b);
}*/

function main(){
    var c = document.getElementById("container");
    var l = document.getElementById("log");
    for(var i = 0; i<10; i++){
        var b = document.createElement('button');
        b.textContent = "Bouton"+i;
        b.addEventListener('click', function(v){
            return function(){
                l.textContent = v;
            }
        }(i))
        c.appendChild(b);
        setTimeout(function(elm){
        return function(){
            elm.parentNode.removeChild(elm);
        };
    }(b), Math.random()*5000 + 5000);
    };
}

document.addEventListener('DOMContentLoaded', main);