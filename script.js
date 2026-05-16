const form = document.getElementById("imcForm");
const peso = document.forms["imcForm"]["weight"];
const altura = document.forms["imcForm"]["height"];

const resultadoArea = document.getElementById("resultArea");
const resultado = document.getElementById("imcValue")
const classificacao = document.getElementById("imcStatus");

function calcularIMC(event)
{



    event.preventDefault(); // Evita o comportamento padrão do formulário

    var imc = peso.value / (altura.value * altura.value);
    resultado.innerHTML = imc.toFixed(2);

    resultadoArea.classList.remove("hidden");   
}

function verificarClassificacao(event, imc)
{
    event.preventDefault();

    if (imc < 18.5)
    {
        classificacao.innerHTML = "Abaixo do peso";
        resultadoArea.classList.remove("hidden");
    }
    else if (imc >= 18.5 && imc < 25)
    {
        classificacao.innerHTML = "Peso normal";
        resultadoArea.classList.remove("hidden");
    }
    else
    {
        classificacao.innerHTML = "Acima do peso";
        resultadoArea.classList.remove("hidden");
    }
}

form.addEventListener("submit", calcularIMC);
form.addEventListener("submit", verificarClassificacao);