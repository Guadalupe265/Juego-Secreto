let numeroSecreto = 0;
let intentos = 0;
let listnum = [];
let numMaximo = 10;
function asignarTexto(elemento,texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
function verificarIntento(){
    let numUsuario = parseInt(document.getElementById('valusuario').value);

    if(numUsuario === numeroSecreto){
        asignarTexto('p',`Acertaste el numero en ${intentos} ${intentos == 1 ? 'vez' : 'veces' }`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if(numUsuario > numeroSecreto){
            asignarTexto('p','El numero secreto es menor');
        }else{
            asignarTexto('p','El numero secreto es mayor');
        }
        intentos++;
        limpiar(); 
    }
    return; 
}

function limpiar(){
    document.querySelector('#valusuario').value = ''; 
}

function condicionesInicales(){
    asignarTexto('h1', 'Juego del número secreto!');
    asignarTexto('p', `Ingresa un numero del 1 al ${numMaximo}`);
    numeroSecreto = generarNumero();
    intentos = 1;    
}

function reiniciarjuego(){
    limpiar();
    condicionesInicales();
    document.querySelector('#reiniciar').setAttribute('disabled','true');   
}

function generarNumero() {
    let numGenerado = Math.floor(Math.random() * numMaximo)+1;

    console.log(numGenerado);
    console.log(listnum);

    if(listnum.length == numMaximo){
        asignarTexto('p', 'Ya se sortearon todos los numeros posibles')
    }else{
        if(listnum.includes(numGenerado)){
        return generarNumero();
    }else{
        listnum.push(numGenerado);
        return numGenerado;
    }   
    }
}

condicionesInicales();