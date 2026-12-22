(function () {
    // Menu no celular
    const toggle = document.getElementById('navToggle');
    const menu   = document.getElementById('navMenu');

    function setMenu(open) {
        menu.classList.toggle('nav__menu--open', open);
        toggle.classList.toggle('nav__toggle--open', open);
        toggle.setAttribute('aria-expanded', open);
        toggle.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
        document.body.style.overflow = open ? 'hidden' : '';
    }

    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('nav__menu--open')));
    document.querySelectorAll('.nav__link').forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu.classList.contains('nav__menu--open')) {
            setMenu(false);
            toggle.focus();
        }
    });
    // Se a tela crescer com o menu aberto (ex.: girar o tablet), libera a rolagem
    window.matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

    // Ano do rodapé
    const yearEl = document.getElementById('footerYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Clipes das aulas: tocam quando aparecem na tela e param quando saem.
    // Com "reduzir movimento" ou economia de dados ligada, só tocam se a pessoa pedir.
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        || Boolean(navigator.connection && navigator.connection.saveData);
    const clipes = new IntersectionObserver((entries) => {
        entries.forEach(({ target: v, isIntersecting }) => {
            if (!isIntersecting) v.pause();
            else if (v.dataset.parado !== 'sim') v.play().catch(() => {});
        });
    }, { threshold: 0.3 });
    document.querySelectorAll('video[data-loop]').forEach(v => {
        const botao = v.parentElement.querySelector('.pausar');
        const pintar = () => {
            const parado = v.dataset.parado === 'sim';
            botao.classList.toggle('parado', parado);
            botao.setAttribute('aria-label', parado ? 'Tocar vídeo' : 'Pausar vídeo');
        };
        if (calmo) v.dataset.parado = 'sim';
        pintar();
        botao.addEventListener('click', (e) => {
            e.stopPropagation();
            const tocar = v.dataset.parado === 'sim';
            v.dataset.parado = tocar ? 'nao' : 'sim';
            if (tocar) v.play().catch(() => {});
            else v.pause();
            pintar();
        });
        clipes.observe(v);
    });

    // WhatsApp flutuante só depois do topo
    const fab = document.querySelector('.fab-whatsapp');
    const topo = new Set();
    const topObserver = new IntersectionObserver((entries) => {
        entries.forEach(e => (e.isIntersecting ? topo.add(e.target) : topo.delete(e.target)));
        fab.classList.toggle('fab-whatsapp--oculto', topo.size > 0);
    });
    document.querySelectorAll('.hero, .topo, .fatos').forEach(el => topObserver.observe(el));

    // Galeria: os botões avançam quase uma tela de fotos
    const track = document.getElementById('galeriaTrack');
    if (!track) return;
    const calm  = window.matchMedia('(prefers-reduced-motion: reduce)');
    const move  = dir => track.scrollBy({ left: dir * track.clientWidth * .8, behavior: calm.matches ? 'auto' : 'smooth' });
    document.getElementById('galeriaPrev').addEventListener('click', () => move(-1));
    document.getElementById('galeriaNext').addEventListener('click', () => move(1));
})();
