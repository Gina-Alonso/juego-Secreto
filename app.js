let listaNumeroSorteados = [];
let numSecreto = 0;
let intentos = 0;
let numMaximo = 10;
console.log(listaNumeroSorteados);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
function generarNumSecreto() {
    console.log(listaNumeroSorteados);
    let numGenerado = Math.floor(Math.random() * numMaximo) + 1;
    console.log(numGenerado);
    //si el numero generado esta incluido en la lista hacemos la operacion
    //si ya sorteamos todos los numero
    if (listaNumeroSorteados.length == numMaximo) {
        asignarTextoElemento('p', 'Ya sorteamos los numeros posibles');
    } else {
        if (listaNumeroSorteados.includes(numGenerado)) {
            return generarNumSecreto();
        } else {
            listaNumeroSorteados.push(numGenerado);
            return numGenerado;
        }
    }

}
function verificarIntento() {

    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    if (numSecreto == numeroDeUsuario) {
        asignarTextoElemento('p', `Acertaste el numero en ${intentos} ${intentos == 1 ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroDeUsuario > numSecreto) {
            asignarTextoElemento('p', 'El numero secreto es menor');
        } else {
            asignarTextoElemento('p', 'El numero secreto es mayor');
        }
    }
    intentos++;
    limpiarCaja();
    return;
}

function limpiarCaja() {
    let valorCaja = document.querySelector('#valorUsuario');//el numeral lo lleva por el id
    valorCaja.value = '';
}
function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del numero secreto');
    asignarTextoElemento('p', `Indica un numero del 1 al ${numMaximo}`);
    numSecreto = generarNumSecreto();
    intentos = 1;


}
function reiniciarJuego(params) {
    //limpiar la caja
    limpiarCaja();
    //Indicar mensaje de intervalo de numeros.
    condicionesIniciales();
    verificarIntento();
    //numero alatorio
    //iniciar el numero de intentos otravez
    //deshabilitar el boton otravez
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}
condicionesIniciales();