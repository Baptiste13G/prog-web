function arithm(r, init = 0){
    return function(n){
        return init + n *r;
    }
}

function geo(r, init = 1){
    return function(n){
        return init * (r**n);
    }
}

function suite(f, init) {
    return function(r) {
        return function(n) {
            var acc = init;
            for (var i = 0; i < n; i++) {
                acc = f(acc, r);
            }
            return acc;
        };
    };
}

//exercice 2 :

function compose(f, g){
    return function(n){
        return f(g(n));
    } 
}

function miroir(s){
    var st ="";
    for(var i=s.length - 1 ; i>=0 ; i--){
        st += s[i];
    }
    return st;
}

function maj(s) {
    if (s === "") return "";
    return s.charAt(0).toUpperCase() + s.slice(1);
}

function miroirMaj(s) {
    return compose(maj, miroir)(s);
}

//exercice 3 :

function traverseDOM(node, cond, f){
    if(!node){
        return;
    }
    if(cond(node)){
        f(node);
    }
    var son = node.childNodes;
    for(var i = 0; i<son.length; i++){
        traverseDOM(son[i], cond, f);
    }
}

function parenthese(node){
    node.nodeValue = "(" + node.nodeValue + ")";
}

function estTexte(node){
    return node.nodeType === Node.TEXT_NODE;
};

//traverseDOM(document.body, estTexte, parenthese);

//probleme

function memoize(f){
    var cache = {}
    return function(n){
        if(n in cache){
            return cache[n];
        }
        var result = f(n);
        cache[n] = result;
        return result;
    }
}

function fibonacci(n){
    if(n<=1){
        return n;
    }
    return fibonacci(n-1) + fibonacci(n-2);
}

var fiboMemo = memoize(function(n) {
    if (n <= 1) {
        return n;
    }
    return fiboMemo(n - 1) + fiboMemo(n - 2);
});

// nombre ou chaine de caractère ça marche
// avec liste et objets ça marche pas 
// pcq les clés d'un objet sont obligatoirement converties en texte donc tout ce qu'il y a dedans 
// est vu comme une seule clé 

function memoizeJSON(f) {
    var cache = {};
    return function(x) {
        // On convertit l'argument (même complexe) en chaîne JSON unique
        var key = JSON.stringify(x);
        
        if (key in cache) {
            return cache[key];
        }
        var result = f(x);
        cache[key] = result;
        return result;
    };
}