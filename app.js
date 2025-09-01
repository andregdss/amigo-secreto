let amigos = [];

function addAmigo () {
    let amigo = document.getElementById('input-amigo').value.trim();

    if (amigo === "") {
        alert("Por favor, insira o nome de um Amigo!");
        return;
    }
    amigo = amigo.charAt(0).toUpperCase() + amigo.slice(1).toLowerCase();
    amigos.push(amigo);
    document.getElementById('input-amigo').value = "";
    exibirAmigo();
}


function exibirAmigo() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach(nomeDoAmigo => {
        const li = document.createElement("li");
        li.textContent = nomeDoAmigo; 
        lista.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Não há amigos para sortear!");
        return;
    }
    
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];
    document.getElementById('resultado').innerHTML = `O amigo secreto sorteado é: ${amigoSorteado}`;
    document.getElementById('novoSorteio').style.display = "inline-block"; 
}

function novoSorteio() {
    amigos = [];
    document.getElementById("listaAmigos").innerHTML = ""; 
    document.getElementById("resultado").innerHTML = "";
    document.getElementById('novoSorteio').style.display = "none";
}
