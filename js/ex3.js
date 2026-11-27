// =============================================
//  Exercício 3 — Alteração de Título e Cor de Fundo
// =============================================

const titulo         = document.getElementById('titulo');
const btnTitulo      = document.getElementById('btnTitulo');
const btnCor         = document.getElementById('btnCor');
const inTituloCustom = document.getElementById('inTituloCustom');
const btnAplicar     = document.getElementById('btnAplicar');

// --- Título digitado pelo usuário ---

function aplicarTituloCustom() {
    const valor = inTituloCustom.value.trim();
    if (valor === '') return;         // campo vazio: não faz nada
    titulo.textContent = valor;
    inTituloCustom.value = '';
    inTituloCustom.focus();
}

btnAplicar.addEventListener('click', aplicarTituloCustom);

inTituloCustom.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') aplicarTituloCustom();
});

// --- Troca automática de título ---

const titulos = [
    'Meu título',
    'Título alterado!',
    'JavaScript é incrível',
    'Manipulando o DOM',
    'Doguinho Dev 🐾'
];

let indiceTitulo = 0;

btnTitulo.addEventListener('click', () => {
    indiceTitulo = (indiceTitulo + 1) % titulos.length;
    titulo.textContent = titulos[indiceTitulo];
});

// --- Troca de cor do fundo ---

const cores = [
    'linear-gradient(135deg, #0f172a, #1e293b)',   // original (escuro)
    'linear-gradient(135deg, #1a0533, #2d1b4e)',   // roxo escuro
    'linear-gradient(135deg, #0a2416, #0f3d1e)',   // verde escuro
    'linear-gradient(135deg, #2a0a0a, #4a1515)',   // vermelho escuro
    'linear-gradient(135deg, #0a1a2a, #0c3251)'    // azul marinho
];

let indiceCor = 0;

btnCor.addEventListener('click', () => {
    indiceCor = (indiceCor + 1) % cores.length;
    document.body.style.background = cores[indiceCor];
});
