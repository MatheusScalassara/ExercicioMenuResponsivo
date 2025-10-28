document.addEventListener("DOMContentLoaded", () => {
    const alterarTema = document.getElementById('alterar-tema');
    const corpo = document.body;
    const icone = alterarTema.querySelector('i');

    function aplicarTema(ehEscuro) {
        if (ehEscuro) {
            corpo.classList.remove('tema-claro');
            corpo.classList.add('tema-escuro');
            icone.classList.remove('fa-moon');
            icone.classList.add('fa-sun');
            localStorage.setItem('tema', 'escuro');
        } else {
            corpo.classList.remove('tema-escuro');
            corpo.classList.add('tema-claro');
            icone.classList.remove('fa-sun');
            icone.classList.add('fa-moon');
            localStorage.setItem('tema', 'claro');
        }
    }

    const temaSalvo = localStorage.getItem('tema');

    if (temaSalvo === 'escuro') {
        aplicarTema(true);
    } else {
        aplicarTema(false);
    }

    alterarTema.addEventListener('click', () => {
        const ehEscuro = corpo.classList.contains('tema-escuro');
        aplicarTema(!ehEscuro);
    });
});
