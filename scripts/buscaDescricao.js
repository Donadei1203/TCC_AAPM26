/* **************************************************************************** */
/* ************************ TELA BUSCA POR DESCRIÇÃO ************************** */
/* **************************************************************************** */

function buscarPorDescricao() {
  const descricao = document.getElementById("descricao_digitada").value;

  if (descricao === "") {
    alert("Por favor, digite uma descrição.");
    return;
  }

  fetch(
    `http://localhost:3000/patrimonio?descricao=${encodeURIComponent(descricao)}`,
    {
      method: "GET",
    },
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error("Nenhum patrimônio encontrado.");
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);
      let resultadoHTML = "";

      data.forEach((patrimonio) => {
        resultadoHTML += `<tr>
              <td>${patrimonio.id}</td>
              <td>${patrimonio.descricao}</td>
              <td>${patrimonio.local}</td>
              <td>${patrimonio.status}</td>
              <td class="resultadoValores">${patrimonio.valor}</td>
            </tr>`;
      });

      document.getElementById("resultado").innerHTML = resultadoHTML;
    })
    .catch((error) => {
      console.error("Erro ao buscar dados:", error);
      document.getElementById("resultado").innerHTML =
        "<tr><td colspan='4'>Nenhum patrimônio encontrado para a descrição especificada.</td></tr>";
    });
}
