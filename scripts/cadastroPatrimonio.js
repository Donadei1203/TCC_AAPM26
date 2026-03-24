//POST - Tela Cadastro Patrimônio


formularioPatrimonio.addEventListener("submit", cadastroPatrimonio);

function cadastroPatrimonio(event) {
  event.preventDefault();
  console.log(event);

  var descricao = document.getElementById("descricao").value;
  var local = document.getElementById("local").value;
  var valor = parseFloat(document.getElementById("valor").value) || 0;
  var valor = document.getElementById("valor").value;
  var status = document.getElementById('status').value;

  // Envia a imagem e captura o nome
  var imgInput = document.getElementById("img");
  var formData = new FormData();
  formData.append("image", imgInput.files[0]);

  fetch("http://localhost:3001/upload", {
    method: "POST",
    body: formData,
  })
    .then((resposta) => resposta.json())
    .then((data) => {
      console.log("Imagem enviada:", data);
      // Agora enviamos os dados do patrimônio, incluindo o nome da imagem
      return fetch("http://localhost:3002/patrimonio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          descricao,
          local,
          status,
          valor,
          imagem: data.filename, // Inclui o nome da imagem
        }),
      });
    })
    .then((resposta) => resposta.json())
    .then((data) => {
      console.log("Dados do patrimônio enviados:", data);

      // Exibe o alerta SweetAlert2
      Swal.fire({
        title: "Sucesso!",
        text: `Patrimônio cadastrado com sucesso! ID: ${data.patrimonio.id}`,
        icon: "success",
        confirmButtonText: "Ok",
        allowOutsideClick: false, // Impede fechar ao clicar fora
        allowEscapeKey: false, // Impede fechar ao pressionar "Esc"
      });
    })
    .catch((error) => {
      console.error("Erro ao enviar dados do patrimônio:", error);
      Swal.fire({
        title: "Erro!",
        text: "Ocorreu um erro ao cadastrar o patrimônio. Tente novamente.",
        icon: "error",
        confirmButtonText: "Ok",
      });
    });
}

function cadastrarSala(sala) {
  document.getElementById("local").value = sala;
  document.getElementById("modal-local").style.display = "none";
  document.getElementById("fundo").style.display = "none";
}

function abrirJanela() {
  document.getElementById("modal-local").style.display = "block";
  document.getElementById("fundo").style.display = "block";
}

function fecharJanela() {
  document.getElementById("modal-local").style.display = "none";
  document.getElementById("fundo").style.display = "none";
}




//Laço de Repetição para aparecer os produtos dentro do Input para escolher o local
produtos.forEach((produto) => {
  var div = document.createElement("div");
  var button = document.createElement("button");
  var img = document.createElement("img");
  var p = document.createElement("p");

  button.type = "button";
  button.onclick = () => cadastrarSala(produto.nome);
  img.src = produto.imagem;
  p.innerHTML = produto.nome;

  button.appendChild(img);
  button.appendChild(p);
  div.appendChild(button);

  escolha.appendChild(div);

  console.log(div);
});
