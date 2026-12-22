// Módulos reaproveitados em todas as páginas: cabeçalho, rodapé, mídia, planos, grade...

export const DIAS = [null, 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
const CURTO = [null, 'Seg.', 'Ter.', 'Qua.', 'Qui.', 'Sex.', 'Sáb.', 'Dom.'];
const EXT = 'target="_blank" rel="noopener noreferrer"';
const MENU = [['modalidades.html', 'Modalidades'], ['horarios.html', 'Horários'], ['planos.html', 'Planos'],
    ['academia.html', 'A academia'], ['equipe.html', 'Equipe'], ['contato.html', 'Contato']];

export function criarPartes({ dados, publico, existe }) {
    const { site, planos, equipe, grade, modalidades } = dados;
    const e = site.endereco;

    const icone = d => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const ICONES = {
        relogio: icone('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
        pino: icone('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
        peso: icone('<path d="M6 4v16M18 4v16M2 8h4M18 8h4M2 16h4M18 16h4M6 12h12"/>'),
        esquerda: icone('<polyline points="15 18 9 12 15 6"/>'),
        direita: icone('<polyline points="9 18 15 12 9 6"/>'),
        sim: icone('<polyline points="20 6 9 17 4 12"/>'),
    };

    // Um campo do conteúdo pode ser: "texto" (confirmado), {"sugestao": "texto"} (falta aprovar) ou null (falta preencher)
    const tag = (t = 'A confirmar') => (publico ? '' : ` <span class="confirmar">${t}</span>`);
    const campo = v => {
        if (v && typeof v === 'object') return publico ? '' : v.sugestao + tag();
        if (v) return v;
        return publico ? '' : `<span class="confirmar confirmar--vazio">Falta preencher</span>`;
    };
    const linha = (titulo, html) => (html ? `<div><dt>${titulo}</dt><dd>${html}</dd></div>` : '');

    const wa = msg => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
    const WA_GERAL = wa('Olá! Quero saber mais sobre a CS Training Center.');
    const MAPA = 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(`${e.rua}, ${e.cidade}, ${e.uf}`);
    const hora = h => `<span class="hora">${h}</span>`;
    const horariosAcademia = site.horarios.map(h => `${h.dias} ${hora(h.horas)}`).join('<br>');

    // ---------- Mídia: vídeo em loop > foto > espaço reservado ----------
    const clipe = (raiz, nome, alt) => `<video data-loop muted loop playsinline preload="none" poster="${raiz}assets/video/aulas/${nome}.jpg" src="${raiz}assets/video/aulas/${nome}.mp4" aria-label="${alt}"></video>
                <button type="button" class="pausar" aria-label="Pausar vídeo"><span aria-hidden="true"></span></button>`;
    const temClipe = nome => existe(`assets/video/aulas/${nome}.mp4`);
    function midia(m, raiz, prioridade) {
        if (temClipe(m.slug)) return clipe(raiz, m.slug, `Cenas de ${m.nome} na CS`);
        const foto = `assets/images/web/servicos/${m.slug}.webp`;
        const falta = publico ? '' : `<span class="confirmar midia__aviso">Vídeo da aula entra aqui</span>`;
        if (existe(foto)) return `<img src="${raiz}${foto}" alt="${m.fotoAlt || m.nome}" width="900" height="1000"${m.fotoFoco ? ` style="object-position: ${m.fotoFoco}"` : ''}${prioridade ? '' : ' loading="lazy"'}>${falta}`;
        return `<div class="midia__vazia">${icone(m.icone)}</div>${falta}`;
    }

    // ---------- Grade ----------
    const usarGrade = !grade.exemplo || !publico;
    function resumoHorarios(m) {
        if (m.horarioLivre) return horariosAcademia;
        if (!usarGrade) return '';
        const porHora = new Map();
        grade.aulas.filter(a => a.modalidade === m.slug).forEach(a => {
            const k = `${a.inicio}–${a.fim}`;
            porHora.set(k, [...(porHora.get(k) || []), CURTO[a.dia]]);
        });
        const txt = [...porHora].map(([h, d]) => `${d.join(', ')} ${hora(h)}`).join('<br>');
        return txt ? txt + (grade.exemplo ? tag('Exemplo') : '') : campo(null);
    }

    // ---------- Blocos ----------
    const planoLinha = p => `
                    <article class="plano">
                        <div><h3>${p.nome}</h3>${p.nota ? `<p class="nota">${p.nota}</p>` : ''}</div>
                        <p class="preco"><small>R$</small>${p.preco}<small>/mês</small></p>
                        <p>${p.texto}</p>
                        <a href="${wa(`Olá! Tenho interesse no plano ${p.nome}.`)}" class="btn btn--outline" ${EXT} aria-label="Matricule-se no plano ${p.nome}">Matricule-se</a>
                    </article>`;
    const d = planos.destaque;
    const blocoPlanos = () => `
            <div class="planos__grid">
                <article class="plano plano--destaque">
                    <p class="selo">${d.selo}</p>
                    <h3>${d.nome}</h3>
                    <p class="preco"><small>R$</small>${d.preco}<small>/mês</small></p>
                    <p class="nota">${d.nota}</p>
                    <ul role="list">${d.itens.map(i => `<li>${i}</li>`).join('')}</ul>
                    <a href="${wa(`Olá! Tenho interesse no plano ${d.nome}.`)}" class="btn btn--branco" ${EXT} aria-label="Matricule-se no plano ${d.nome}">Matricule-se</a>
                </article>
                <div class="planos__lista">${planos.outros.map(planoLinha).join('')}
                </div>
            </div>`;

    const cartao = (m, raiz) => `
                <li class="cartao" data-grupo="${m.grupo}">
                    <a href="${raiz}modalidades/${m.slug}.html">
                        <h3>${m.nome}</h3>
                        <p>${m.resumo}</p>
                    </a>
                    <div class="midia">${midia(m, raiz)}</div>
                </li>`;

    const chamada = () => {
        const exp = campo(site.aulaExperimental);
        return `
        <section class="chamada">
            <div class="container">
                <h2 class="section-title">Venha treinar com a gente</h2>
                <p>${exp || 'Chame no WhatsApp, tire suas dúvidas e combine sua primeira visita.'}</p>
                <a href="${wa('Olá! Quero agendar uma visita à CS.')}" class="btn btn--branco" ${EXT}>Agendar pelo WhatsApp</a>
            </div>
        </section>`;
    };

    const topo = (titulo, texto, extra = '') => `
        <section class="topo">
            <div class="container">
                <h1 class="section-title">${titulo}</h1>
                <p>${texto}</p>${extra}
            </div>
        </section>`;

    const pessoa = (p, raiz, i, comBio) => {
        const bio = comBio ? campo(p.bio) : '';
        return `
                <li class="professor${i === 0 ? ' professor--fundador' : ''}">
                    <div class="professor__foto"><img src="${raiz}assets/images/web/equipe/${p.foto}.webp" alt="${p.nome}" width="640" height="853" loading="lazy" style="--foco: ${p.foco}"></div>
                    <h3>${p.nome}</h3>
                    <p>${p.cargo}</p>${bio ? `<p class="professor__bio">${bio}</p>` : ''}
                </li>`;
    };

    // ---------- Pendências (lista para a reunião) ----------
    function listarPendencias() {
        const item = (nome, v) => (v === null || v === undefined ? { nome, tipo: 'Preencher', texto: '' } : v.sugestao ? { nome, tipo: 'Confirmar', texto: v.sugestao } : null);
        const grupos = modalidades.map(m => ({
            titulo: m.nome, link: `modalidades/${m.slug}.html`,
            itens: [
                item('Como é a aula', m.comoE), item('Para quem é', m.paraQuem), item('O que levar', m.levar), item('Duração', m.duracao),
                item('Professor(a)', m.professor), item('Em quais planos entra', m.planos),
                !m.horarioLivre && grade.exemplo ? { nome: 'Dias e horários', tipo: 'Preencher', texto: 'A grade mostrada é só um exemplo' } : null,
                temClipe(m.slug) ? null : { nome: 'Vídeo curto da aula', tipo: 'Gravar', texto: 'De 6 a 10 segundos, celular em pé, sem legenda' },
            ].filter(Boolean),
        }));
        grupos.push({ titulo: 'Academia', link: 'academia.html', itens: [item('Aula experimental', site.aulaExperimental), ...site.extras.map(x => item(x.titulo, x.texto))].filter(Boolean) });
        grupos.push({ titulo: 'Planos', link: 'planos.html', itens: planos.perguntas.map(q => item(q.p, q.r)).filter(Boolean) });
        grupos.push({ titulo: 'Equipe', link: 'equipe.html', itens: equipe.map(p => item(`Apresentação de ${p.nome}`, p.bio)).filter(Boolean) });
        return grupos.filter(g => g.itens.length);
    }

    // ---------- Documento ----------
    function documento({ arquivo, titulo, descricao, corpo, menu, imagem = 'assets/images/web/og.jpg', scripts = [], ld }) {
        const raiz = arquivo.includes('/') ? '../' : '';
        const url = site.url + (arquivo === 'index.html' ? '' : arquivo);
        const t = arquivo === 'index.html' ? titulo : `${titulo} | ${site.nome}`;
        const nav = MENU.map(([f, n]) => `<li><a href="${raiz}${f}" class="nav__link"${menu === f ? ` aria-current="${arquivo === f ? 'page' : 'true'}"` : ''}>${n}</a></li>`).join('\n                ');
        return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <!-- Gerado por site/build.mjs: edite os arquivos em site/, não este -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${t}</title>
    <meta name="description" content="${descricao}">
    <meta name="robots" content="${publico ? 'index, follow' : 'noindex'}">
    <meta name="theme-color" content="#141414">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${t}">
    <meta property="og:description" content="${descricao}">
    <meta property="og:image" content="${site.url}${imagem}">
    <meta property="og:url" content="${url}">
    <meta property="og:locale" content="pt_BR">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="canonical" href="${url}">
    <link rel="icon" type="image/png" href="${raiz}assets/icons/favicon.png">
    <link rel="apple-touch-icon" href="${raiz}assets/icons/favicon.png">
    <link rel="preload" as="font" type="font/woff2" href="${raiz}assets/fonts/barlow-condensed-800i.woff2" crossorigin>
    <link rel="stylesheet" href="${raiz}assets/css/style.css">
    <link rel="stylesheet" href="${raiz}assets/css/paginas.css">${ld ? `
    <script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
</head>
<body>
    <a href="#conteudo" class="skip-link">Pular para o conteúdo</a>
${publico ? '' : `    <p class="faixa-proposta">Versão de apresentação. O que está em <span class="confirmar">amarelo</span> precisa da aprovação da academia. <a href="${raiz}pendencias.html">Ver a lista completa</a></p>
`}    <header class="header">
        <nav class="nav container" aria-label="Principal">
            <a href="${raiz}index.html" class="nav__logo" aria-label="${site.nome}, início"><img src="${raiz}assets/icons/logo-claro.webp" alt="" width="600" height="300"></a>
            <button class="nav__toggle" id="navToggle" aria-label="Abrir menu de navegação" aria-expanded="false" aria-controls="navMenu"><span></span><span></span><span></span></button>
            <ul class="nav__menu" id="navMenu" role="list">
                ${nav}
                <li><a href="${WA_GERAL}" class="nav__link nav__link--cta" ${EXT}>Matricule-se</a></li>
            </ul>
        </nav>
    </header>
    <main id="conteudo">
${corpo(raiz)}
    </main>
    <footer class="footer">
        <div class="container">
            <div class="footer__grid">
                <a href="${raiz}index.html" aria-label="${site.nome}, início"><img src="${raiz}assets/icons/logo-claro.webp" alt="" width="600" height="300" loading="lazy"></a>
                <ul role="list">
                    ${MENU.map(([f, n]) => `<li><a href="${raiz}${f}">${n}</a></li>`).join('\n                    ')}
                    <li><a href="https://www.instagram.com/${site.instagram}/" ${EXT}>Instagram</a></li>
                </ul>
            </div>
            <p class="footer__legal">${e.rua}, ${e.cidade} – ${e.uf}. &copy; <span id="footerYear">2026</span> ${site.nome}.</p>
        </div>
    </footer>
    <a href="${WA_GERAL}" class="fab-whatsapp" ${EXT} aria-label="Conversar no WhatsApp"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.400 8.400 0 0 1-12.300 7.500L3 21l2-5.700A8.400 8.400 0 1 1 21 11.500z"/><path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1-1.500-2-1-1 .8a4 4 0 0 1-1.800-1.800l.8-1-1-2z"/></svg></a>
    <script src="${raiz}assets/js/main.js" defer></script>${scripts.map(s => `
    <script src="${raiz}assets/js/${s}" defer></script>`).join('')}
</body>
</html>
`;
    }

    return { EXT, ICONES, WA_GERAL, MAPA, CURTO, tag, campo, linha, wa, hora, horariosAcademia, clipe, midia, usarGrade, resumoHorarios,
        blocoPlanos, cartao, chamada, topo, pessoa, listarPendencias, documento };
}
