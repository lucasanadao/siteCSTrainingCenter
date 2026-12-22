// Cada página é uma função que combina os módulos de partes.mjs.
import { DIAS } from './partes.mjs';

const GALERIA = [
    ['img_0366', 'Turma de jump na sala CS Box', 844], ['img_1424', 'Aluno treinando no supino articulado', 851],
    ['img_0424', 'Turma reunida na sala de aulas coletivas', 1290, 1250], ['img_2546', 'Escada e esteiras da área de aeróbicos', 844],
    ['img_0268', 'Equipe e alunos reunidos na academia', 844], ['img_1456', 'Salão de musculação com iluminação em LED', 1132],
    ['img_1699', 'Aluno treinando costas na musculação', 852], ['img_1715', 'Turma reunida na sala CS Box', 844],
    ['img_2664', 'Equipe feminina da CS no salão de musculação', 1138], ['img_1599', 'Alunos reunidos em frente à academia', 844],
    ['img_2663', 'Fachada vermelha com o letreiro CS', 1212], ['hero', 'Fachada da CS Training Center vista da rua', 1212]];

export function criarPaginas({ dados, publico, partes: P }) {
    const { site, planos, equipe, grade, modalidades } = dados;
    const e = site.endereco;
    const paginas = [];

    const cabecalho = (id, titulo, texto = '', link = '') => `
                <div class="section-header section-header--link">
                    <div><h2 class="section-title" id="${id}">${titulo}</h2>${texto ? `<p class="section-subtitle">${texto}</p>` : ''}</div>${link}
                </div>`;

    // ---------- Início ----------
    paginas.push({
        arquivo: 'index.html',
        titulo: 'CS Training Center | Academia em São Sebastião da Grama',
        descricao: 'Academia completa em São Sebastião da Grama com musculação, funcional, jump, dança, muay thai e pilates. Seu Corpo, Sua Casa.',
        scripts: ['servicos.js'],
        ld: {
            '@context': 'https://schema.org', '@type': 'HealthClub', name: site.nome, url: site.url,
            logo: site.url + 'assets/icons/logo.png', image: site.url + 'assets/images/web/og.jpg', telephone: '+55-19-98350-7646',
            address: { '@type': 'PostalAddress', streetAddress: e.rua, addressLocality: e.cidade, addressRegion: e.uf, postalCode: e.cep, addressCountry: 'BR' },
            openingHours: ['Mo-Fr 05:00-22:00', 'Sa-Su 07:00-11:00'], sameAs: [`https://www.instagram.com/${site.instagram}/`], priceRange: '$$',
        },
        corpo: r => `
        <section class="hero" aria-label="Apresentação da academia">
            <div class="hero__content container">
                <h1><img src="${r}assets/icons/slogan.webp" alt="" class="hero__slogan-img" width="1200" height="473"><span class="visually-hidden">CS Training Center: Seu Corpo, Sua Casa</span></h1>
                <p class="hero__subtitle">Estrutura de ponta, equipe dedicada e um ambiente que faz você querer voltar todos os dias.</p>
                <div class="hero__actions">
                    <a href="${P.WA_GERAL}" class="btn btn--branco" ${P.EXT}>Matricule-se agora</a>
                    <a href="${r}modalidades.html" class="btn btn--outline">Conhecer as aulas</a>
                </div>
            </div>
            <div class="hero__foto midia">${P.clipe(r, 'inicio', 'Alunos treinando com os professores da CS')}</div>
        </section>
        <div class="fatos">
            <ul class="container" role="list" aria-label="Informações rápidas">
                <li>${P.ICONES.relogio}<span><strong>${site.horarios[0].dias} ${P.hora(site.horarios[0].horas)}</strong>${site.horarios[1].dias} ${P.hora(site.horarios[1].horas)}</span></li>
                <li>${P.ICONES.pino}<span><strong>${e.cidade}, ${e.uf}</strong><a href="${P.MAPA}" ${P.EXT}>${e.rua}</a></span></li>
                <li>${P.ICONES.peso}<span><strong>Musculação por R$ 115/mês</strong><a href="${r}planos.html">Com todas as aulas, R$ 120</a></span></li>
            </ul>
        </div>

        <section class="servicos" id="servicos" aria-labelledby="servicos-titulo">
            <div class="container">${cabecalho('servicos-titulo', 'Escolha seu treino', 'Modalidades pensadas para todos os objetivos e perfis')}
            </div>
            <div class="servicos__carousel" id="servicosCarousel">
                <nav class="servicos__tabs" aria-label="Escolher modalidade">
                    ${modalidades.map(m => `<a href="#servico-${m.slug}">${m.nome}</a>`).join('\n                    ')}
                </nav>
                <ul class="servicos__track" role="list" tabindex="0" aria-label="Modalidades, use as setas do teclado para navegar">${modalidades.map(m => `
                    <li class="servico" id="servico-${m.slug}">
                        <div class="servico__media midia">${P.midia(m, r)}</div>
                        <div class="servico__info">
                            <h3>${m.nome}</h3>
                            <p>${m.resumo}</p>
                            <a href="${r}modalidades/${m.slug}.html" class="btn btn--primary">Ver ${m.nome}</a>
                        </div>
                    </li>`).join('')}
                </ul>
                <div class="servicos__controls container">
                    <button type="button" id="servicosPrev">${P.ICONES.esquerda}<span class="visually-hidden">Modalidade anterior:</span><strong></strong></button>
                    <button type="button" id="servicosNext"><span class="visually-hidden">Próxima modalidade:</span><strong></strong>${P.ICONES.direita}</button>
                </div>
                <p class="visually-hidden" id="servicosStatus" role="status"></p>
            </div>
        </section>

        <section class="planos claro" id="planos" aria-labelledby="planos-titulo">
            <div class="container">${cabecalho('planos-titulo', 'Nossos planos', 'Encontre o plano ideal para seus objetivos', `<a href="${r}planos.html" class="btn btn--outline">Comparar planos</a>`)}${P.blocoPlanos()}
            </div>
        </section>

        <section class="sobre" id="sobre" aria-labelledby="sobre-titulo">
            <div class="container sobre__grid">
                <div class="sobre__media midia midia--retrato">${P.clipe(r, 'estrutura', 'Salão da CS em movimento')}</div>
                <div class="sobre__text">
                    <h2 class="section-title" id="sobre-titulo">O jeito CS de ser</h2>
                    <p class="lead">Um ambiente irreverente, profissional e ao mesmo tempo próximo.</p>
                    <p>Aqui, não existe apenas a relação entre professor e aluno: existe conexão, acompanhamento de verdade e um sentimento de pertencimento.</p>
                    <p class="acoes"><a href="${r}academia.html" class="btn btn--primary">Conhecer a academia</a><a href="${r}equipe.html" class="btn btn--outline">Ver a equipe</a></p>
                </div>
            </div>
        </section>
${P.chamada()}`,
    });

    // ---------- Modalidades ----------
    const grupos = [...new Set(modalidades.map(m => m.grupo))];
    paginas.push({
        arquivo: 'modalidades.html', menu: 'modalidades.html', titulo: 'Modalidades',
        descricao: `${modalidades.map(m => m.nome).join(', ')}: veja como é cada aula da CS Training Center.`,
        scripts: ['filtros.js'],
        corpo: r => `${P.topo('Modalidades', 'Veja como é cada aula, quem dá e o que levar.')}
        <section class="secao" aria-label="Lista de modalidades">
            <div class="container">
                <div class="filtros" data-filtros="grupo" hidden>
                    <button type="button" aria-pressed="true" data-valor="">Todas</button>${grupos.map(g => `
                    <button type="button" aria-pressed="false" data-valor="${g}">${g}</button>`).join('')}
                </div>
                <ul class="cartoes" role="list">${modalidades.map(m => P.cartao(m, r)).join('')}
                </ul>
            </div>
        </section>
${P.chamada()}`,
    });

    modalidades.forEach((m, i) => {
        const outras = [1, 2, 3].map(n => modalidades[(i + n) % modalidades.length]);
        paginas.push({
            arquivo: `modalidades/${m.slug}.html`, menu: 'modalidades.html', titulo: m.nome, descricao: m.resumo,
            corpo: r => {
                const como = P.campo(m.comoE);
                const ficha = [
                    P.linha('Horários', P.resumoHorarios(m)), P.linha('Duração', P.campo(m.duracao)), P.linha('Professor(a)', P.campo(m.professor)),
                    P.linha('Para quem é', P.campo(m.paraQuem)), P.linha('O que levar', P.campo(m.levar)), P.linha('Planos', P.campo(m.planos)),
                ].join('\n                        ');
                return `
        <section class="hero hero--aula">
            <div class="hero__content container">
                <p class="voltar"><a href="${r}modalidades.html">${P.ICONES.esquerda}Modalidades</a></p>
                <h1 class="section-title">${m.nome}</h1>
                <p class="hero__subtitle">${m.resumo}</p>
                <div class="hero__actions">
                    <a href="${P.wa(`Olá! Quero saber mais sobre ${m.nome} na CS.`)}" class="btn btn--branco" ${P.EXT}>Perguntar no WhatsApp</a>
                </div>
            </div>
            <div class="hero__foto midia">${P.midia(m, r, true)}</div>
        </section>
        <section class="secao" aria-labelledby="como-titulo">
            <div class="container aula">
                <div class="aula__como">
                    <h2 class="section-title" id="como-titulo">${m.grupo === 'Projetos' ? 'Como funciona' : m.horarioLivre ? 'Como é o treino' : 'Como é a aula'}</h2>
                    <p class="lead">${como || m.resumo}</p>
                    <p class="acoes"><a href="${r}horarios.html" class="btn btn--outline">Ver todos os horários</a></p>
                </div>
                <dl class="ficha">
                        ${ficha}
                </dl>
            </div>
        </section>
        <section class="secao claro" aria-labelledby="outras-titulo">
            <div class="container">${cabecalho('outras-titulo', 'Veja também', '', `<a href="${r}modalidades.html" class="btn btn--outline">Todas as modalidades</a>`)}
                <ul class="cartoes" role="list">${outras.map(o => P.cartao(o, r)).join('')}
                </ul>
            </div>
        </section>
${P.chamada()}`;
            },
        });
    });

    // ---------- Horários ----------
    const nomes = Object.fromEntries(modalidades.map(m => [m.slug, m.nome]));
    const dias = [...new Set(grade.aulas.map(a => a.dia))].sort();
    const naGrade = modalidades.filter(m => grade.aulas.some(a => a.modalidade === m.slug));
    paginas.push({
        arquivo: 'horarios.html', menu: 'horarios.html', titulo: 'Horários',
        descricao: 'Horário de funcionamento e grade semanal de aulas da CS Training Center.',
        scripts: ['filtros.js'],
        corpo: r => `${P.topo('Horários', `Academia aberta:<br><strong>${P.horariosAcademia}</strong>`)}
        <section class="secao claro" aria-labelledby="grade-titulo">
            <div class="container">${cabecalho('grade-titulo', 'Grade de aulas', P.usarGrade ? 'Musculação e aeróbios ficam livres durante todo o funcionamento.' : '')}
${P.usarGrade ? `${grade.exemplo ? '                <p class="aviso"><span class="confirmar">Exemplo</span> Estes horários são inventados, só para mostrar como a grade vai funcionar.</p>\n' : ''}                <div class="filtros" data-filtros="aula" hidden>
                    <button type="button" aria-pressed="true" data-valor="">Todas</button>${naGrade.map(m => `
                    <button type="button" aria-pressed="false" data-valor="${m.slug}">${m.nome}</button>`).join('')}
                </div>
                <div class="grade" style="--dias: ${dias.length}">${dias.map(d => `
                    <section class="grade__dia" data-dia="${d}">
                        <h3>${DIAS[d]}</h3>
                        <ul role="list">${grade.aulas.filter(a => a.dia === d).map(a => `
                            <li data-aula="${a.modalidade}"><a href="${r}modalidades/${a.modalidade}.html"><span class="hora">${a.inicio}–${a.fim}</span><strong>${nomes[a.modalidade]}</strong></a></li>`).join('')}
                        </ul>
                        <p class="grade__vazio" hidden>Sem aula neste dia</p>
                    </section>`).join('')}
                </div>` : `                <p class="lead">A grade muda conforme as turmas. Chame no WhatsApp para saber os horários da semana.</p>
                <p class="acoes"><a href="${P.wa('Olá! Quais são os horários das aulas?')}" class="btn btn--primary" ${P.EXT}>Perguntar os horários</a></p>`}
            </div>
        </section>
${P.chamada()}`,
    });

    // ---------- Planos ----------
    const comp = planos.comparativo;
    const celula = v => (v === true ? `<span class="tem">${P.ICONES.sim}<span class="visually-hidden">Incluso</span></span>` : v === false ? '<span class="nao-tem">Não incluso</span>' : v || P.campo(null) || '<span class="nao-tem">Consulte</span>');
    const perguntas = planos.perguntas.map(q => [q.p, P.campo(q.r)]).filter(q => q[1]);
    paginas.push({
        arquivo: 'planos.html', menu: 'planos.html', titulo: 'Planos',
        descricao: 'Planos da CS Training Center: musculação por R$ 115, com todas as aulas por R$ 120, semestral VIP e Kids.',
        corpo: () => `${P.topo('Planos', 'Encontre o plano ideal para seus objetivos.')}
        <section class="planos claro" aria-label="Nossos planos">
            <div class="container">${P.blocoPlanos()}
            </div>
        </section>
        <section class="secao" aria-labelledby="comp-titulo">
            <div class="container">${cabecalho('comp-titulo', 'Compare lado a lado')}
                <div class="tabela" tabindex="0" role="region" aria-labelledby="comp-titulo">
                    <table>
                        <thead><tr><td></td>${comp.colunas.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
                        <tbody>${comp.linhas.map(([n, ...v]) => `
                            <tr><th scope="row">${n}</th>${v.map(x => `<td>${celula(x)}</td>`).join('')}</tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>${perguntas.length ? `
        <section class="secao claro" aria-labelledby="faq-titulo">
            <div class="container faq">
                <h2 class="section-title" id="faq-titulo">Dúvidas comuns</h2>
                <div>${perguntas.map(([q, a]) => `
                    <details><summary>${q}</summary><p>${a}</p></details>`).join('')}
                </div>
            </div>
        </section>` : ''}
${P.chamada()}`,
    });

    // ---------- A academia ----------
    const extras = site.extras.map(x => [x.titulo, P.campo(x.texto)]).filter(x => x[1]);
    paginas.push({
        arquivo: 'academia.html', menu: 'academia.html', titulo: 'A academia',
        descricao: 'Conheça a história, a estrutura e o jeito CS de ser em São Sebastião da Grama.',
        corpo: r => `
        <section class="hero hero--aula">
            <div class="hero__content container">
                <h1 class="section-title">A academia</h1>
                <p class="hero__subtitle">A CS Training Center está completando 5 anos de história em São Sebastião da Grama.</p>
            </div>
            <div class="hero__foto midia">${P.clipe(r, 'estrutura', 'Salão da CS em movimento')}</div>
        </section>
        <section class="sobre" aria-labelledby="hist-titulo">
            <div class="container sobre__grid">
                <div class="sobre__media">
                    <video id="sobreVideo" class="sobre__video" src="${r}assets/video/sobre-720.mp4" poster="${r}assets/images/web/galeria/img_2546.webp" controls playsinline preload="none" width="720" height="1280" aria-label="Vídeo de apresentação da CS Training Center"></video>
                </div>
                <div class="sobre__text">
                    <h2 class="section-title" id="hist-titulo">O padrão das grandes, no interior</h2>
                    <p class="lead">Nascemos com um propósito claro: transformar o conceito de academia na nossa cidade.</p>
                    <p>Trouxemos para o interior o padrão das grandes academias, elevando o nível de estrutura, atendimento e experiência.</p>
                    <p>Hoje, contamos com equipamentos de última geração, com marcas presentes nos melhores centros de treinamento do país. Nossa área de aeróbico é moderna e completa, com esteiras, escada Matrix e aparelhos novos, pensados para entregar performance, conforto e segurança.</p>
                    <p>Mas a CS vai além da estrutura. Construímos uma identidade própria — o jeito CS de ser. Um ambiente irreverente, profissional e ao mesmo tempo próximo. Aqui, não existe apenas a relação entre professor e aluno: existe conexão, acompanhamento de verdade e um sentimento de pertencimento.</p>
                    <ul class="sobre__numeros" role="list" aria-label="A academia em números"><li>5 anos de história</li><li>30+ aparelhos</li><li>7+ modalidades</li><li>5 professores</li></ul>
                </div>
            </div>
        </section>${extras.length ? `
        <section class="secao claro" aria-labelledby="extras-titulo">
            <div class="container extras">
                <div class="midia midia--quadrada">${P.clipe(r, 'equipe', 'Equipe multidisciplinar da CS')}</div>
                <div>
                    <h2 class="section-title" id="extras-titulo">Além do treino</h2>
                    <dl class="ficha">${extras.map(([t, x]) => P.linha(t, x)).join('')}</dl>
                </div>
            </div>
        </section>` : ''}
        <section class="galeria" id="galeria" aria-labelledby="galeria-titulo">
            <div class="container section-header galeria__topo">
                <h2 class="section-title" id="galeria-titulo">Galeria</h2>
                <div class="galeria__botoes">
                    <button type="button" id="galeriaPrev" aria-label="Fotos anteriores">${P.ICONES.esquerda}</button>
                    <button type="button" id="galeriaNext" aria-label="Próximas fotos">${P.ICONES.direita}</button>
                </div>
            </div>
            <ul class="galeria__track" id="galeriaTrack" role="list" tabindex="0" aria-label="Fotos da academia">${GALERIA.map(([f, alt, w, h = 1500]) => `
                <li><img src="${r}assets/images/web/galeria/${f}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async"></li>`).join('')}
            </ul>
        </section>
${P.chamada()}`,
    });

    // ---------- Equipe ----------
    paginas.push({
        arquivo: 'equipe.html', menu: 'equipe.html', titulo: 'Equipe',
        descricao: `Conheça os professores da CS Training Center: ${equipe.map(p => p.nome).join(', ')}.`,
        corpo: r => `${P.topo('Nossa equipe', 'Profissionais qualificados e dedicados ao seu resultado.')}
        <section class="equipe claro" aria-label="Professores">
            <div class="container">
                <ul class="equipe__grid" role="list">${equipe.map((p, i) => P.pessoa(p, r, i, true)).join('')}
                </ul>
            </div>
        </section>
${P.chamada()}`,
    });

    // ---------- Contato ----------
    const mapa = 'https://maps.google.com/maps?q=' + encodeURIComponent(`${e.rua}, ${e.bairro}, ${e.cidade}, ${e.uf}`) + '&amp;output=embed&amp;z=16';
    paginas.push({
        arquivo: 'contato.html', menu: 'contato.html', titulo: 'Contato',
        descricao: `${e.rua}, ${e.cidade}. WhatsApp ${site.telefone}.`,
        corpo: () => `${P.topo('Contato', 'Chame no WhatsApp ou venha conhecer a academia.')}
        <section class="contato" aria-label="Endereço e canais de contato">
            <div class="container contato__grid">
                <div>
                    <dl>
                        <div><dt>WhatsApp</dt><dd><a href="${P.WA_GERAL}" ${P.EXT}>${site.telefone}</a></dd></div>
                        <div><dt>Endereço</dt><dd><address>${e.rua}<br>${e.bairro}, ${e.cidade} – ${e.uf}<br>CEP ${e.cep}</address></dd></div>
                        <div><dt>Horários</dt><dd>${P.horariosAcademia}</dd></div>
                        <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/${site.instagram}/" ${P.EXT}>@${site.instagram}</a></dd></div>
                    </dl>
                    <div class="contato__acoes">
                        <a href="${P.WA_GERAL}" class="btn btn--primary" ${P.EXT}>Falar no WhatsApp</a>
                        <a href="${P.MAPA}" class="btn btn--outline" ${P.EXT}>Como chegar</a>
                    </div>
                </div>
                <div class="contato__map"><iframe src="${mapa}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" title="Mapa com a localização da CS Training Center"></iframe></div>
            </div>
        </section>`,
    });

    // ---------- Lista para a reunião (só na versão de apresentação) ----------
    if (!publico) {
        paginas.push({
            arquivo: 'pendencias.html', titulo: 'O que falta aprovar', descricao: 'Lista de informações para confirmar com a academia.',
            corpo: r => `${P.topo('O que falta aprovar', 'Lista para conferir com a academia. Dá para imprimir e anotar.', '\n                <p class="acoes"><button type="button" class="btn btn--branco" onclick="print()">Imprimir a lista</button></p>')}
        <section class="secao claro" aria-label="Pendências">
            <div class="container pendencias">${P.listarPendencias().map(g => `
                <section>
                    <h2><a href="${r}${g.link}">${g.titulo}</a></h2>
                    <ul role="list">${g.itens.map(i => `
                        <li><span class="tipo tipo--${i.tipo.toLowerCase()}">${i.tipo}</span><span><strong>${i.nome}</strong>${i.texto ? `<br>${i.texto}` : ''}</span></li>`).join('')}
                    </ul>
                </section>`).join('')}
            </div>
        </section>`,
        });
    }
    return paginas;
}
