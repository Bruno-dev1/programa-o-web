// =============================================
//  Exercício 4 — Lista Dinâmica de Palavras-chave
// =============================================

const inPalavra     = document.getElementById('inPalavra');
const btnAdicionar  = document.getElementById('btnAdicionar');
const listaPalavras = document.getElementById('listaPalavras');
const msgErro       = document.getElementById('msgErro');
const totalEl       = document.getElementById('total');

let total = 0;

// Retorna o li de placeholder caso ele ainda exista na lista
function getPlaceholder() {
    return listaPalavras.querySelector('.lista-vazia');
}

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

    if (valor === '') {
        mostrarErro();
        inPalavra.focus();
        return;
    }

    esconderErro();

    // Remove o placeholder se existir
    const placeholder = getPlaceholder();
    if (placeholder) placeholder.remove();

    // Cria o item
    const li = document.createElement('li');

    const textoEl = document.createElement('span');
    textoEl.classList.add('texto-palavra');
    textoEl.textContent = valor;

    const btnRemover = document.createElement('button');
    btnRemover.classList.add('btn-remover');
    btnRemover.textContent = 'X';
    btnRemover.title = 'Remover "' + valor + '"';

    btnRemover.addEventListener('click', () => {
        li.remove();
        total--;
        atualizarContador();

        // Exibe placeholder somente quando a lista realmente estiver vazia
        if (listaPalavras.children.length === 0) {
            const novoVazio = document.createElement('li');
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

    inPalavra.value = '';
    inPalavra.focus();
}

btnAdicionar.addEventListener('click', adicionarPalavra);

inPalavra.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') adicionarPalavra();
});

inPalavra.addEventListener('input', () => {
    if (inPalavra.value.trim() !== '') esconderErro();
});
