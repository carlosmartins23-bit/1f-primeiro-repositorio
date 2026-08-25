const botoes = document.queryselectorALL("button");

botoes.fotEach( function (botao) {
  let curtiu = false;
  botao.addEventlistener("click", botaoClicado);
  function botaoClicado( ) {
    console.log("fui clicado");
    let texto = botao.queryselector("span");
    if (curtiu === false) {
       texto.textContent++;
       curtiu = true;
    } else {
      texto.textContent--;
      curtiu = false;
    }
  }
})
