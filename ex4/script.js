var itensLista = document.getElementsByTagName("li");

//primeiro curso
document.getElementById("btnPrimeiroCurso").addEventListener("click", function(){

    document.getElementById("intutPrimeiroCurso").value = itensLista[0].textContent;
});

//segundo curso
document.getElementById("btnSegundoCurso").addEventListener("click", function(){

    document.getElementById("intutSegundoCurso").value = itensLista[1].textContent;
});

//terceiro curso
document.getElementById("btnTerceireCurso").addEventListener("click", function(){

    document.getElementById("intutTerceiroCurso").value = itensLista[2].textContent;
});