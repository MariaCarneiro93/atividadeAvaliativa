var botao = document.getElementById("btnEnviar");
var lampada = document.getElementById("Lampada");
let acesa = false


    if (acesa == false) {
        lampada.src = "img/acesa.jpg";
        botao.innerText = "Apagar";
        acesa = true;

    } else {

        lampada.src = "img/apagada.jpg";
        botao.innerText = "Acender";
        acesa = false;
    }


var btnEnviar = document.getElementById("btnEnviar");
var inQtdImg = document.getElementById("inQtdImg");
var canvas = document.getElementById("canvas");
btnEnviar.onclick = function() {

    canvas.innerHTML = "";

    var quantidade = inQtdImg.value;

    
    for (var i = 0; i < quantidade; i++) {
        canvas.innerHTML += '<img src="img/computador.png" class="imagens">';
    }
};

   
let btnCalcular = document.getElementById("btnEnviar");

btnCalcular.onclick = function () {
    let inputValorPedido = document.getElementById("inValorPedido");
    let inputPercDesc = document.getElementById("inPercDesc");
    let inputValDesc = document.getElementById("inValDesc");
    let inputValFinal = document.getElementById("inValFinal");

    let valorPedido = parseFloat(inputValorPedido.value);

    if (isNaN(valorPedido) || valorPedido < 0) {
        alert("Por favor, informe um valor válido para o pedido.");
        return;
    }

    let percentualDesconto = 0;

    if (valorPedido >= 2000) {
        percentualDesconto = 1.5;
    } else if (valorPedido >= 1500) {
        percentualDesconto = 1.0;
    } else if (valorPedido >= 1000) {
        percentualDesconto = 0.8;
    } else if (valorPedido >= 500) {
        percentualDesconto = 0.5;
    }

    let valorDesconto = (valorPedido * percentualDesconto) / 100;
    let valorLiquido = valorPedido - valorDesconto;

    inputPercDesc.value = percentualDesconto.toFixed(1);
    inputValDesc.value = valorDesconto.toFixed(2);
    inputValFinal.value = valorLiquido.toFixed(2);
};
















