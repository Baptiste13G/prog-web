function Tile(id) {
    this.id = id;
    this.x = 0;
    this.y = 0;
    this.isRevealed = false;
}

Tile.prototype.setCoord = function(x, y) { // renseigne les coordonnées de la tuile
    this.x = x;
    this.y = y;
};

Tile.prototype.display = function() { // affiche la tuile en position x, y en fonction de l'état isRevealed
    if (this.isRevealed) {
        return '<img src="images/' + this.id + '.png" alt="Carte ' + this.id + '" data-x="' + this.x + '" data-y="' + this.y + '">';
    }
    return '<img src="images/dos-tuile.png" alt="Dos de carte" data-x="' + this.x + '" data-y="' + this.y + '">';
};

Tile.prototype.flipTile = function() { // retourne la tuile
    this.isRevealed = !this.isRevealed;
    return this.isRevealed;
};

function Board() {
    this.tiles = [];
    this.firstCard = null;
    this.isLocked = false;
    this.moves = 0;
    this.onWin = null;
    this.onPairFound = null;
    this.onTurnEnd = null;
    this.onTileRevealed = null;
    this.reset();
}

Board.prototype.reset = function() { // reset le board
    this.tiles = [];
    this.moves = 0;
    this.firstCard = null;
    this.isLocked = false;
    var randomId = Math.floor(Math.random() * 13) + 1;
    var i;
    for (i = 1; i <= 13; i++) {
        this.tiles.push(new Tile(i));
        if (i !== randomId) {
            this.tiles.push(new Tile(i));
        }
    }
    var k;
    for (k = 24; k >= 0; k--) {
        var j = Math.floor(Math.random() * (k + 1)); // On choisit aléatoirement un indice entre 0 et k
        var tmp = this.tiles[k]; // On échange entre le nombre random et la position de base pour mélanger
        this.tiles[k] = this.tiles[j];
        this.tiles[j] = tmp;
    }
    for (var index = 0; index < 25; index++) {
        var x = index % 5;
        var y = Math.floor(index / 5);
        this.tiles[index].setCoord(x, y);
    }
};

Board.prototype.display = function() {
    var sortie = '<div class="board-grid">';
    for (var y = 0; y < 5; y++) { // lignes de la grille
        sortie += '<div class="board-ligne">';
        for (var x = 0; x < 5; x++) { // colonnes de la grille
            var currentTile = this.getTile(x, y); // On cherche la tuile de coord x y
            if (currentTile) {
                sortie += currentTile.display(); // affichage
            }
        }
        sortie += '</div>';
    }
    sortie += '</div>';
    return sortie;
};

Board.prototype.getTile = function(x, y) {
    var targetX = Number(x);
    var targetY = Number(y);
    return this.tiles.find(function(tile) {
        return tile.x === targetX && tile.y === targetY;
    });
};

Board.prototype.selectTile = function(x, y) {
    var self = this;
    if (this.isLocked) return;

    var courant = this.getTile(x, y);
    if (!courant || courant.isRevealed) return;

    courant.flipTile();
    if (typeof this.onTileRevealed === "function") {
        this.onTileRevealed(courant);
    }

    if (this.firstCard === null) {
        this.firstCard = courant;
    } else {
        this.moves++;
        this.isLocked = true;
        var first = this.firstCard;
        var second = courant;

        if (first.id === second.id) {
            this.firstCard = null;
            this.isLocked = false;
            if (typeof this.onPairFound === "function") {
                this.onPairFound();
            }
            if (this.checkWin()) {
                if (typeof this.onWin === "function") {
                    this.onWin();
                } else {
                    alert("Bravo, tu as gagné en " + this.moves + " coups ! 🎉");
                }
            }
        } else {
            setTimeout(function() {
                first.isRevealed = false;
                second.isRevealed = false;
                self.firstCard = null;
                self.isLocked = false;
                if (typeof self.onTurnEnd === "function") {
                    self.onTurnEnd();
                }
                var conteneur = document.getElementById("jeu");
                if (conteneur) {
                    conteneur.innerHTML = self.display();
                }
                if (self.checkWin()) {
                    if (typeof self.onWin === "function") {
                        self.onWin();
                    } else {
                        alert("Bravo, tu as gagné en " + self.moves + " coups ! 🎉");
                    }
                }
            }, 1000);
        }
    }
};

Board.prototype.checkWin = function() { // Vérifie la victoire
    var cpt = this.tiles.filter(function(tile) {
        return tile.isRevealed;
    }).length;
    return cpt === 24;
};

var NOM_COOKIE_HOF = "memory_hall_of_fame";
var MAX_ENTREES_HOF = 5;

function sauvegarderCookieJSON(nom, valeurObj, joursExpiration) { // enregistre un objet/tableau en JSON dans un cookie
    var date = new Date();
    date.setTime(date.getTime() + (joursExpiration * 24 * 60 * 60 * 1000));
    var jsonStr = encodeURIComponent(JSON.stringify(valeurObj));
    document.cookie = nom + "=" + jsonStr + "; expires=" + date.toUTCString() + "; path=/";
}

function lireCookieJSON(nom) { // lit et parse le JSON stocké dans le cookie
    var prefixe = nom + "=";
    var parties = document.cookie.split(";");
    for (var i = 0; i < parties.length; i++) {
        var c = parties[i].trim();
        if (c.indexOf(prefixe) === 0) {
            var brute = decodeURIComponent(c.substring(prefixe.length));
            try {
                var parsed = JSON.parse(brute);
                if (Array.isArray(parsed)) {
                    return parsed;
                }
            } catch (e) {
                return [];
            }
        }
    }
    return [];
}

function afficherHallOfFame(scores) { // affiche les 2 classements : temps et coups
    var listeTemps = document.querySelector("#top-temps ol");
    var listeCoups = document.querySelector("#top-coups ol");
    if (!listeTemps || !listeCoups) return;

    var parTemps = scores.slice().sort(function(a, b) {
        return a.temps - b.temps || a.coups - b.coups;
    }).slice(0, MAX_ENTREES_HOF);

    var parCoups = scores.slice().sort(function(a, b) {
        return a.coups - b.coups || a.temps - b.temps;
    }).slice(0, MAX_ENTREES_HOF);

    listeTemps.innerHTML = parTemps.length ?
        parTemps.map(function(s) {
            return "<li><strong>" + s.nom + "</strong> — " + s.temps + "s (" + s.coups + " coups)</li>";
        }).join("") :
        "<li>Aucun score enregistré</li>";

    listeCoups.innerHTML = parCoups.length ?
        parCoups.map(function(s) {
            return "<li><strong>" + s.nom + "</strong> — " + s.coups + " coups (" + s.temps + "s)</li>";
        }).join("") :
        "<li>Aucun score enregistré</li>";
}

var jeu = function() {
    var monPlateau = new Board();
    var conteneur = document.getElementById("jeu");
    var boutonReset = document.getElementById("btn-reset");
    var boutonModeChrono = document.getElementById("btn-mode-chrono");
    var boutonModeNormal = document.getElementById("btn-mode-normal");
    var boutonMode2J = document.getElementById("btn-mode-2j");
    var boutonModeIA = document.getElementById("btn-mode-ia");
    var zoneScore = document.getElementById("score");
    var zoneChrono = document.getElementById("chrono");
    var zoneTour = document.getElementById("tour-info");

    var DUREE_INITIALE = 120; // 2 minutes
    var timeLeft = DUREE_INITIALE;
    var timerId = null;
    var isTimeUp = false;
    var modeJeu = "normal"; // "normal", "chrono", "2j", "ia"

    // Variables mode 2 joueurs
    var joueurActif = 1; // 1 ou 2
    var pairesJ1 = 0;
    var pairesJ2 = 0;

    // Variables mode contre l'ordinateur
    var tourIA = false;
    var memoireIA = {}; // clé "x,y" -> id de la tuile vue

    var scoresHOF = lireCookieJSON(NOM_COOKIE_HOF);
    afficherHallOfFame(scoresHOF);

    function formaterTemps(secondes) {
        var mins = Math.floor(secondes / 60);
        var secs = secondes % 60;
        return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
    }

    function afficherChrono() {
        if (!zoneChrono) return;
        zoneChrono.style.display = (modeJeu === "chrono") ? "block" : "none";
        zoneChrono.textContent = "Temps restant : " + formaterTemps(timeLeft);
    }

    function afficherInfosTour() {
        if (!zoneTour) return;
        zoneTour.classList.remove("tour-joueur", "tour-ia", "tour-j1", "tour-j2");

        if (modeJeu === "2j") {
            zoneTour.style.display = "block";
            zoneTour.classList.add(joueurActif === 1 ? "tour-j1" : "tour-j2");
            zoneTour.textContent = "Tour : Joueur " + joueurActif + " | Joueur 1 : " + pairesJ1 + " paires - Joueur 2 : " + pairesJ2 + " paires";
        } else if (modeJeu === "ia") {
            zoneTour.style.display = "block";
            if (tourIA) {
                zoneTour.classList.add("tour-ia");
                zoneTour.textContent = "Tour : Ordinateur...";
            } else {
                zoneTour.classList.add("tour-joueur");
                zoneTour.textContent = "Tour : Toi (Joueur)";
            }
        } else {
            zoneTour.style.display = "none";
        }
    }

    function rafraichirJeu() {
        if (conteneur) {
            conteneur.innerHTML = monPlateau.display();
        }
        if (zoneScore) {
            zoneScore.textContent = "Nombre de coups : " + monPlateau.moves;
        }
        afficherChrono();
        afficherInfosTour();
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

    function reinitialiserEtatsModes() {
        isTimeUp = false;
        arreterChrono();
        joueurActif = 1;
        pairesJ1 = 0;
        pairesJ2 = 0;
        tourIA = false;
        memoireIA = {};
        monPlateau.reset();
    }

    function activerModeNormal() {
        modeJeu = "normal";
        reinitialiserEtatsModes();
        rafraichirJeu();
    }

    function activerModeChrono() {
        modeJeu = "chrono";
        reinitialiserEtatsModes();
        rafraichirJeu();
        demarrerChrono();
    }

    function activerMode2J() {
        modeJeu = "2j";
        reinitialiserEtatsModes();
        rafraichirJeu();
    }

    function activerModeIA() {
        modeJeu = "ia";
        reinitialiserEtatsModes();
        rafraichirJeu();
    }

    function enregistrerDansMemoireIA(tile) {
        if (!tile) return;
        var cle = tile.x + "," + tile.y;
        memoireIA[cle] = tile.id;
    }

    function retirerDeMemoireIA(tile) {
        if (!tile) return;
        delete memoireIA[tile.x + "," + tile.y];
    }

    function choisirCoupIA() {
        var nonRevelees = monPlateau.tiles.filter(function(t) {
            return !t.isRevealed;
        });
        if (nonRevelees.length === 0) return null;

        var cle;
        if (monPlateau.firstCard !== null) {
            var cibleId = monPlateau.firstCard.id;
            for (cle in memoireIA) {
                if (Object.prototype.hasOwnProperty.call(memoireIA, cle) && memoireIA[cle] === cibleId) {
                    var coords = cle.split(",");
                    var tuileConnue = monPlateau.getTile(Number(coords[0]), Number(coords[1]));
                    if (tuileConnue && !tuileConnue.isRevealed && tuileConnue !== monPlateau.firstCard) {
                        return tuileConnue;
                    }
                }
            }
        } else {
            var parId = {};
            for (cle in memoireIA) {
                if (Object.prototype.hasOwnProperty.call(memoireIA, cle)) {
                    var parts = cle.split(",");
                    var t = monPlateau.getTile(Number(parts[0]), Number(parts[1]));
                    if (t && !t.isRevealed) {
                        var idCarte = memoireIA[cle];
                        if (!parId[idCarte]) {
                            parId[idCarte] = [];
                        }
                        parId[idCarte].push(t);
                        if (parId[idCarte].length >= 2) {
                            return parId[idCarte][0];
                        }
                    }
                }
            }
        }

        var candidates = nonRevelees.filter(function(t) {
            return t !== monPlateau.firstCard;
        });
        var pool = candidates.length > 0 ? candidates : nonRevelees;
        var idx = Math.floor(Math.random() * pool.length);
        return pool[idx];
    }

    function jouerTourIA() {
        if (modeJeu !== "ia" || !tourIA || monPlateau.checkWin()) return;

        monPlateau.isLocked = true;
        afficherInfosTour();

        setTimeout(function() {
            if (modeJeu !== "ia" || !tourIA || monPlateau.checkWin()) return;
            monPlateau.isLocked = false;
            var premiereTuile = choisirCoupIA();
            if (!premiereTuile) return;
            monPlateau.selectTile(premiereTuile.x, premiereTuile.y);
            rafraichirJeu();
            if (monPlateau.checkWin()) {
                return;
            }
            setTimeout(function() {
                if (modeJeu !== "ia" || !tourIA || monPlateau.checkWin()) return;
                monPlateau.isLocked = false;
                var deuxiemeTuile = choisirCoupIA();
                if (!deuxiemeTuile) return;
                monPlateau.selectTile(deuxiemeTuile.x, deuxiemeTuile.y);
                rafraichirJeu();
                if (modeJeu === "ia" && tourIA && !monPlateau.checkWin() && !monPlateau.isLocked) {
                    jouerTourIA();
                }
            }, 600);
        }, 600);
    }

    monPlateau.onTileRevealed = function(tile) {
        if (modeJeu === "ia") {
            enregistrerDansMemoireIA(tile);
        }
    };

    monPlateau.onPairFound = function() {
        if (modeJeu === "2j") {
            if (joueurActif === 1) {
                pairesJ1++;
            } else {
                pairesJ2++;
            }
            afficherInfosTour();
        } else if (modeJeu === "ia") {
            var revelees = monPlateau.tiles.filter(function(t) {
                return t.isRevealed;
            });
            if (revelees.length >= 2) {
                retirerDeMemoireIA(revelees[revelees.length - 1]);
                retirerDeMemoireIA(revelees[revelees.length - 2]);
            }
            if (tourIA && !monPlateau.checkWin()) {
                jouerTourIA();
            }
        }
    };

    monPlateau.onTurnEnd = function() {
        if (modeJeu === "2j") {
            joueurActif = (joueurActif === 1) ? 2 : 1;
            afficherInfosTour();
        } else if (modeJeu === "ia") {
            tourIA = !tourIA;
            afficherInfosTour();
            if (tourIA && !monPlateau.checkWin()) {
                jouerTourIA();
            }
        }
    };

    function gererVictoire() {
        arreterChrono();
        tourIA = false;
        monPlateau.isLocked = true;
        rafraichirJeu();

        if (modeJeu === "chrono") {
            var tempsPasse = DUREE_INITIALE - timeLeft;
            var nom = prompt("Bravo ! Victoire en " + formaterTemps(tempsPasse) + " et " + monPlateau.moves + " coups ! Entre ton nom :");
            if (nom && nom.trim() !== "") {
                scoresHOF.push({
                    nom: nom.trim(),
                    temps: tempsPasse,
                    coups: monPlateau.moves
                });
                sauvegarderCookieJSON(NOM_COOKIE_HOF, scoresHOF, 30);
                afficherHallOfFame(scoresHOF);
            }
        } else if (modeJeu === "2j") {
            var message2J = "Joueur 1 : " + pairesJ1 + " paires | Joueur 2 : " + pairesJ2 + " paires. ";
            if (pairesJ1 > pairesJ2) {
                message2J += "Victoire du Joueur 1 ! 🎉";
            } else if (pairesJ2 > pairesJ1) {
                message2J += "Victoire du Joueur 2 ! 🎉";
            } else {
                message2J += "Égalité !";
            }
            alert(message2J);
        } else {
            alert("Bravo, tu as gagné en " + monPlateau.moves + " coups ! 🎉");
        }
    }

    monPlateau.onWin = gererVictoire;

    // démarrage en mode normal
    rafraichirJeu();

    if (boutonModeNormal) {
        boutonModeNormal.addEventListener("click", activerModeNormal);
    }

    if (boutonModeChrono) {
        boutonModeChrono.addEventListener("click", activerModeChrono);
    }

    if (boutonMode2J) {
        boutonMode2J.addEventListener("click", activerMode2J);
    }

    if (boutonModeIA) {
        boutonModeIA.addEventListener("click", activerModeIA);
    }

    if (conteneur) {
        conteneur.addEventListener("click", function(event) {
            if (modeJeu === "chrono" && isTimeUp) {
                return;
            }
            if (modeJeu === "ia" && tourIA) {
                return;
            }
            if (event.target.tagName === "IMG") {
                var x = event.target.dataset.x;
                var y = event.target.dataset.y;
                monPlateau.selectTile(x, y);
                rafraichirJeu();
            }
        });
    }

    if (boutonReset) {
        boutonReset.addEventListener("click", function() {
            reinitialiserEtatsModes();
            rafraichirJeu();
            if (modeJeu === "chrono") {
                demarrerChrono();
            }
        });
    }
};

document.addEventListener("DOMContentLoaded", jeu);