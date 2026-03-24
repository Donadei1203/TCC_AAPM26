/* **************************************************************************** */
/* **************************** TELA BUSCA POR NI ***************************** */
/* **************************************************************************** */

//GET - Tela Busca por ID / NI
function buscarId() {
  const id = document.getElementById("id_digitado").value;

  if (id === "") {
    alert("Por favor, digite um ID");
    return; // Interrompe a execução da função se o id estiver vazio
  }

  fetch(`http://localhost:3000/patrimonio/${id}`, {
    method: "GET",
  })
    .then((response) => {
      if (!response.ok) {
        return response.json().then((error) => {
          throw new Error(error.message);
        });
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);

      // Limpar o resultado atual
      let resultadoHTML = `<tr>
              <td>${data.descricao}</td>
              <td>${data.local}</td>
              <td>${data.status}</td>
              <td>${data.valor}</td>      
          </tr>`;

      document.getElementById("resultado").innerHTML = resultadoHTML;
    })
    .catch((error) => {
      console.error("Erro ao buscar dados:", error);
      document.getElementById("resultado").innerHTML =
        "<tr><td colspan='4'>Nenhum patrimônio encontrado com esse ID.</td></tr>";
    });
}