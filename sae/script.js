function Tile(id){
    this.id = id;
    this.x = 0;
    this.y = 0;
    this.isRevealed = false;
}

Tile.prototype.setCoord = function(x ,y){ //renseigne les coordonnées de la tuile
    this.x = x;
    this.y = y;
}

Tile.prototype.display = function(){ //afficher la tuile en position x, y en fonction de l'état isRevealed et renvoie les coordonnées pour pouvoir les retourner plus tard
    if(this.isRevealed){
        return `<img src="images/${this.id}.png" alt="Carte ${this.id}" data-x="${this.x}" data-y="${this.y}">`;
    }
    return `<img src="images/dos-tuile.png" alt="Dos de carte" data-x="${this.x}" data-y="${this.y}">`;}

Tile.prototype.flipTile = function(){ //retourne la tuile
    return this.isRevealed = !this.isRevealed;
}

function Board(){
    this.tiles = [];
    this.firstCard = null;
    this.isLocked = false;
    this.reset();
    this.moves=0;
}

Board.prototype.reset = function() { //reset le board
    this.tiles = [];
    this.moves = 0;
    this.firstCard = null;
    this.isLocked = false;
    var randomId = Math.floor(Math.random() * 13) + 1;
        for (var i = 1; i <= 13; i++) {
        this.tiles.push(new Tile(i));
        if (i !== randomId) {
            this.tiles.push(new Tile(i));
        }
    }
    for (var i = 24 ; i >= 0; i--) {
        var j = Math.floor(Math.random() * (i + 1)); //On choisit aléatoirement un indice entre 0 et i
        var tmp = this.tiles[i]; //On échenge entre le nombre random et la position de base pour mélanger
        this.tiles[i] = this.tiles[j];
        this.tiles[j] = tmp;
    }
    for (var index = 0; index < 25 ; index++) {
        var x = index % 5;
        var y = Math.floor(index / 5);
        this.tiles[index].setCoord(x, y);
    }
};

Board.prototype.display = function() {
    var sortie = '<div class="board-grid">';
    for (var y = 0; y < 5; y++) { //lignes de la grille
        sortie += '<div class="board-ligne">';
        for (var x = 0; x < 5; x++) { //colonnes de la grille
            var currentTile = this.tiles.find(t => t.x === x && t.y === y); //On cherche la tuile de coord x y
            if (currentTile) {
                sortie += currentTile.display(); //affichage 
            }
        }
        sortie += '</div>';
    }
    sortie += '</div>';
    return sortie;
};

Board.prototype.getTile = function(x ,y){
    return this.tiles.find(tile => tile.x === Number(x) && tile.y === Number(y));
};

Board.prototype.selectTile = function(x, y) {
    if (this.isLocked) return;

    var courant = this.getTile(x, y);
    if (!courant || courant.isRevealed) return;

    courant.flipTile();

    if (this.firstCard === null) {
        this.firstCard = courant;
    }
    else {
        this.moves++;
        this.isLocked = true;
        var first = this.firstCard;
        var second = courant;

        if (first.id === second.id) {
            this.firstCard = null;
            this.isLocked = false;
            if (this.checkWin()) {
                if (typeof this.onWin === "function") {
                    this.onWin();
                } else {
                    alert("Bravo, tu as gagné en " + this.moves + " coups ! 🎉");
                }
            }
        } else {
            setTimeout(() => {
                first.isRevealed = false;
                second.isRevealed = false;
                this.firstCard = null;
                this.isLocked = false;
                var conteneur = document.getElementById("jeu");
                conteneur.innerHTML = this.display();
                if (this.checkWin()) {
                    if (typeof this.onWin === "function") {
                        this.onWin();
                    } else {
                        alert("Bravo, tu as gagné en " + this.moves + " coups ! 🎉");
                    }
                }
            }, 1000);
        }
    }
};

Board.prototype.checkWin = function() { //Vérifie la victoire
    var cpt = this.tiles.filter(tile => tile.isRevealed).length;
    return cpt === 24;
};


var jeu = function() {
    var monPlateau = new Board();
    var conteneur = document.getElementById("jeu");
    var boutonReset = document.getElementById("btn-reset");
    var boutonModeChrono = document.getElementById("btn-mode-chrono");
    var boutonModeNormal = document.getElementById("btn-mode-normal");
    var zoneScore = document.getElementById("score");
    var zoneChrono = document.getElementById("chrono");

    var DUREE_INITIALE = 120; // 2 minutes
    var timeLeft = DUREE_INITIALE;
    var timerId = null;
    var isTimeUp = false;
    var modeContreLaMontre = false;

    function formaterTemps(secondes) {
        var mins = Math.floor(secondes / 60);
        var secs = secondes % 60;
        return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
    }

    function afficherChrono() {
        if (!zoneChrono) return;
        zoneChrono.style.display = modeContreLaMontre ? "block" : "none";
        zoneChrono.textContent = "Temps restant : " + formaterTemps(timeLeft);
    }

    function rafraichirJeu() {
        conteneur.innerHTML = monPlateau.display();
        if (zoneScore) {
            zoneScore.textContent = "Nombre de coups : " + monPlateau.moves;
        }
        afficherChrono();
    }

    function arreterChrono() {
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }
    }

    function demarrerChrono() {
        arreterChrono();
        timeLeft = DUREE_INITIALE;
        isTimeUp = false;
        monPlateau.isLocked = false;
        afficherChrono();

        timerId = setInterval(function() {
            timeLeft--;
            afficherChrono();

            if (timeLeft <= 0) {
                timeLeft = 0;
                isTimeUp = true;
                arreterChrono();
                monPlateau.isLocked = true;
                alert("Temps écoulé ! Clique sur Rejouer pour retenter ta chance.");
            }
        }, 1000);
    }

    function activerModeNormal() {
        modeContreLaMontre = false;
        isTimeUp = false;
        arreterChrono();
        monPlateau.reset();
        rafraichirJeu();
    }

    function activerModeChrono() {
        modeContreLaMontre = true;
        monPlateau.reset();
        rafraichirJeu();
        demarrerChrono();
    }

    function gererVictoire() {
        arreterChrono();
        monPlateau.isLocked = true;
        rafraichirJeu();

        if (modeContreLaMontre) {
            var tempsPasse = DUREE_INITIALE - timeLeft;
            var nom = prompt("Bravo ! Victoire en " + formaterTemps(tempsPasse) + " et " + monPlateau.moves + " coups ! Entre ton nom :");
            if (nom && nom.trim() !== "") {
                nom = nom.trim();
                console.log("Score à enregistrer :", { nom: nom, temps: tempsPasse, coups: monPlateau.moves });
            }
        } else {
            alert("Bravo, tu as gagné en " + monPlateau.moves + " coups ! 🎉");
        }
    }

    monPlateau.onWin = gererVictoire;

    //démarrage en mode normal
    rafraichirJeu();

    if (boutonModeNormal) {
        boutonModeNormal.addEventListener("click", activerModeNormal);
    }

    if (boutonModeChrono) {
        boutonModeChrono.addEventListener("click", activerModeChrono);
    }

    conteneur.addEventListener("click", function(event) {
        if (modeContreLaMontre && isTimeUp) return;

        if (event.target.tagName === "IMG") {
            var x = event.target.dataset.x;
            var y = event.target.dataset.y;

            monPlateau.selectTile(x, y);
            rafraichirJeu();
        }
    });

    if (boutonReset) {
        boutonReset.addEventListener("click", function() {
            monPlateau.reset();
            rafraichirJeu();
            if (modeContreLaMontre) {
                demarrerChrono();
            }
        });
    }
};

document.addEventListener("DOMContentLoaded", jeu);