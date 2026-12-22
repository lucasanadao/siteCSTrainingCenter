// Monta o site em docs/ a partir de site/conteudo. Sem dependências.
//   node site/build.mjs             versão de apresentação (mostra em amarelo o que falta aprovar)
//   node site/build.mjs --publico   versão final (só sai o que já está confirmado)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { criarPartes } from './partes.mjs';
import { criarPaginas } from './paginas.mjs';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const saida = path.join(aqui, '../docs');
const publico = process.argv.includes('--publico');

const ler = f => JSON.parse(fs.readFileSync(path.join(aqui, 'conteudo', f), 'utf8'));
const existe = f => fs.existsSync(path.join(saida, f));

const modalidades = fs.readdirSync(path.join(aqui, 'conteudo/modalidades'))
    .filter(f => f.endsWith('.json'))
    .map(f => ({ slug: f.replace('.json', ''), ...ler('modalidades/' + f) }))
    .filter(m => m.ativo)
    .sort((a, b) => a.ordem - b.ordem);

const grade = ler('grade.json');
const slugs = new Set(modalidades.map(m => m.slug));
grade.aulas = grade.aulas
    .filter(a => slugs.has(a.modalidade))
    .sort((a, b) => a.dia - b.dia || a.inicio.localeCompare(b.inicio));

const dados = { site: ler('site.json'), planos: ler('planos.json'), equipe: ler('equipe.json').pessoas, grade, modalidades };
const partes = criarPartes({ dados, publico, existe });
const paginas = criarPaginas({ dados, publico, partes });

// Só apaga páginas que este script gera
const pasta = path.join(saida, 'modalidades');
fs.mkdirSync(pasta, { recursive: true });
fs.readdirSync(pasta).filter(f => f.endsWith('.html')).forEach(f => fs.unlinkSync(path.join(pasta, f)));
if (publico) fs.rmSync(path.join(saida, 'pendencias.html'), { force: true });

for (const p of paginas) fs.writeFileSync(path.join(saida, p.arquivo), partes.documento(p));
console.log(`${paginas.length} páginas (${publico ? 'público' : 'apresentação'}), ${partes.listarPendencias().reduce((n, g) => n + g.itens.length, 0)} itens pendentes`);
