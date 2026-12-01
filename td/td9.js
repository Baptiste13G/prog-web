function Personnage(nom, sante, force){
    this.nom = nom;
    this.sante = sante;
    this.force = force;
}

Personnage.prototype.attaquer = function(cible){
    if(this.sante > 0 && cible.sante >0){
        if(cible.sante - this.force >0){
            cible.sante = cible.sante - this.force;
            console.log(cible.nom + "a reçu " + this.force +" dégats. Sa santé est dorénavant de " +cible.sante +". \n");
        }
        else{
            cible.sante = 0;
            console.log(cible.nom + " est mort suite à l'attque de " + this.nom +". \n");
        }
    }
    if(this.sante < 0){
        console.log("Vous êtes mort, vous ne pouvez pas attaquer...\n");
    }
    if(cible.sante < 0){
        console.log("La cible est déjà morte, ça ne sert à rien de l'attaquer +.\n");
    }
}

function Joueur(nom, sante, force){
    Personnage.call(this,nom,sante,force)
    this.exp = 0;
}
Joueur.prototype = Object.create(Personnage.prototype);
Joueur.prototype.constructor = Joueur;

Joueur.prototype.decrire = function(){
    return "Le nom du joueur est " + this.perso.nom + ". Il a actuellement " + this.perso.sante + "santé. Et il posséde" + this.perso.exp +" xp.\n" ;
}

Joueur.prototype.combattre = function(cible){
    this.attaquer(cible);
    if(cible.sante<0){
        this.exp += cible.valeur;
    }
}

function Monstre(nom, sante, force, race, valeur){
    Personnage.call(this,nom,sante,force)
    this.race = race;
    this.valeur = valeur;
}
Monstre.prototype = Object.create(Personnage.prototype);
Monstre.prototype.constructor = Monstre;

Monstre.prototype.decrire = function(){
    return "Le nom du monstre est " + this.perso.nom + ". Il a actuellement " + this.perso.sante + " santé. Et il posséde" + this.perso.exp +" xp. Sa race est " + this.perso.race +". Enfin sa valeur est de " + this.perso.valeur + ".\n";
}

function randomInt2(min, max){
    return Math.floor(Math.random() * (max-1 - min + 1)) + min;
}

function haz(){

    var joueur1 = new Joueur("personnage 1", 100, 10);
    var joueur2 = new Joueur("personnage 2", 100, 10);
    var monstree = new Monstre("Monstre 1", 150, 15, "gobelin", 15);

    while((joueur1.sante>0 || joueur2.sante>0) && monstree.sante>0){
        
    }

    console.log("Fin du combat");
    console.log(joueur1.decrire());
    console.log(joueur2.decrire());
    console.log(monstree.decrire());

}

haz();