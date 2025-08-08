/* const nombre = document.getElementById('nombre');
const password = document.getElementById('password');
const btnValida = document.getElementById('btnValida');

const usuarios = [
    {nombre: 'walter', pass: '1234'},
    {nombre: 'Maria', pass: '5678'},
];

btnValida.addEventListener('click', () => {
    const usuariosFiltrados = usuarios.filter(usuario => 
        usuario.nombre === nombre.value && 
        usuario.pass === password.value
    );
    
    if (usuariosFiltrados.length > 0) {
        console.log("Datos correctos, iniciando");
    } else {
        alert("Incorrecto");
    }
});
 */

const nombres = ["Ana","Luis","Carlos"];
const nombresMayus = nombres.map(nombres => nombres.toUpperCase());
console.log(nombresMayus);

const num = [1,2,3];    
const numx2 = num.map(num => num*2);
console.log(numx2);


const edades = [12,25,17,30,15]
const mas18 = edades.filter(edad => edad>=18)
console.log(mas18);


const productos = [
    {nombre : "laptop",stock: 5},
    {nombre: "Mouse", stock: 0},
    {nombre:"Teclado", stock: 5}
]
const stock0 = productos.filter(productos => productos.stock == 0)
console.log(stock0);
console.log(productos);


const anum = [3,7,5,10,13];
const anumPar = anum.find(anum => anum % 2 === 0)
console.log(anumPar);

const ej6 = [
    {nombre: "Juan", edad: 20},
    {nombre: "Maria", edad:25},
    {nombre: "Pedro", edad: 30}
]
const bscaMaria = ej6.find(ej6 => ej6.nombre =="Maria")
console.log(bscaMaria);

const numreducir = [1,2,3,4];

const sumatotal = numreducir.reduce((acumulador,actual) => {
    return acumulador + actual;
})

console.log(sumatotal);


const palabrasreducir = ["hola","mundo"];

const unirPalabras = palabrasreducir.reduce((acumulador,actual)=>{
    return acumulador + actual;
})

console.log(unirPalabras);
