// =============================================
//  Exercício 5 — Formulário de Login com Validação
// =============================================

const inEmail   = document.getElementById('inEmail');
const inSenha   = document.getElementById('inSenha');
const btnLogin  = document.getElementById('btnLogin');
const erroEmail = document.getElementById('erroEmail');
const erroSenha = document.getElementById('erroSenha');
const msgSucesso = document.getElementById('msgSucesso');

// --- Funções auxiliares ---

function marcarErro(input, msgEl) {
    input.classList.add('campo-erro');
    msgEl.style.display = 'block';
}

function limparErro(input, msgEl) {
    input.classList.remove('campo-erro');
    msgEl.style.display = 'none';
}

// Remove o erro assim que o usuário começa a corrigir o campo
inEmail.addEventListener('input', () => {
    if (inEmail.value.trim() !== '') {
        limparErro(inEmail, erroEmail);
    }
});

inSenha.addEventListener('input', () => {
    if (inSenha.value.trim() !== '') {
        limparErro(inSenha, erroSenha);
    }
});

// --- Validação no clique do botão ---

btnLogin.addEventListener('click', () => {
    const emailVazio = inEmail.value.trim() === '';
    const senhaVazia = inSenha.value.trim() === '';

    // Esconde o sucesso antes de revalidar
    msgSucesso.style.display = 'none';

    // Aplica ou remove o estado de erro em cada campo
    if (emailVazio) {
        marcarErro(inEmail, erroEmail);
    } else {
        limparErro(inEmail, erroEmail);
    }

    if (senhaVazia) {
        marcarErro(inSenha, erroSenha);
    } else {
        limparErro(inSenha, erroSenha);
    }

    // Se ambos os campos estiverem preenchidos, exibe o sucesso
    if (!emailVazio && !senhaVazia) {
        msgSucesso.style.display = 'block';
    }
});

// Permite submeter com Enter a partir de qualquer campo
[inEmail, inSenha].forEach(input => {
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            btnLogin.click();
        }
    });
});
