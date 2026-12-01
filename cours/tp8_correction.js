function Joujou(nom, poids, prix, volume, estEmballe, destinataire){
        this.nom = nom;
        this.poids = poids;
        this.prix = prix;
        this.volume = volume;
        this.estEmballe = estEmballe;
        this.destinataire = destinataire;
    }

Joujou.prototype.toString = function(){
        return "Le jouet est un " + this.nom +", il pèse " + this.poids + ", il a coûté " + this.prix + 
        ", il fait un volume de " + this.volume + ", il est à destination de " + this.destinataire + 
        (this.estEmballe ? " et il est emballé.\n" : " et il n'est pas emballé.\n");
}

Joujou.prototype.emballe = function(){
        this.estEmballe=true;
}



function Hotte(poidsMax, volMax){
    this.joujoux = [];
    this.poidsMax = poidsMax;
    this.volMax = volMax;
}

Hotte.prototype.toString = function(){
    if(this.joujoux.length === 0){
        return "La hotte peut contenir un poid jusqu'à " + this.poidsMax + 
        ", et un volume max de " + this.volMax +". \n";
    }
    return "La liste des jouets dans la hotte sont : " + this.joujoux.map(j => j.nom).join(', ') + 
    ". La hotte peut contenir un poid jusqu'à " + this.poidsMax + ", et un volume max de " + this.volMax +". \n"
    + "Actuellement elle contient un poid de " + this.poidsContenu() +", et un volume de " + 
    this.volumeContenu() +".\n";
}

Object.defineProperty(Hotte.prototype, "poidsContenu", {
    get : function(){
        return this.joujoux.reduce((somme, joujou) => somme + joujou.poids, 0);
    }
});

Object.defineProperty(Hotte.prototype, "volumeContenu", {
    get : function(){
        return this.joujoux.reduce((somme, joujou) => somme + joujou.volume, 0);
    }
});

Hotte.prototype.sontEmballes = function(){
    return this.joujoux.every(j => j.estEmballe);
}

Hotte.prototype.emballeTout = function(){
    this.joujoux.forEach(j => j.estEmballe = true);
}

Hotte.prototype.ajouteJoujou = function(joujou){
    if ((this.poidsContenu() + joujou.poids) <= this.poidsMax && 
        (this.volumeContenu() + joujou.volume) <= this.volMax) {
        this.joujoux.push(joujou);
        return true;
    }
    return false;
}

Hotte.prototype.chercheJoujoux = function(dest){
    var res = this.joujoux.filter(j => j.destinataire === dest);
    return res;
}

Hotte.prototype.retireJoujoux = function(dest){
    this.joujoux = this.joujoux.filter(j => j.destinataire !== dest);
}

var myMain = function(){
    var hotte1 = new Hotte(50, 500);
    var form = document.getElementById("formulaire");
    var hothtml = document.getElementById("hotte");
    hothtml.textContent = hotte1.toString();
    
    form.onsubmit = function(e){
        e.preventDefault();

        var nm = document.getElementById("nom").value;
        var pds = parseFloat(document.getElementById("poids").value);
        var prx = parseFloat(document.getElementById("prix").value);
        var vol = parseFloat(document.getElementById("volume").value);
        var dst = document.getElementById("dest").value;
        var emb = document.getElementById("emballage");

        var cado = new Joujou(
            nm,
            pds,
            prx,
            vol,
            emb.checked,
            dst
        );
        
        hotte1.ajouteJoujou(cado);
        hothtml.textContent = hotte1.toString();
    }
}


document.addEventListener("DOMContentLoaded", myMain);