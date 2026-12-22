// Botão "Modelo atual / Modelo novo" para apresentar as duas versões do site.
// No modelo atual só aparece para quem abre com ?comparar no endereço.
(function () {
    const raiz = new URL('../../', document.currentScript.src);
    const novo = raiz.pathname.endsWith('/novo/');
    if (!novo && !new URLSearchParams(location.search).has('comparar')) return;

    const base = novo ? new URL('../', raiz) : raiz;
    const css = document.createElement('style');
    css.textContent = `
        .comparar { position: fixed; left: 1rem; bottom: 1rem; z-index: 90; display: flex; padding: 4px; background: #fff; border-radius: 6px; box-shadow: 0 2px 14px rgba(0, 0, 0, .45); font: 600 15px/1 system-ui, sans-serif; }
        .comparar a { display: flex; align-items: center; min-height: 44px; padding: 0 14px; border-radius: 4px; color: #1d1d1d; text-decoration: none; }
        .comparar a:hover { background: #e9e6e2; }
        .comparar a[aria-current] { background: #1d1d1d; color: #fff; }
        .comparar a:focus-visible { outline: 3px solid #cf2a20; outline-offset: 2px; }
        @media print { .comparar { display: none; } }`;
    document.head.append(css);

    const nav = document.createElement('nav');
    nav.className = 'comparar';
    nav.setAttribute('aria-label', 'Comparar modelos do site');
    [['Modelo atual', new URL('?comparar', base), !novo], ['Modelo novo', new URL('novo/', base), novo]].forEach(([texto, url, ativo]) => {
        const a = document.createElement('a');
        a.textContent = texto;
        a.href = ativo ? location.href : url.href;
        if (ativo) a.setAttribute('aria-current', 'true');
        nav.append(a);
    });
    document.body.append(nav);
})();
