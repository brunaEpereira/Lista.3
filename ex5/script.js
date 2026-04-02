function mostrarDisciplina(index) {
  let itens = document.getElementsByTagName("li");
  document.getElementById("disc" + (index + 1)).value = itens[index].innerText;
}

function listarTodas() {
  let itens = document.getElementsByTagName("li");
  let lista = "";

  for (let i = 0; i < itens.length; i++) {
    lista += itens[i].innerText + ", ";
  }

  document.getElementById("todas").value = lista;
}