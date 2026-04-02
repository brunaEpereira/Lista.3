document.getElementById("btnQuerySeletor").addEventListener
("click", function() {

    let primeiro = document.QuerySeletor("li").textContent;

    document.getElementById("inputQuerySeletor").value = primeiro;
});