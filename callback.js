//Temporizador con Callback
function inicioMensaje(mensaje){
    console.log("El mensaje es: " + mensaje)
}

function temporizador(mensaje, inicio){
    setTimeout(function(){
        inicio(mensaje)
    },3000)
}

temporizador("Hola a todos", inicioMensaje);

//Operaciones Matemáticas con Callback
function mostrarResultado(resultado){
    console.log("El resultado de la multiplicacion es: " + resultado);
}

function calculo(num1, num2, mostrar){
    const resultado = num1 * num2;
    mostrar(resultado)
}

calculo(10, 5, mostrarResultado);

//Preparación de una Receta
function cortarIngredientes(ingredientes, cocinar){
    let ingredientesCortados = 0;
    ingredientes.forEach(i => {
        setTimeout(() => {
            console.log("Cortando: " + i);
            ingredientesCortados++;
            if (ingredientesCortados === ingredientes.length) {
                cocinar(ingredientes);
            }
        }, 3000)
    })
}

//profe ya se que los fueguitos se ven sacadados de chatGPT pero yo se los puse
function cocinar(ingredientes, servir){
    ingredientes.forEach(i => {
        console.log("🔥" + i + "🔥")
    })
    servir(ingredientes)
}

function servirPlato(ingredientes){
    console.log("__________")
    ingredientes.forEach(i => {
        console.log("|" + i + "|")
    });
    console.log("__________  🍴")
}

cortarIngredientes(["pollo", "zanahoria", "brocoli", "pimiento"], ingredientes => cocinar(ingredientes, servirPlato));
