//Variables Globales
let pantallaValor = '0';
let valorTeclado = '0';
let operador = null;
let valorAnterior = null;
let reiniciarPantalla = false;

//Obtener elementos de pantalla
const pantalla = document.getElementById('screen');

//Actualizar Pantalla
function actualizarPantalla(){
    pantalla.textContent = pantallaValor;
}

//obtener elementos del teclado
const teclado = document.addEventListener("keydown", event => {
    if("0123456789.".includes(event.key)){
        agregarNumero(event.key);
        return;
    } 
    if("+-*/".includes(event.key)){
        agregarOperador(event.key);
        return;
    }
    if(event.key === "Enter"){
        calcular();
        return;
    }
    if(event.key === "Backspace"){
        erase();
    }
    if(event.key === "Escape"){
        clean();
        return;
    }
     
})

//Funcion agregar numero
function agregarNumero(numero){
    if (reiniciarPantalla) {
        pantallaValor = numero;
        reiniciarPantalla = false;
    }else{
        if (pantallaValor === '0' && numero !== '.'){
            pantallaValor = numero;
        }else{
            if(numero ==='.' && pantallaValor.includes('.')) {
                return
            }
            pantallaValor += numero;
        }
    }
    actualizarPantalla();
}

//funciones de operaciones
function agregarOperador(operador) {
    if(valorAnterior !== null && operadorActual !== null && !reiniciarPantalla){
        calcular();
    }
    valorAnterior = parseFloat(pantallaValor);
    operadorActual = operador;
    reiniciarPantalla = true;
}

//resultados
function calcular() {
    if (operadorActual === null || reiniciarPantalla) {
        return;
    }
    const valorActual = parseFloat(pantallaValor);
    let resultado;

    switch (operadorActual) {
        case '+':
            resultado = valorAnterior + valorActual;
            break;
        case '-':
            resultado = valorAnterior - valorActual;
            break;
        case '*':
            resultado = valorAnterior * valorActual;
            break;
        case '/':
            if (valorActual === 0) {
                alert("Error: División por cero");
                return;
            }
                resultado = valorAnterior / valorActual;
                break;
                default:
                    return;
    }
    pantallaValor = resultado.toString();
    operadorActual = null;
    valorAnterior = null;
    reiniciarPantalla = true;
    actualizarPantalla();
}

function clean(){
    pantallaValor ='0';
    operadorActual = null;
    valorAnterior = null;
    reiniciarPantalla = false;
    actualizarPantalla();
}

function erase(){
    if (pantallaValor.length > 1) {
        pantallaValor = pantallaValor.slice(0, -1);
    }else{
        pantallaValor = '0';
    }
    actualizarPantalla()
}