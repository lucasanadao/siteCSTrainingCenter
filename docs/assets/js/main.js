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

    // Marca no menu a seção que está na tela
    const navLinks = new Map(
        Array.from(document.querySelectorAll('.nav__link[href^="#"]')).map(a => [a.hash.slice(1), a])
    );
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const link = navLinks.get(entry.target.id);
            if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    }, { rootMargin: '-45% 0px -55% 0px' });
    navLinks.forEach((_, id) => sectionObserver.observe(document.getElementById(id)));

    // Footer year
    const yearEl = document.getElementById('footerYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Sobre video: play when visible, pause when not
    const sobreVideo  = document.getElementById('sobreVideo');
    const sobreToggle = document.getElementById('sobreVideoToggle');

    if (sobreVideo) {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            || Boolean(navigator.connection && navigator.connection.saveData);

        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !reduceMotion) {
                    const p = sobreVideo.play();
                    if (p && typeof p.catch === 'function') p.catch(() => {});
                } else {
                    sobreVideo.pause();
                }
            });
        }, { threshold: 0.35 });
        videoObserver.observe(sobreVideo);

        if (sobreToggle) {
            sobreToggle.addEventListener('click', () => {
                sobreVideo.muted = !sobreVideo.muted;
                const unmuted = !sobreVideo.muted;
                sobreToggle.setAttribute('aria-pressed', unmuted);
                sobreToggle.setAttribute('aria-label', unmuted ? 'Silenciar vídeo' : 'Ativar som do vídeo');
                sobreToggle.classList.toggle('sobre__video-toggle--on', unmuted);
                if (unmuted) {
                    const p = sobreVideo.play();
                    if (p && typeof p.catch === 'function') p.catch(() => {});
                }
            });
        }
    }

    // WhatsApp flutuante só depois do topo
    const fab = document.querySelector('.fab-whatsapp');
    const topo = new Set();
    const topObserver = new IntersectionObserver((entries) => {
        entries.forEach(e => (e.isIntersecting ? topo.add(e.target) : topo.delete(e.target)));
        fab.classList.toggle('fab-whatsapp--oculto', topo.size > 0);
    });
    document.querySelectorAll('.hero, .fatos').forEach(el => topObserver.observe(el));

    // Galeria: os botões avançam quase uma tela de fotos
    const track = document.getElementById('galeriaTrack');
    const calm  = window.matchMedia('(prefers-reduced-motion: reduce)');
    const move  = dir => track.scrollBy({ left: dir * track.clientWidth * .8, behavior: calm.matches ? 'auto' : 'smooth' });
    document.getElementById('galeriaPrev').addEventListener('click', () => move(-1));
    document.getElementById('galeriaNext').addEventListener('click', () => move(1));
})();
