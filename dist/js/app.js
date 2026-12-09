const btnMenu = document.getElementById('btn-menu');
const sidebar = document.getElementById('side-bar');
const overlay = document.getElementById('overlay');

// Função para o side bar aparecer ao clicar no hamburguer button
function toggleMenu() {
    sidebar.classList.toggle('-translate-x-full');
    overlay.classList.toggle('hidden');
}

btnMenu.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

// Perimitir a inserção somente de numeros na aba valor do fomulario
const campoValor = document.getElementById('valor');

const formatoEmEdicao = /^[0-9]*(,[0-9]{0,2})?$/;

campoValor.addEventListener('beforeinput', (evento) => {
    if (!evento.inputType.startsWith('insert') || evento.data == null) {
        return;
    }

    const inicio = campoValor.selectionStart;
    const fim = campoValor.selectionEnd;
    const proximoValor =
        campoValor.value.slice(0, inicio) +
        evento.data +
        campoValor.value.slice(fim);

    if (!formatoEmEdicao.test(proximoValor)) {
        evento.preventDefault();
    }
});

let ultimoValorValido = '';

campoValor.addEventListener('input', () => {
    if (formatoEmEdicao.test(campoValor.value)) {
        ultimoValorValido = campoValor.value;
    } else {
        campoValor.value = ultimoValorValido;
    }
});