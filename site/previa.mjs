// Copia a versão de apresentação para <docs da main>/novo, com o botão de comparar os modelos.
//   node site/build.mjs
//   node site/previa.mjs caminho/da/main/docs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const origem = path.join(path.dirname(fileURLToPath(import.meta.url)), '../docs');
const main = path.resolve(process.argv[2] || '');
if (!process.argv[2] || main === path.resolve(origem) || !fs.existsSync(path.join(main, 'index.html'))) {
    console.error('Uso: node site/previa.mjs <pasta docs da branch main>');
    process.exit(1);
}
const { url } = JSON.parse(fs.readFileSync(path.join(origem, '../site/conteudo/site.json'), 'utf8'));
const destino = path.join(main, 'novo');
fs.rmSync(destino, { recursive: true, force: true });

for (const item of ['css', 'fonts', 'icons', 'js', 'images/web', 'video/aulas', 'video/sobre-720.mp4']) {
    fs.cpSync(path.join(origem, 'assets', item), path.join(destino, 'assets', item), {
        recursive: true, filter: f => path.basename(f) !== 'thumbs',
    });
}
fs.mkdirSync(path.join(destino, 'modalidades'), { recursive: true });
for (const pasta of ['', 'modalidades']) {
    for (const f of fs.readdirSync(path.join(origem, pasta)).filter(f => f.endsWith('.html'))) {
        const html = fs.readFileSync(path.join(origem, pasta, f), 'utf8')
            .replaceAll(url, url + 'novo/')
            .replace('</body>', `    <script src="${pasta ? '../' : ''}assets/js/comparar.js"></script>\n</body>`);
        fs.writeFileSync(path.join(destino, pasta, f), html);
    }
}

// O modelo atual só ganha uma linha: o botão, escondido de quem não usa ?comparar
fs.copyFileSync(path.join(origem, 'assets/js/comparar.js'), path.join(main, 'assets/js/comparar.js'));
const inicio = path.join(main, 'index.html');
const html = fs.readFileSync(inicio, 'utf8');
if (!html.includes('comparar.js')) {
    fs.writeFileSync(inicio, html.replace('</body>', '    <script src="assets/js/comparar.js"></script>\n</body>'));
}
console.log('Prévia pronta em', destino);
