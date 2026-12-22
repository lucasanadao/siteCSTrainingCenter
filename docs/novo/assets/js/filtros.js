// Filtros das páginas Modalidades e Horários. Sem JS, tudo aparece.
(function () {
    document.querySelectorAll('.filtros').forEach(caixa => {
        const chave = caixa.dataset.filtros;
        const itens = document.querySelectorAll('[data-' + chave + ']');
        const botoes = Array.from(caixa.querySelectorAll('button'));
        caixa.hidden = false;
        botoes.forEach(b => b.addEventListener('click', () => {
            botoes.forEach(o => o.setAttribute('aria-pressed', o === b));
            itens.forEach(i => { i.hidden = Boolean(b.dataset.valor) && i.dataset[chave] !== b.dataset.valor; });
            document.querySelectorAll('.grade__dia').forEach(d => {
                d.querySelector('.grade__vazio').hidden = Boolean(d.querySelector('li:not([hidden])'));
            });
        }));
    });

    const hoje = document.querySelector('.grade__dia[data-dia="' + (new Date().getDay() || 7) + '"]');
    if (hoje) {
        hoje.classList.add('grade__dia--hoje');
        hoje.querySelector('h3').append(' (hoje)');
    }
})();
