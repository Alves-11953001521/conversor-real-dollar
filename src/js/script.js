let cotacao = 0;

async function buscarCotacao() {
  try {
    const resposta = await fetch(
      "https://economia.awesomeapi.com.br/json/last/USD-BRL"
    );
    const dados = await resposta.json();
    cotacao = parseFloat(dados.USDBRL.bid);

    document.getElementById("resultado").innerText =
      `Cotação atual: R$ ${cotacao.toFixed(2)}`;
  } catch (erro) {
    document.getElementById("resultado").innerText =
      "Erro ao buscar cotação.";
  }
}

buscarCotacao();

function converter() {
  const valor = parseFloat(document.getElementById("valor").value);
  const tipo = document.getElementById("tipo").value;
  const resultado = document.getElementById("resultado");

  if (!valor || valor <= 0) {
    resultado.innerText = "Digite um valor válido.";
    return;
  }

  if (tipo === "real") {
    resultado.innerText = `US$ ${(valor / cotacao).toFixed(2)}`;
  } else {
    resultado.innerText = `R$ ${(valor * cotacao).toFixed(2)}`;
  }
}

function toggleDark() {
  document.body.classList.toggle("dark");
}