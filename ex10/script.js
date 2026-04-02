function adicionarCurso() {
  const input = document.getElementById("curso");
  const lista = document.getElementById("lista");

  // cria o novo item da lista
  const novoItem = document.createElement("li");

  // define o texto (se vazio, usa padrão)
  const texto = input.value || "Banco de Dados";
  novoItem.textContent = texto;

  // adiciona na lista
  lista.appendChild(novoItem);

  // limpa o campo
  input.value = "";
}