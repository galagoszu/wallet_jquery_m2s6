// ======================================
// CAMBIO M2S6
// Variable saldo
// ======================================

let balance = 0;

// ======================================
// Mostrar saldo inicial
// ======================================

actualizarSaldo();

// ======================================
// Evento Depositar
// ======================================

$("#btnDepositar").click(function(){

    let amount =
        Number(
            $("#amount").val()
        );

    if(
        amount <= 0 ||
        isNaN(amount)
    ){

        mostrarError(
            "Ingrese un monto válido."
        );

        return;

    }

    balance += amount;

    actualizarSaldo();

    mostrarExito(
        `Se depositaron $${amount}`
    );

    $("#amount").val("");

});

// ======================================
// Evento Retirar
// ======================================

$("#btnRetirar").click(function(){

    let amount =
        Number(
            $("#amount").val()
        );

    if(
        amount <= 0 ||
        isNaN(amount)
    ){

        mostrarError(
            "Ingrese un monto válido."
        );

        return;

    }

    if(amount > balance){

        mostrarError(
            "Saldo insuficiente."
        );

        return;

    }

    balance -= amount;

    actualizarSaldo();

    mostrarExito(
        `Se retiraron $${amount}`
    );

    $("#amount").val("");

});

// ======================================
// Actualizar saldo
// ======================================

function actualizarSaldo(){

    $("#balance").text(
        "$" +
        balance.toLocaleString()
    );

}

// ======================================
// Mostrar éxito
// ======================================

function mostrarExito(texto){

    $("#mensaje").html(`
        <div class="alert alert-success">
            ${texto}
        </div>
    `);

}

// ======================================
// Mostrar error
// ======================================

function mostrarError(texto){

    $("#mensaje").html(`
        <div class="alert alert-danger">
            ${texto}
        </div>
    `);

}

// ======================================
// EXPLICACIÓN PARA EL ESTUDIANTE
// ======================================
//
// 1. balance guarda el saldo.
//
// 2. Depositar:
//
//    balance += amount
//
// 3. Retirar:
//
//    balance -= amount
//
// 4. JQuery captura los clicks:
//
//    .click()
//
// 5. JQuery lee inputs:
//
//    .val()
//
// 6. JQuery modifica HTML:
//
//    .html()
//
// 7. JQuery modifica texto:
//
//    .text()
//
// 8. Bootstrap muestra alertas.
//
// ======================================