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
    this.tiles = []
    this.reset()
}

Board.prototype.reset = function() {
    this.tiles = [];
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


var jeu = function(){
    var monPlateau = new Board();
    var conteneur = document.getElementById("jeu");
    conteneur.innerHTML = monPlateau.display();

    conteneur.addEventListener("click", function(event) {
        if (event.target.tagName === "IMG") {
            var x = event.target.dataset.x;
            var y = event.target.dataset.y;
            var tuile = monPlateau.getTile(x, y);
            if(tuile){
                tuile.flipTile()
                conteneur.innerHTML = monPlateau.display();
            }
        }
    });
}

document.addEventListener("DOMContentLoaded", jeu);