// Evento: ao carregar a página, pedir ao utilizador se quer inserir valor via prompt
window.onload = () => {
  if (confirm("Quer introduzir o valor através de uma prompt?")) {
    const valorPrompt = prompt("Introduza a temperatura a converter:");
    if (valorPrompt && !isNaN(valorPrompt)) {
      document.getElementById('valor').value = valorPrompt;
    } else {
      alert("Por favor insira um número válido.");
    }
  }
};

function mostrarPrompt() {
  console.log("Mudou o tipo de origem para: " + document.getElementById('de').value);
}

function validarSelecao() {
  const de = document.getElementById('de').value;
  const para = document.getElementById('para').value;
  if (de === para) {
    alert("As unidades de origem e destino não podem ser iguais!");
  }
}

function converter() {
  const valor = parseFloat(document.getElementById('valor').value);
  const de = document.getElementById('de').value;
  const para = document.getElementById('para').value;
  let resultado = 0;

  if (isNaN(valor)) {
    alert("Por favor introduza um número válido.");
    return;
  }
  if (de === para) {
    alert("Selecione unidades diferentes para converter.");
    return;
  }

  // Conversões com base nas fórmulas do NIST
  switch (de + para) {
    case "CF": resultado = (valor * 9/5) + 32; break;
    case "FC": resultado = (valor - 32) * 5/9; break;
    case "CK": resultado = valor + 273.15; break;
    case "KC": resultado = valor - 273.15; break;
    case "FK": resultado = (valor - 32) * 5/9 + 273.15; break;
    case "KF": resultado = (valor - 273.15) * 9/5 + 32; break;
    default: alert("Conversão inválida."); return;
  }

  const resultadoArredondado = resultado.toFixed(2);
  document.getElementById('resultado').innerHTML =
    `Resultado: <strong>${resultadoArredondado} °${para}</strong>`;

  atualizarFundo(de, valor);
}

// Atualiza a cor de fundo conforme a temperatura em Celsius
function atualizarFundo(unidade, valor) {
  let tempCelsius;
  if (unidade === "C") tempCelsius = valor;
  else if (unidade === "F") tempCelsius = (valor - 32) * 5/9;
  else if (unidade === "K") tempCelsius = valor - 273.15;

  if (tempCelsius < 10) document.body.style.backgroundColor = "#3b82f6"; // azul frio
  else if (tempCelsius >= 10 && tempCelsius <= 25) document.body.style.backgroundColor = "#facc15"; // amarelo ameno
  else document.body.style.backgroundColor = "#ef4444"; // vermelho quente
}
