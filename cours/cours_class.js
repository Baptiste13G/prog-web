class ComplexeNM{
    constructor(a,b){
        Object.defineProperties(this, {
            a: {
            value : a,
            writable : false,
            configurable : false,
            enumerable : true
            
            }, 
            b: {
                value : b,
                writable : false,
                configurable : false,
                enumerable : true
            }
        });
    }


    addition(cn1, cn2){
        let cn3 = new ComplexeNM(cn1.a + cn2.a, cn1.b + cn2.b);
        return cn3;
    }

    multiplication(cn1,cn2){
        let cn3 = new ComplexeNM((cn1.a * cn2.a) - (cn1.b * cn2.b), (cn1.a *cn2.b) + (cn1.b * cn2.a));
        return cn3;
    }

    module(cn){ //O
        let resultat = Math.sqrt((Math.pow(cn.a,2)+(Math.pow(cn.b,2))));
        return resultat;
    }

    conjugue(cn){ //O
        let cn2 = new ComplexeNM(cn.a, -cn.b);
        return cn2;
    }

    toString(cn){ //O
        if(cn.b>0){
            const res= String(cn.a) + "+" + String(cn.b);
            return res
        }
        const res= String(cn.a) + "-" + String(cn.b);
        return res
    }

    
}