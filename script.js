
const nomes = ["Ana", "Bruno", "Carla", "Diego"];


const input = document.getElementById("nomeInput");
const resultado = document.getElementById("resultado");


function verificarNome() {
    const nomeDigitado = input.value.trim();
    if (nomeDigitado === "") return alert("Digite algo!");

    if (nomes.includes(nomeDigitado)) {
        resultado.innerText = "✅ Nome encontrado";
    } else {
        resultado.innerText = "❌ Nome não encontrado";
    }
}
                                                    

function adicionarNome() {
    const nomeDigitado = input.value.trim();
    if (nomeDigitado === "") return alert("Digite um nome para adicionar");

    nomes.push(nomeDigitado);
    resultado.innerText = "💾 Nome adicionado com sucesso";
    input.value = ""; 
}

function excluirUltimo() {
    if (nomes.length > 0) {
        nomes.pop();
        resultado.innerText = "🗑️ Último nome removido";
    } else {
        resultado.innerText = "⚠️ A lista já está vazia";
    }
}


function mostrarQuantidade() {
    resultado.innerText = `📊 Quantidade: ${nomes.length}`;
}


function limparLista() {
    nomes.length = 0; 
    resultado.innerText = "🧹 Lista apagada com sucesso";
}