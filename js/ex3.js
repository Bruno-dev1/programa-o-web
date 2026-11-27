
const titulo   = document.getElementById('titulo');
const btnTitulo = document.getElementById('btnTitulo');
const btnCor    = document.getElementById('btnCor');

// Lista de títulos que alternam a cada clique
const titulos = [
    'Meu título',
    'Título alterado!',
    'JavaScript é incrível',
    'Manipulando o DOM',
    'Doguinho Dev 🐾'
];

// Lista de cores de fundo que alternam a cada clique
const cores = [
    'linear-gradient(135deg, #0f172a, #1e293b)',   // original
    'linear-gradient(135deg, #1a0533, #2d1b4e)',   // roxo escuro
    'linear-gradient(135deg, #0a2416, #0f3d1e)',   // verde escuro
    'linear-gradient(135deg, #2a0a0a, #4a1515)',   // vermelho escuro
    'linear-gradient(135deg, #0a1a2a, #0c3251)'    // azul marinho
];

let indiceTitulo = 0;
let indiceCor    = 0;

btnTitulo.addEventListener('click', () => {
    indiceTitulo = (indiceTitulo + 1) % titulos.length;
    titulo.textContent = titulos[indiceTitulo];
});

btnCor.addEventListener('click', () => {
    indiceCor = (indiceCor + 1) % cores.length;
    document.body.style.background = cores[indiceCor];
});
