class Parquimetro {
  constructor() {
    this.tabelaValores = [
      { valor: 1.00, tempo: 30 },
      { valor: 1.75, tempo: 60 },
      { valor: 3.00, tempo: 120 }
    ];
    this.valorMaximo = 3.00;
  }

  calcular(valorInserido) {
    if (valorInserido < 1) {
      return { mensagem: "Valor insuficiente.", tempo: 0, troco: 0 };
    }

    let tempo = 0;
    let troco = 0;

    if (valorInserido >= 3.00) {
      tempo = 120;
      troco = valorInserido - 3.00;
    } else if (valorInserido >= 1.75 && valorInserido < 3.00) {
      tempo = 60;
      troco = valorInserido - 1.75;
    } else if (valorInserido >= 1.00 && valorInserido < 1.75) {
      tempo = 30;
      troco = valorInserido - 1.00;
    }

    return {
      mensagem: "Pagamento realizado com sucesso!",
      tempo: tempo,
      troco: troco
    };
  }
}

const parquimetro = new Parquimetro();

document.getElementById("calcular").addEventListener("click", () => {
  const valorInserido = parseFloat(document.getElementById("valor").value);
  const resultado = parquimetro.calcular(valorInserido);

  let texto = "";
  if (resultado.tempo > 0) {
    texto = `${resultado.mensagem}<br>Tempo: ${resultado.tempo} minutos<br>Troco: R$ ${resultado.troco.toFixed(2)}`;
  } else {
    texto = resultado.mensagem;
  }

  document.getElementById("resultado").innerHTML = texto;
});