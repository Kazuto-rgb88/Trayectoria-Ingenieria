function Punto(x, y) {
    this.x = x;
    this.y = y;
    this.dibujar = function() { console.log("dibujamdp....");}
}

   /* const Point = new Function("x", "y", `this.x = x;
    this.y = y;
    this.dibujar = function() { console.log("dibujamdp....");`);

    const p = new Point(1, 2);
    console.log(p); */
    // nunca hagas esto, porqe es una mala práctoca
    // vamos a usar el método de call para esto.

    let punto = { z: 7};
    Punto.call(punto, 1, 2); // aquí el primer argumento es el this, mientras que el segundo es indicar los argumentos de la cual llamamos con call
    Punto.apply(punto, [1, 2]); // aquí el primer argumento es el this, mientras que el segundo es indicar los argumentos de la cual llamamos con call

    console,log(punto); 