document.getElementById("btnCursos").addEventListener
("click", function(){

    let curso = document.getElementById("ListaCursos").children.length;

    document.getElementById("resultado").value = curso;
});