// =============================================
//  Exercício 4 — Lista Dinâmica de Palavras-chave
// =============================================

const inPalavra    = document.getElementById('inPalavra');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaPalavras = document.getElementById('listaPalavras');
const msgErro      = document.getElementById('msgErro');
const totalEl      = document.getElementById('total');
const listaVazia   = document.getElementById('listaVazia');

let total = 0;

function atualizarContador() {
    totalEl.textContent = total;
}

function mostrarErro() {
    inPalavra.classList.add('erro');
    msgErro.style.display = 'block';
}

function esconderErro() {
    inPalavra.classList.remove('erro');
    msgErro.style.display = 'none';
}

function adicionarPalavra() {
    const valor = inPalavra.value.trim();

    // Impede palavras em branco
    if (valor === '') {
        mostrarErro();
        inPalavra.focus();
        return;
    }

    esconderErro();

    // Remove o placeholder de lista vazia se for a primeira palavra
    if (listaVazia && listaVazia.parentNode) {
        listaVazia.remove();
    }

    // Cria o item da lista
    const li = document.createElement('li');

    const textoEl = document.createElement('span');
    textoEl.classList.add('texto-palavra');
    textoEl.textContent = valor;

    const btnRemover = document.createElement('button');
    btnRemover.classList.add('btn-remover');
    btnRemover.textContent = 'X';
    btnRemover.title = 'Remover "' + valor + '"';

    // Cada botão X remove apenas o seu próprio item
    btnRemover.addEventListener('click', () => {
        li.remove();
        total--;
        atualizarContador();

        // Exibe placeholder se a lista ficou vazia
        if (total === 0) {
            const novoVazio = document.createElement('li');
            novoVazio.id = 'listaVazia';
            novoVazio.classList.add('lista-vazia');
            novoVazio.textContent = 'Nenhuma palavra adicionada ainda.';
            listaPalavras.appendChild(novoVazio);
        }
    });

    li.appendChild(textoEl);
    li.appendChild(btnRemover);
    listaPalavras.appendChild(li);

    total++;
    atualizarContador();

    // Limpa o campo e recoloca foco
    inPalavra.value = '';
    inPalavra.focus();
}

// Adicionar pelo botão
btnAdicionar.addEventListener('click', adicionarPalavra);

// Adicionar pressionando Enter
inPalavra.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        adicionarPalavra();
    }
});

// Remove erro assim que o usuário começa a digitar
inPalavra.addEventListener('input', () => {
    if (inPalavra.value.trim() !== '') {
        esconderErro();
    }
});
