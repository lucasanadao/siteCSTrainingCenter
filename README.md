# CS Training Center

Site da academia CS Training Center. O GitHub Pages publica a pasta `docs/` da branch `main`.

As páginas `.html` de `docs/` são geradas. Edite os arquivos de `site/` e rode:

```
node site/build.mjs             # apresentação: mostra em amarelo o que falta aprovar
node site/build.mjs --publico   # versão final: só sai o que já está confirmado
```

**Antes de publicar na `main`, gere com `--publico`.**

## Conteúdo (`site/conteudo/`)

| Arquivo | O que tem |
|---|---|
| `modalidades/*.json` | Uma modalidade por arquivo. `"ativo": false` tira do site inteiro |
| `grade.json` | Horários das aulas (dia 1 = segunda). Troque `exemplo` para `false` quando forem reais |
| `planos.json` | Preços, comparativo e dúvidas |
| `equipe.json` | Professores |
| `site.json` | Endereço, contato, horário de funcionamento e extras |

Cada informação pode ser:

- `"texto"`: confirmada, aparece sempre
- `{ "sugestao": "texto" }`: falta aprovar, aparece marcada só na apresentação
- `null`: falta preencher

Para criar uma modalidade, copie um `.json`, mude o nome do arquivo (vira o endereço da página) e rode o build.

## Vídeo curto da aula

Grave de 6 a 10 segundos e rode:

```
python site/clipe.py video.mp4 danca --inicio 12 --duracao 7
node site/build.mjs
```

O nome (`danca`) é o do arquivo da modalidade. O clipe entra sozinho na página, no carrossel e na lista.

## Mostrar os dois modelos no site no ar

Com a `main` em outra pasta (`git worktree add ../site-main main`):

```
node site/build.mjs
node site/previa.mjs ../site-main/docs
```

Depois faça commit e push da `main`. O modelo novo fica em `/novo/` e o botão de troca aparece nele e em `/?comparar`.
