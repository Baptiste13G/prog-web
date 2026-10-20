DOM :

<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="UTF-8">
        <title>
            Document Object Model
        </title>
    </head>
    <body>
        <h1>
            Document Object Model
        </h1>
        <details>
            <summary>Résumé (clique pour voir la suite)</summary>
            <p>
                Le Document Object Model (ou DOM1,2) est un standard du W3C qui décrit une interface indépendante de tout langage de programmation et de toute plate-forme, permettant à des programmes informatiques et à des scripts d'accéder ou de mettre à jour le contenu, la structure ou le style de documents HTML3 et XML4. Le document peut ensuite être traité et les résultats de ces traitements peuvent être réincorporés dans le document tel qu'il sera présenté.
            </p>
        </details>
        <h2>
            Sommaire
        </h2>
        <h3>
            1  <a href="#para1">Évolution du DOM au sein des navigateurs web</a><br>
                1.1 DOM 1 <br>
                1.2 DOM 2 <br>
                1.3 DOM 3 et 4 <br>     
            2 <a href="#para2">Aspects techniques</a> <br>
            3 <a href="#para3">Événements</a> <br>
            4 <a href="#para4">Notes et Références</a> <br>
            5 <a href="#para5">Liens externes</a> <br>
        </h3>
        <h4>
            Évolution du DOM au sein des navigateurs web <br>
        </h4>
        <p id="para1"></p>
        <p>
            Avant sa standardisation par le W3C, chaque navigateur web disposait de son propre Document Object Model. Si le langage de base destiné à manipuler les documents web a vite été standardisé autour de JavaScript, il n'en a pas été de même pour la série précise de fonctions à utiliser et la manière de parcourir le document. Par exemple, lorsque Netscape Navigator préconisait de parcourir un tableau indexé nommé document.layers[], Internet Explorer l'appelait plutôt document.all[], et ainsi de suite. En pratique, cela obligeait à écrire (au moins) deux versions de chaque morceau de script si l'on voulait rendre son site accessible au plus grand nombre.
        </p>
        <p> 
            La standardisation de ces techniques s'est faite en plusieurs étapes, lesquelles étendent chaque fois les possibilités précédentes sans jamais les remettre en cause.
        </p>
        <h5>
            DOM 1
        </h5>
        <p>
            La première est le DOM Level 1 publié en 1998 (le niveau 0 étant considéré comme l'implémentation de base figurant dans Netscape Navigator 2.0), où le W3C a défini une manière précise de représenter un document (en particulier un document XML) sous la forme d'un arbre. Chaque élément généré à partir du balisage comme, dans le cas de HTML, un paragraphe, un titre ou un bouton de formulaire, y forme un nœud. Est également définie une série de fonctions permettant de se déplacer dans cet arbre, d'y ajouter, modifier ou supprimer des éléments. En plus des fonctions génériques applicables à tout document structuré, des fonctions particulières ont été définies pour les documents HTML, permettant par exemple la gestion des formulaires. Le DOM Level 1 a été disponible dans sa plus grande partie dès les premières versions d'Internet Explorer 5 et de Netscape 6.
        </p>
        <h5>
            DOM 2
        </h5>
        <p>
            La seconde étape est le DOM Level 2 (publié en 2000), à présent constitué de six parties (en plus de Core et HTML, on trouvera Events, Style, View et Traversal and Range). Dans les évolutions de la brique de base (Core), on notera la possibilité d'identifier plus rapidement un nœud ou un groupe de nœuds au sein du document. Ainsi, pour obtenir un élément particulier on ne le recherchera plus dans un tableau comme dans les DOM propriétaires précédents, mais on appellera la fonction getElementById().
        </p>
        <h5>
            DOM 3 et 4
        </h5>
        <p>
            Le troisième niveau, publié au printemps 20045, a ajouté le support de XPath, la gestion d'événements clavier, et une interface de sérialisation de documents XML. Le quatrième niveau est en cours de développement, le Last Call Working Draft ayant été diffusé en février 20146.
        </p>
        <h4>
            Aspects techniques
        </h4>
        <p id="para2"></p>
        <p>
            DOM permet de construire une arborescence de la structure d'un document et de ses éléments. Il est donc préférable de parcourir et de mémoriser l'intégralité du document avant de pouvoir effectuer les traitements voulus. Pour cette raison, les programmes utilisant DOM ont souvent une empreinte mémoire volumineuse en cours de traitement. À l'inverse, à partir d'un arbre DOM donné, il est possible de générer des documents dans le langage de balisage voulu, qui pourront à leur tour être manipulés par l'interface DOM.
        </p>
        <p>
            DOM est utilisé pour pouvoir modifier facilement des documents XML ou accéder au contenu des pages web. Dans les cas ne nécessitant pas de manipuler les documents XML, mais juste de les lire, la méthode SAX peut également être choisie car elle traite les éléments de façon successive sans charger le document en mémoire. Elle s'impose quand la taille du document excède la capacité de la mémoire.
        </p>
        <footer>
            <p>Source du texte :<a href="https://fr.wikipedia.org/wiki/Document_Object_Model">https://fr.wikipedia.org/wiki/Document_Object_Model</a></p>
        </footer>
        <script>
            window.alert(document.title);
        </script>
    </body>
    
</html>

page2 :

<!DOCTYPE html>
<html>
    <body>
        <a href="javascript:window.history.back()">Question n°2</a>
        <br>
        <a href="javascript:history.go(-1);">Question n°4.2</a>
    </body>
</html>

page tp5.2 :

<!DOCTYPE html>
<html>
    <body>
        <script>
            var i=5;
            document.writeln("<pre>",5);
            document.writeln("Bonjour, Monde !");
            document.writeln("i = ", i);
            document.writeln("pi = ", Math.PI);
            document.writeln("entier random entre 1 et 100 = ", Math.floor(Math.random() * (101-1 - 0 + 1)) + 0);
            const reponse = window.prompt("Entre un chiffre :");
            const nombre = Number(reponse);
            const test = 35
            if(nombre>test){
                window.alert("Il fait chaud il fait " + nombre + " degrès !");
            }
            else{
                window.alert("C'est encore respirable comme température, car il fait " + nombre + " degrès.");
            }
            
            const paletteWindow = window.open(
            "panels.html",
            "Panels",
            "left=0, top=0, width=200",
            );
            const screenAvailWidth = window.screen.availWidth;

            // Crude way to check that the screen is at least 1024x768
            if (window.screen.width >= 1024 && window.screen.height >= 768) {
            // Resolution is 1024x768 or above
            }
            document.writeln("Ton écran fait "+paletteWindow+" de haut, "+screenAvailWidth+" de horizontale.");

        </script>
    </body>
</html>

tp 5.3:

<!DOCTYPE html>
<html>
    <body>
        <a href="page2.html">Aller à la page 2</a>
        <br>
        <a href="javascript:window.history.forward()">Question n°3</a>
        <br>
        <a href="javascript:history.go(1);">Question n°4.1</a>
    </body>
</html>

tp 5: 

<!DOCTYPE html>
<html>
    <body>
        <script>
            function getBrowserName(userAgent) {
            // The order matters here, and this may report false positives for unlisted browsers.

            if (userAgent.includes("Firefox")) {
                // "Mozilla/5.0 (X11; Linux i686; rv:104.0) Gecko/20100101 Firefox/104.0"
                return "Mozilla Firefox";
            } else if (userAgent.includes("SamsungBrowser")) {
                // "Mozilla/5.0 (Linux; Android 9; SAMSUNG SM-G955F Build/PPR1.180610.011) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/9.4 Chrome/67.0.3396.87 Mobile Safari/537.36"
                return "Samsung Internet";
            } else if (userAgent.includes("Opera") || userAgent.includes("OPR")) {
                // "Mozilla/5.0 (Macintosh; Intel Mac OS X 12_5_1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/104.0.0.0 Safari/537.36 OPR/90.0.4480.54"
                return "Opera";
            } else if (userAgent.includes("Edge")) {
                // "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36 Edge/16.16299"
                return "Microsoft Edge (Legacy)";
            } else if (userAgent.includes("Edg")) {
                // "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/104.0.0.0 Safari/537.36 Edg/104.0.1293.70"
                return "Microsoft Edge (Chromium)";
            } else if (userAgent.includes("Chrome")) {
                // "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/104.0.0.0 Safari/537.36"
                return "Google Chrome or Chromium";
            } else if (userAgent.includes("Safari")) {
                // "Mozilla/5.0 (iPhone; CPU iPhone OS 15_6_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.6 Mobile/15E148 Safari/604.1"
                return "Apple Safari";
            }
            return "unknown";
            }

            const browserName = getBrowserName(navigator.userAgent);
            console.log(`You are using: ${browserName}`);

            function infoPopUp() {
                const browserName = getBrowserName(navigator.userAgent);
                return `You are using: ${browserName}\n` +
                    `Platform: ${navigator.userAgentData.platform}\n` +
                    `Brands: ${navigator.userAgentData.brands.map(b => b.brand).join(", ")}\n` +
                    `User agent: ${navigator.userAgent}`;
            }

            window.alert(infoPopUp());
        </script>
    </body>
</html>

tp 5: 

//Exercice 1
//1.1 Google Chrome or Chromium version 154
//1.2 Windows
//1.3 Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36
//1.4 
<script>
    function infoPopUp() {
        var browserName = getBrowserName(navigator.userAgent);
        return `You are using: ${browserName}\n` +
               `Platform: ${navigator.userAgentData.platform}\n` +
               `Brands: ${navigator.userAgentData.brands.map(b => b.brand).join(", ")}\n` +
               `User agent: ${navigator.userAgent}`;
    }

    window.alert(infoPopUp());
</script>

//Exercice 2

/*Dans un script inséré dans le corps d'une nouvelle page html, tester les instructions document.write et document.writeln en affichant au minimum un nombre, une
phrase, le contenu d'une variable, la valeur de pi, et un entier choisi aléatoirement entre 0 et 100.
Moduler l'affichage en fonction d'un test. Par exemple, demander à l'utilisateur de saisir une température (prompt), puis comparer cette variable à une valeur seuil et afficher deux messages différents en fonction du test.

ajouter dans la page les principales caractéristiques de votre écran*/


/*Question 4 console.log(window.document.body);
question 5 for (var el of document.body.children) {
  console.log(el.tagName);
}

function parcourirTout(noeud, niveau = 0) {
  console.log('  '.repeat(niveau) + noeud.nodeName);
  for (var enfant of noeud.childNodes) {
    parcourirTout(enfant, niveau + 1);
  }
}

parcourirTout(document.documentElement);

Question 7 

document.querySelector('h1').textContent = 'Document Object Model (DOM)';

Question 8

function nodeMajuscule(node) {
  for (var child of node.childNodes) {
    if (child.nodeType === Node.TEXT_NODE) {
      child.textContent = child.textContent.toUpperCase();
    }
  }
}

Question 9 

const h1 = document.querySelector('h1');
nodeMajuscule(h1);

Question 10

function majusculeTitres(node) {
  if (isTitle(node)) nodeMajuscule(node);
  for (var child of node.childNodes) {
    majusculeTitres(child);
  }
}
majusculeTitres(document.body);

Question 11 

function isTitle(node) {
  return node.nodeName === 'H1' || node.nodeName === 'H2';
}

Question 12

function anyRec(f, node) {
  if (f(node)) return true;
  for (var child of node.childNodes) {
    if (anyRec(f, child)) return true;
  }
  return false;
}

// ex:
anyRec(isTitle, document.body); // true si au moins un h1/h2

Question 13

function firstOfRec(f, node) {
  if (f(node)) return node;
  for (var child of node.childNodes) {
    const res = firstOfRec(f, child);
    if (res) return res;
  }
  return null;
}

// ex:
firstOfRec(isTitle, document.body); // premier h1 ou h2
*/
