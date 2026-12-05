
// Array que armazena os nomes dos amigos
let amigos = [];

// Função para adicionar amigos
function adicionar() {
    let nomeAmigo = document.getElementById('nome-amigo').value;

    // Converte o nome para letras maiúsculas
    nomeAmigo = nomeAmigo.toUpperCase();

    // Verifica se o campo está vazio
    if (nomeAmigo == '') {
        alert('Digite o nome de um amigo!');
    } else {
         // Variável para verificar nomes duplicados
        let nomeDuplicado = false;
        // Percorre o array para verificar se o nome já existe
        for (let i = 0; i < amigos.length; i++) {

            if (amigos[i] == nomeAmigo) {
                nomeDuplicado = true;
            }
        }

        // Verifica se o nome já foi adicionado
        if (nomeDuplicado == true) {
            alert('Este nome já foi adicionado!');
        } else {
            // Adiciona o nome ao array
            amigos.push(nomeAmigo);
            document.getElementById('lista-amigos').innerHTML = amigos.join(', ');
            document.getElementById('nome-amigo').value = '';
        }
    }
}

// Função para embaralhar os nomes usando Fisher-Yates
function embaralhar() {

    // Percorre o array de trás para frente
    for (let i = amigos.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        // Guarda temporariamente o nome atual
        let auxiliar = amigos[i];
        amigos[i] = amigos[j];
        amigos[j] = auxiliar;
    }
}

// Função para realizar o sorteio
function sortear() {

    // Verifica se existem pelo menos dois participantes
    if (amigos.length < 2) {
        alert('Adicione pelo menos dois participantes para realizar o sorteio.');
    } else {

        // Controla se o sorteio é válido
        let sorteioValido = false;

        // Repete o sorteio até ninguém tirar o próprio nome
        while (sorteioValido == false) {

            // Embaralha os participantes
            embaralhar();

            // Considera o sorteio válido inicialmente
            sorteioValido = true;

            // Verifica se alguém tirou o próprio nome
            for (let i = 0; i < amigos.length; i++) {

                if (amigos[i] == amigos[(i + 1) % amigos.length]) {
                    sorteioValido = false;
                }
            }
        }

        // Armazena os resultados
        let resultado = '';

        // Percorre os participantes
        for (let i = 0; i < amigos.length; i++) {
            let proximo = (i + 1) % amigos.length;
            // Adiciona cada sorteio em uma nova linha
            resultado += amigos[i] + ' → ' + amigos[proximo] + '<br>';
        }

        // Exibe os resultados na tela
        document.getElementById('lista-sorteio').innerHTML = resultado;
    }
}

// Função para reiniciar a aplicação
function reiniciar() {
    amigos = [];
    document.getElementById('nome-amigo').value = '';
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}
