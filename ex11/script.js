const botao = document.getElementById("removerBtn");
const lista = document.getElementById("lista");

botao.addEventListener("click", function () {
  if (lista.lastElementChild) {
    lista.removeChild(lista.lastElementChild);
  }
});