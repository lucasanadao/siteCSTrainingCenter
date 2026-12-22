// Carrossel de serviços. Sem JS, a trilha continua rolável e as abas funcionam como âncoras.
(function () {
    const root = document.getElementById('servicosCarousel');
    if (!root) return;

    const track  = root.querySelector('.servicos__track');
    const slides = Array.from(track.children);
    const nav    = root.querySelector('.servicos__tabs');
    const tabs   = Array.from(nav.querySelectorAll('a'));
    const prev   = document.getElementById('servicosPrev');
    const next   = document.getElementById('servicosNext');
    const status = document.getElementById('servicosStatus');
    const names  = tabs.map(t => t.textContent.trim());
    const total  = slides.length;
    const calm   = window.matchMedia('(prefers-reduced-motion: reduce)');

    let current = -1;
    let travelling = false;
    let settleTimer;
    let ticking = false;

    const wrap     = i => (i + total) % total;
    const behavior = () => (calm.matches ? 'auto' : 'smooth');

    // Centraliza só na horizontal, para nunca mover a página na vertical
    function center(box, el, mode) {
        const b = box.getBoundingClientRect();
        const e = el.getBoundingClientRect();
        box.scrollBy({ left: e.left + e.width / 2 - (b.left + b.width / 2), behavior: mode });
    }

    function paint(i, mode) {
        if (i === current) return;
        current = i;
        slides.forEach((s, n) => s.classList.toggle('is-active', n === i));
        tabs.forEach((t, n) => {
            if (n === i) t.setAttribute('aria-current', 'true');
            else t.removeAttribute('aria-current');
        });
        prev.querySelector('strong').textContent = names[wrap(i - 1)];
        next.querySelector('strong').textContent = names[wrap(i + 1)];
        center(nav, tabs[i], mode || behavior());
    }

    function goTo(i, mode) {
        const m = mode || behavior();
        i = wrap(i);
        travelling = true;
        clearTimeout(settleTimer);
        settleTimer = setTimeout(land, 1500);
        paint(i, m);
        center(track, slides[i], m);
        status.textContent = names[i] + ', serviço ' + (i + 1) + ' de ' + total;
    }

    function nearest() {
        const b = track.getBoundingClientRect();
        const mid = b.left + b.width / 2;
        let best = 0;
        let bestDist = Infinity;
        slides.forEach((s, i) => {
            const r = s.getBoundingClientRect();
            const d = Math.abs(r.left + r.width / 2 - mid);
            if (d < bestDist) { bestDist = d; best = i; }
        });
        return best;
    }

    // Garante que o slide central e a aba marcada terminem iguais, mesmo com cliques
    // seguidos ou em navegadores sem scrollend
    function land() {
        travelling = false;
        if (nearest() !== current) center(track, slides[current], 'auto');
    }

    function release() {
        clearTimeout(settleTimer);
        travelling = false;
    }

    track.addEventListener('scroll', () => {
        if (travelling || ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            ticking = false;
            if (!travelling) paint(nearest());
        });
    }, { passive: true });
    track.addEventListener('scrollend', () => {
        const i = nearest();
        // scrollend de uma animação interrompida: a nova ainda está a caminho
        if (travelling && i !== current) return;
        release();
        paint(i);
    });
    // O toque do usuário sempre interrompe a animação
    ['touchstart', 'wheel'].forEach(ev => track.addEventListener(ev, release, { passive: true }));

    tabs.forEach((t, i) => t.addEventListener('click', e => {
        e.preventDefault();
        goTo(i);
        history.replaceState(null, '', t.hash);
    }));
    prev.addEventListener('click', () => goTo(current - 1));
    next.addEventListener('click', () => goTo(current + 1));

    // Clicar em um serviço que aparece na lateral traz ele para o centro
    slides.forEach((s, i) => s.addEventListener('click', e => {
        if (i === current) return;
        e.preventDefault();
        goTo(i);
    }));

    track.addEventListener('keydown', e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        goTo(current + (e.key === 'ArrowRight' ? 1 : -1));
    });

    window.addEventListener('resize', () => goTo(current, 'auto'));

    root.classList.add('is-ready');
    const fromHash = slides.findIndex(s => '#' + s.id === location.hash);
    if (fromHash > 0) goTo(fromHash, 'auto');
    else paint(0, 'auto');
})();
