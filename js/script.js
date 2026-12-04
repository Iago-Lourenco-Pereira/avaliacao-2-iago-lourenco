// Os eventos e as seleções iniciais já estão conectados.
// Investigue os comportamentos indicados nas pistas e complete a rotina.
const botaoDesenvolvimento = document.querySelector("#modo-desenvolvimento");
const botaoProducao = document.querySelector("#modo-producao");
const mensagem = document.querySelector("#mensagem-modo");
const imagem = document.querySelector("#imagem-modo");

function alterarModo(modo) {
  let texto; // Variável para armazenar o texto da mensagem
  let botaoSelecionado; // Variável para armazenar o botão selecionado
  let imagemModo;
  let textoAlternativo;
  
  botaoDesenvolvimento.classList.remove("ativo");
  botaoProducao.classList.remove("ativo");

  if (modo === "desenvolvimento") {
    texto =
      "Desenvolvimento: experimente e teste alterações antes de publicar.";
      imagemModo = "img/desenvolvimento.svg";
      imagem.src
     textoAlternativo ="Ilustração de uma estação de desenvolvimento com editor de código.";
    botaoSelecionado = botaoDesenvolvimento;

  } else {
    texto = "Produção: disponibilize a versão aprovada para os usuários.";
    imagemModo = "img/producao.svg";
    imagem.src
    textoAlternativo ="Ilustração de um ambiente de produção para os usuários.";
    botaoSelecionado = botaoProducao;

  }
  botaoSelecionado.classList.add("ativo");
  mensagem.textContent =  texto;
   imagem.src = imagemModo;
  imagem.alt = textoAlternativo;


  // A COMPLETAR: atualizar a imagem e seu texto alternativo conforme o modo.
  // Arquivos disponíveis: img/desenvolvimento.svg e img/producao.svg.
}

botaoDesenvolvimento.addEventListener("click", function () {
  alterarModo("desenvolvimento");
});

botaoProducao.addEventListener("click", function () {
  alterarModo("producao");
});