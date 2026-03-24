//Função Logar - Tela de Login
function logar() {
  const email = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;

  // Verificação do usuário
  const pessoa = email === "diretor@senai" && senha === "senai123";

  if (pessoa) {
    window.location.href = "homeP.html";
  } else {
    document.getElementById("mensagemErro").innerText =
      "Usuário não encontrado. Email ou Senha incorretos!";
    document.getElementById("imgErro").src =
      "imagens/logo-removebg-preview.png"; // Defina o caminho da imagem de erro aqui
    document.getElementById("modal").style.display = "flex";

    document.getElementById("usuario").value = "";
    document.getElementById("senha").value = "";
  }
}

// Fechar o modal ao clicar fora
window.onclick = function (event) {
  const modal = document.getElementById("modal");
  if (event.target == modal) {
    fecharModal();
  }
};