

var contadorItem = 0

function adicionar(){
    contadorItem ++
    console.log()

    let novoItem = document.createElement("li");
    novoItem.textContent = contadorItem + " - " + prompt ("digite Item novo");
    novoItem.setAttribute("id",contadorItem);

    let botaoRemover = document.createElement("button");
    botaoRemover.textContent = "Remover";
    botaoRemover.setAttribute("onclick",'remover($(contadorItem))');
    novoItem.appendChild(botaoRemover);
    document.getElementById("lista").appendChild(novoItem);
}

function remover(){
    var item1 = document.getElementById("item1");
    document.getElementById("lista").removeChild(item1);
}