/* **************************************************************************** */
/* *************************** TELA BUSCA POR LOCAL *************************** */
/* **************************************************************************** */

function buscarPorLocal() {
  const local = document.getElementById("local_digitado").value;

  if (local === "") {
    alert("Por favor, digite um local.");
    return;
  }

  fetch(
    `http://localhost:3000/patrimonio?local=${encodeURIComponent(local)}`,
    {
      method: "GET",
    },
  )
    .then((response) => {
      if (!response.ok) {
        return response.json().then((error) => {
          throw new Error(error.message);
        });
      }
      return response.json();
    })
    .then((data) => {
      let resultadoHTML = "";
      data.forEach((patrimonio) => {
        resultadoHTML += `<tr>
                  <td>${patrimonio.id}</td>
                  <td>${patrimonio.descricao}</td>
                  <td>${patrimonio.local}</td>
                  <td>${patrimonio.status}</td>
                  <td>${patrimonio.valor}</td>
              </tr>`;
      });
      document.getElementById("resultado").innerHTML = resultadoHTML;
    })
    .catch((error) => {
      console.error("Erro ao buscar dados:", error);
      document.getElementById("resultado").innerHTML =
        `<tr><td colspan='5'>${error.message}</td></tr>`;
    });
}
