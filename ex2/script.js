document.getElementById("btnTítulo").addEventListener
("click", function() {

    var texto = document.getElementById("título");

    document.getElementById("inputTítulo").value = texto.textContent;
});