/* **************************************************************************** */
/* ******************************  TELA RELATÓRIO *********************************** */
/* **************************************************************************** */

//Relatório Patrimônio - Tela Relatório Total de Patrimônio /* GET */

async function fetchPatrimonios() {
  const result = await fetch(`http://localhost:3000/patrimonio`).then(
    (response) => response.json(),
  );
  return result;
}

function buildTable(data, tabela) {
  data.forEach((objeto) => {
    const idReal = objeto.id;
    const linha = `<tr>
    
    <td>${objeto.id}</td>
    <td>${objeto.descricao}</td>
    <td>${objeto.local}</td>
    <td>${objeto.status}</td>
    <td>${objeto.valor}</td>
    <td class="acao-relatorio"><button onclick="btnVisuImagem(event, ${idReal})"><i class="fa-solid fa-image" style="color: rgb(20, 71, 138);"></i></button>
    <button onclick="btnAtualizar(event, ${objeto.id})"><i class="fa-solid fa-pen-to-square" style="color: rgb(20, 71, 138);"></i></button>
   <button onclick="btnDeletar(event, ${objeto.id})"><i class="fa-solid fa-trash-can" style="color: #8A2830;"></i></button></td>
    </tr>`;
    tabela.innerHTML += linha;
  });
}

function tabelaPatrimonios() {
  fetchPatrimonios()
    .then((data) => {
      const tabela = document.getElementById("tabelaCorpo");
      buildTable(data, tabela);
    })
    .catch((error) => console.error("Erro ao obter dados:", error));
}

function getCsvData() {
  fetchPatrimonios().then((data) => {
    let array = [];
    let valoresArray;
    const headers = ["ID", "Nome", "Local", "Status", "Valor", "Imagem"];
    data.forEach((objeto) => {
      valoresArray = Object.values(objeto);

      valoresArray = valoresArray.map((value) => {
        if (
          value.includes(",") ||
          value.includes('"') ||
          value.includes("\n") ||
          value.includes("\r")
        ) {
          return '"' + value.replace(/"/g, '""') + '"';
        }
        return value;
      });
      array.push(value);
    });
    const rows = array.map((row) => row.join(",")).join("\n");
    const csvFinal = [headers.join(","), rows].join("\n");
    const date = new Date().toLocaleDateString();

    downloadCSV(`Relatório - CSV ${date}`, csvFinal);
  });
}

function downloadCSV(filename, csvContent) {
  const BOM = "\uFEFF";
  const blob = new Blob([BOM + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.style.display = "none";

  document.body.appendChild(a);
  a.click();

  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

//Botão Função para Visualizar Imagem - Tela Relatório Total de Patrimônio /* GET */
async function btnVisuImagem(event, id) {
  event.preventDefault();

  const modal = document.getElementById("modalimg");
  modal.style.display = "block";

  const img = document.getElementById("img-modal");

  const result = await fetch(`http://localhost:3000/patrimonio/${id}`)
    .then((response) => response.json())
    .then((dados) => {
      img.src = `../uploads/${dados.imagem}`;
    });
}

//Função para fechar a visualização da imagem
function fecharModal2() {
  const modalimg = document.getElementById("modalimg");
  modalimg.style.display = "none";
}

//###############################

//Botão Função para Atualizar os dados - Tela Relatório Total de Patrimônio /* GET */
function btnAtualizar(event, id) {
  event.preventDefault(); // Previne o envio padrão do formulário

  fetch(`http://localhost:3000/patrimonio/${id}`) 
    .then((response) => response.json())
    .then((data) => {
      // Preenche os campos do modal com os dados do item
      document.getElementById("descricaoModal").value = data.descricao;
      document.getElementById("localModal").value = data.local;
      document.getElementById("statusModal").value = data.status;
      document.getElementById("valorModal").value = data.valor;
    });

  //Exibe o modal
  const modal = document.getElementById("modal");
  modal.style.display = "flex";

  //Lida com o envio do formulário
  document.getElementById("formAtualizacao").onsubmit = function (event) {
    event.preventDefault(); // Previne o envio padrão do formulário
    salvarAtualizacaoPatrimonio(id);
  };
}

function fecharModal() {
  const modal = document.getElementById("modal");
  const modal2 = document.getElementById("myModal");
  modal.style.display = "none";
  modal2.style.display = "none";
}

//Função para Salvar os dados atualizados - Tela Relatório de Patrimônio /* UPDATE */
function salvarAtualizacaoPatrimonio(id) {
  const descricaoAtt = document.getElementById("descricaoModal").value;
  const localAtt = document.getElementById("localModal").value;
  const statusAtt = document.getElementById("statusModal").value;
  const valorAtt = document.getElementById("valorModal").value;

  fetch(`http://localhost:3002/patrimonio/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      descricao: descricaoAtt,
      local: localAtt,
      status: statusAtt,
      valor: Number(valorAtt)
    }),

  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Erro ao atualizar patrimônio");
      }
      return response.json();
    })
    .then((data) => {
      Swal.fire("Sucesso!", data.message, "success"); // Exibe uma mensagem de sucesso
      fecharModal(); // Fecha o modal após salvar
      getTeste(); // Atualiza a lista de patrimônios
    })
    .catch((error) => {
      Swal.fire("Erro!", error.message, "error"); // Exibe mensagem de erro
    });
}

//Função para Deletar Patrimônio /* DELETE */
// Função para Deletar Patrimônio
function btnDeletar(event, id) {
  event.preventDefault();

  // Exibir a confirmação antes de deletar
  Swal.fire({
    title: "Você tem certeza?",
    text: "Você não conseguirá reverter isso caso delete!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Sim, delete isso!",
  }).then((result) => {
    if (result.isConfirmed) {
      // Se o usuário confirmar, faz a requisição DELETE
      fetch(`http://localhost:3000/patrimonio/${id}`, {
        method: "DELETE",
      })
        .then((response) => {
          if (response.ok) {
            // Se a resposta for ok, mostra o alerta de sucesso
            Swal.fire({
              title: "Deletado!",
              text: "O patrimônio foi deletado com sucesso.",
              icon: "success",
              timer: 2000,
              showConfirmButton: false,
            }).then(() => {
              // Atualiza a página após o alerta
              location.reload();
            });
          } else {
            // Trata os erros retornados pelo servidor
            response
              .json()
              .then((errorData) => {
                const errorMessage =
                  errorData?.message || "Erro desconhecido ao deletar.";
                console.error("Erro ao deletar o item:", errorData);
                Swal.fire("Erro", errorMessage, "error");
              })
              .catch(() => {
                Swal.fire(
                  "Erro",
                  "Erro ao processar a resposta do servidor.",
                  "error",
                );
              });
          }
        })
        .catch((error) => {
          console.error("Erro na requisição:", error);
          Swal.fire(
            "Erro",
            "Houve um erro ao fazer a requisição. Tente novamente mais tarde.",
            "error",
          );
        });
    } else {
      // Ação se o usuário cancelar (opcional)
      Swal.fire({
        title: "Cancelado!",
        text: "A exclusão foi cancelada.",
        icon: "info",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  });
}
