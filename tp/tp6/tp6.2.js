function maFonction(){
    return false;
}

var myMain = function(){
    document.getElementById('css').disabled = true;
    document.getElementById('css2').disabled = false;
    document.getElementById('css3').disabled = true;
    document.getElementById('css4').disabled = true;

    var form=document.getElementById('formulaire');
    form.onsubmit = function (e){
        e.preventDefault();
        var c = document.getElementById('couleur').value;
        document.getElementById('css').disabled = (c !== 'bleu');
        document.getElementById('css2').disabled = (c !== 'rouge');
        document.getElementById('css3').disabled = (c !== 'vert');
        document.getElementById('css4').disabled = (c !== 'blanc');
    };

};

document.addEventListener('DOMContentLoaded',myMain);