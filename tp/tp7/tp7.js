var valide_a = function(adresse){
    var tab = [];
    var tab2 = [];
    var tab3 = [];

    for(var i=0; i<adresse.length; i++){

        if(tab.length == 0 && adresse.charAt(i) != "@"){
            tab2.push(adresse.charAt(i));
        }

        if(adresse.charAt(i) == "@"){
            if(tab.includes("@")){
                return false;
            }
            tab.push("@");
            continue;
        }

        if(tab.includes("@") && !tab.includes(".")){
            if(adresse.charAt(i) == "."){
                tab.push(".");
            }
            else {
                tab3.push(adresse.charAt(i));
            }
        }
    }

    if(!tab.includes("@") || !tab.includes(".")){
        return false;
    }

    if(adresse.indexOf(".") < adresse.indexOf("@")){
        return false;
    }

    if(tab2.length < 1 || tab3.length < 2){
        return false;
    }

    return true;
}

var valide_p = function(adresse){
    var tab = adresse.split(".");
    if(tab[0].length<2 || tab[1].length <2){
        return false;
    }
    if(adresse.indexOf(".") != adresse.lastIndexOf(".")){
        return false;
    }
    return true;
}

var myMain = function(){

    document.getElementById("css").disabled=false;
    document.getElementById("css2").disabled=true;
    document.getElementById("css3").disabled=true;

    var pseudo = document.getElementById("pseudo");
    var email = document.getElementById("email");
    var form = document.getElementById("formulaire")

    form.onsubmit = function(e){
        e.preventDefault();
        if(pseudo.value.length < 8 || pseudo.value.length >25){
            window.alert("pseudo non conforme");
            document.getElementById("css2").disabled=false;
            return;
        }
        if(email.value.length >25 || !valide_a(email.value) || !valide_p(email.value)){
            window.alert("email non conforme");
            document.getElementById("css3").disabled=false;
            document.getElementById("css2").disabled=true;
            return;
        }
        window.alert("compte enregistré")
        document.getElementById("css2").disabled=true;
        document.getElementById("css3").disabled=true;
    }
}

document.addEventListener('DOMContentLoaded',myMain);