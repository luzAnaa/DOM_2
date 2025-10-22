var elemento
elemento = document.getElementById("titulo")
//alert(elemento)

//Exemplo 2
function mudartitulo(){
    var titulo 
    titulo = document.getElementById("titulo")
    titulo.innerHTML="Alterando o título via JS"
}

//Exemplo 3
function mudarestilo(){
    var titulo
    titulo = document.getElementById("titulo")
    titulo.style.color="mediumvioletred"
    titulo.style.backgroundColor="lightpink"
    titulo.style.fontSize="68px"
}

function destacar(){
    var titulo = document.getElementById("titulo")
    titulo.classList.add("destacado")
}

function remover(){
    var titulo = document.getElementById("titulo")
    titulo.classList.remove("destacado")
}

function alternar(){
    var titulo = document.getElementById("titulo")
    titulo.classList.toggle("destacado")
}

function adicionarTexto(){
    var novo 
    novo = document.createElement("p")
    novo.id="paragrafo"
    novo.innerText="Novo parágrafo criado com JS"

    var div = document.getElementById("container")
    div.appendChild(novo)
}

function removerTexto(){
    var p = document.getElementById("paragrafo")
    if(p){
        p.remove()
    }
    else{
        alert("Não há texto para remover")
    }
}