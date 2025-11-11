let expresion = '';
let resultadoMostrado = '';
const pantalla = document.getElementById('pantalla');

// Funcion para actualizar la pantalla
function actualizarPantalla(valor) {
    pantalla.textContent = valor || '0';
}

//Funcion para agregar números
function agregarNumero(numero) {
    if (resultadoMostrado) {
        expresion = '';
        resultadoMostrado = false;
    }

    //Evita múltiples ceros al principio
    //hace que no se pueda agregar mas de un cero al inicial
    // && ---> "Y"
    // === ---> es una igualdad mas estricta
    if (expresion === '0' && numero === '0') return;

    // Reemplazar al 0 inicial
    //evitara que se hagan numeros de este tipo "05"
    // !== ---> los valores no son iguales 
    if (expresion === '0' && numero !== '0') {
        expresiom = numero;
    } else {
        expresion += numero;
    }

    actualizarPantalla(expresion)
}

// Funcion limpiar
function limpiar() {
    expresion = '';
    resultadoMostrado = false;
    actualizarPantalla('0')
}

// Funcion borrar
function borrar() {
    if (!resultadoMostrado && expresion !== '') {
        // slice ---> retrocede de 1 "por el -1" hasta el 0
        expresion = expresion.slice(0, -1);
        actualizarPantalla(expresion || '0');
    }

}

function agregarOperador(operador) {
    if (expresion === '') return;

    // Si hay un resultado mostrado, usar ese resultado
    if (resultadoMostrado) {
        resultadoMostrado = false;
    }

    // Evitar operadores consecutivo
    const ultimoCaracter = expresion[expresion.length - 1];
    if (['+', '-', '*', '/', '%'].includes(ultimoCaracter)) {
        expresion = expresion.slice(0, -1);
    }

    expresion += operador;
    actualizarPantalla(expresion);
}

// Funcion para agregar decimales
function agregarDecimales() {
    if (resultadoMostrado) {
        expresion = '0';
        resultadoMostrado = false;
    }

    // Verificar si ya hay un decimal en el número actual
    const numeros = expresion.split(/[\+\-\*\/\%]/)
    const numeroActual = numeros[numeros.length - 1];

    if (!numeroActual.includes('.')) {
        if (numeroActual === '' || expresion === '') {
            expresion += '0.';
        } else {
            expresion += '.'
        }
        actualizarPantalla(expresion);
    }
}

function calcular() {
    if (expresion === '') return

    try {
        let expresionEval = expresion;
        if (expresionEval.includes('%')) {
            expresionEval = expresionEval.replace(/(\d+\.?\d*)%/g, '($1/100)')
        }

        const resultado = eval(expresionEval);

        // formatear resultado
        let resultadoFormateado;
        if(Number.isInteger(resultado)) {
           resultadoFormateado = resultado.toString();
        } else {
           resultadoFormateado = resultado.toFixed(8).replace(/\.?0+$/, ''); 
        }
        actualizarPantalla(resultadoFormateado)
        expresion = resultadoFormateado
        resultadoMostrado = true;
    } catch (error) {
        actualizarPantalla('Error')
        expresion = '';
        resultadoMostrado = true;
    }
}

function formatearExpresion(exp) {
    return exp.replace(/\*/g, '×')
}