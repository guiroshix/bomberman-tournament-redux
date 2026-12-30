# Bomberman Tournament Redux Studio

[Open Redux Studio](https://guiroshix.github.io/bomberman-tournament-redux/) · [Português](#português) · [Development](#development) · v1.0.0

**Redux** updates the Adventure mode of *Bomberman Tournament* for GBA. Run from the start, switch bombs and Karabons in the field, and track progress in the Fun Tracker. The English script was revised using the Japanese dialogue.

**Randomizer** is optional. Choose a preset to shuffle rewards, change shop stock or open up travel. Leave it off to keep the original item locations. You can still customize movement, starting gear and colors.

**AI disclosure** · I made this project just for fun. ChatGPT 6.3 Astra generated all the code in Work mode with reasoning set to Medium. I have a lot of respect for people who do ROM hacking by hand. I never meant to offend anyone or downplay their work.

## Play

1. Open [Redux Studio](https://guiroshix.github.io/bomberman-tournament-redux/) and select an unmodified 4 MiB `.gba` file. Supported games are *Bomberman Tournament* (USA/Europe) and *Bomber Man Story* (Japan).
2. Choose the game language in **Play**. The header changes the website language only. **The Brazilian Portuguese game translation is incomplete and unreviewed.**
3. Adjust the options below if you like, then return to **Play** and choose **Patch ROM**. The browser creates a new file locally and leaves your original ROM untouched.

Back up your save and start a new game for each seed. No ROM, save file or emulator is included.

| Tab | What you can do |
| --- | --- |
| Randomizer | Choose a preset, seed and rules. If you start with Pommy, his recruitment scene is skipped and Honey’s ring quest stays available. Duplicate bombs cost no gold. Optional Unpleasant Surprises automatically detonate for half a heart of damage and can kill you. |
| Inventory | Select starting items and Karabons. Select P.Animal here to start with him. |
| Extras | Adjust movement and text speed, enable the bomb workshop at other shops, or use Better P.Animal to mark a return point once recruited. Movement at 2× and retrying after death are experimental. |
| Outfit | Choose a preset or change Bomberman and bomb colors independently. |
| Spoilers | After generating a randomized ROM, inspect the route and rewards or download the spoiler log as JSON. |

**Sharing a run** — Use the setup code in **Randomizer** with the same Studio version. It includes the seed, rules, game language and outfit. Custom Louie photos stay on your device. A seed alone won’t reproduce custom colors.

**In game** — Press START for inventory, then B to save. Press SELECT on the save screen to open the Fun Tracker. The version appears there and on the title screen.

## Feedback

Open **Feedback** in Studio to report a bug, softlock or translation issue, or suggest a feature. Check [existing issues](https://github.com/guiroshix/bomberman-tournament-redux/issues) first. Including the current setup is optional. Check the preview before opening the GitHub draft. Only publish details you want to share publicly. Never attach a ROM.

## Português

O **Redux** melhora o modo Aventura de *Bomberman Tournament* para GBA. Você pode correr desde o início, trocar de bomba ou Karabon sem abrir o menu e acompanhar o progresso pelo Fun Tracker. O roteiro em inglês foi revisto com base nos diálogos japoneses.

O **Randomizer** é opcional. Ele permite embaralhar recompensas, mudar os produtos das lojas e liberar viagens. Para manter os itens nos lugares originais, deixe o Randomizer desligado. Você ainda pode ajustar a velocidade, o inventário inicial e as cores.

**Uso de IA** · Fiz este projeto só por diversão. Todo o código foi gerado pelo ChatGPT 6.3 Astra no modo Work, com esforço de raciocínio médio. Tenho muita admiração por quem faz ROM hacking à mão. A ideia nunca foi ofender ninguém ou diminuir o trabalho de quem faz isso.

### Como jogar

1. Abra o [Redux Studio](https://guiroshix.github.io/bomberman-tournament-redux/) e selecione uma ROM original de 4 MiB no formato `.gba`. O site aceita *Bomberman Tournament* (EUA/Europa) e *Bomber Man Story* (Japão).
2. Escolha o idioma do jogo em **Partida**. O seletor no topo muda apenas o idioma do site. **A tradução do jogo para PT-BR está incompleta e ainda não foi revisada.**
3. Se quiser, ajuste as opções abaixo. Volte a **Partida** e clique em **Patch ROM** ou **Aplicar patch**. O navegador gera uma cópia no seu dispositivo e mantém a ROM original intacta.

Guarde uma cópia do save e comece uma nova partida a cada seed. O projeto não inclui ROM, save nem emulador.

| Aba | O que você pode fazer |
| --- | --- |
| Randomizer | Escolher o perfil, a seed e as regras. Se começar com Pommy, o jogo pula o recrutamento e mantém a missão do anel da Honey. Bombas repetidas não custam ouro. Com Unpleasant Surprises, elas explodem sozinhas, tiram meio coração e podem matar o Bomberman. |
| Inventário | Escolher os itens e Karabons iniciais. Marque P.Animal aqui para começar com ele. |
| Extras | Ajustar a velocidade do personagem e dos textos, liberar a oficina em outras lojas ou usar Better P.Animal para marcar um ponto de retorno após recrutá-lo. A velocidade de 2× e o retorno ao morrer são experimentais. |
| Traje | Escolher uma paleta pronta ou mudar as cores do Bomberman e da bomba separadamente. |
| Spoilers | Depois de gerar uma ROM com o Randomizer, consultar a rota e as recompensas ou baixar o relatório em JSON. |

**Para compartilhar uma partida**, gere o código na aba **Randomizer** e use a mesma versão do Studio. O código guarda a seed, as regras, o idioma do jogo e o traje. As fotos personalizadas do Louie ficam no seu dispositivo. A seed sozinha não reproduz as cores personalizadas.

**No jogo**, aperte START para abrir o inventário e B para acessar a tela de salvamento. Nessa tela, aperte SELECT para abrir o Fun Tracker. A versão aparece no tracker e na tela de título.

### Feedback

Use a aba **Feedback** para relatar erros, bloqueios de progresso ou problemas de tradução e sugerir melhorias. Confira os [relatos existentes](https://github.com/guiroshix/bomberman-tournament-redux/issues) antes de abrir um novo. Se incluir a configuração atual, confira a seed e as opções na prévia. O relato fica público quando você o publica no GitHub. Nunca anexe uma ROM.

## Por onde começar no código

Para ver exemplos no jogo, abra **Partida → Ver capturas**. No computador, use as setas para navegar e Esc para fechar. As imagens mostram diferentes partidas de teste. Algumas funções dependem do perfil escolhido.

Se quiser contribuir, escolha uma mudança pequena e siga o caminho dela pelo código.

* **Mudar um texto do site** — procure a frase em `index.html` ou `settings.js` e atualize a chave correspondente em `locales.js`. Em **Ver capturas**, os dois idiomas ficam juntos no HTML, em elementos com o atributo `lang`.
* **Adicionar uma opção** — comece em `settings.js`. Veja como `options()` coleta os valores e como `cfg()` e `loadCfg()` gravam e leem o código de configuração. A posição de cada campo importa para quem já compartilhou uma seed.
* **Entender uma partida** — siga o botão de aplicar em `patcher.js`. A função `patch()` em `bps.js` cria a base de 8 MiB. Em `randomizer.js`, `generate()` altera essa cópia e retorna o registro da partida. A função `decorate()` em `photos.js` aplica os gráficos antes da verificação final.
* **Investigar um bloqueio** — em `solver.js`, `explore()` encontra as salas, `solveRun()` simula a obtenção das recompensas e `verifyRun()` compara dados do registro com os bytes da ROM. Para testar uma hipótese, veja como `test-progression.cjs` remove uma ação de cada vez. Bloquear a entrada de uma arena obrigatória precisa impedir o final previsto.
* **Ler endereços** — em `generate()`, `b` representa os bytes da ROM e `o` contém as opções. Os endereços do arquivo começam em zero. Um ponteiro de ROM do GBA como `0x08486000` aponta para o deslocamento `0x486000` no arquivo. Use `ptr()` e `link()` para ler e gravar esses ponteiros.

Para servir o site localmente, rode `python3 -m http.server 8080` na raiz. Para testar, rode `node test-progression.cjs /caminho/jogo.gba 12` com uma ROM original fora do repositório. Antes de alterar a lógica de sorteio, guarde as opções e a seed de um caso conhecido para comparar o resultado.

Os blocos longos de dados incluem imagens, patches BPS e rotinas já compiladas para o GBA. O repositório público permite modificar o site e o gerador. Ele ainda não contém a cadeia de ferramentas e os fontes necessários para recompilar todas as rotinas do jogo.

## Development

For a small first change, trace **Play → View screenshots** from `index.html` to `initGallery()` in `patcher.js`. For gameplay changes, follow `options()` → `generate()` → `solveRun()` → `verifyRun()`. The first two operate on the chosen settings and the expanded ROM. The last two model progression and verify the output. Use the same seed and options when comparing results.

Run `python3 -m http.server 8080` from the repository root and open [localhost:8080](http://localhost:8080/). The website needs no build step. Run `python3 offline.py` to generate a standalone HTML file.

| Files | Role |
| --- | --- |
| `patcher.js` | File selection, validation, screenshots and download |
| `bps.js` | Standalone BPS decoder and CRC checks used by the site and tests |
| `patch-data.js`, `assets.js` | Base patches and compiled hooks |
| `randomizer.js`, `market.js` | Seed generation, game patches, shop icons and prices |
| `solver.js` | Progression model and checks on generated data |
| `settings.js`, `outfit.js`, `photos.js`, `studio.js` | Settings, sharing, colors and image conversion |
| `locales.js`, `language.js` | Website translations |

The solver infers some room connections and does not simulate every puzzle, collision or fight. A modeled route still needs playtesting. The repository contains the web patcher and randomizer. The separate GBA toolchain used to compile the binary patches is outside its scope.

### 1.0.0 • Redux Studio

The solver now treats the four boss fights and medal awards as one-way events. After the award the game sends you outside. The spoiler log separates eight reverse directions from nine paths that were opened from the far side. The route planner also avoids the westbound ice crossing in Plasma (`9:92 → 9:91`), which was confirmed only with internal doors unlocked. The standard goal requires all four medals even when Pommy can reach Fantasy early.

**Verification** · On the USA/Europe base ROM, 5,000 seeds per language passed the progression model. The regression suite also cuts each boss entrance and each medal path individually, checks that the goal becomes unreachable and tests the tracker version field for corruption. The title and tracker show v1.0.0 on mGBA, gpSP, VBA-M and VBA Next. These are separate checks. A complete unassisted run from a new save remains unverified, as does this test matrix on the Japanese base ROM.

**Em português** · Depois de receber cada medalha, você volta para fora da base. Por isso, o solver deixou de contar com oito caminhos de volta pelas arenas e salas de medalha. O spoiler log mostra esses caminhos separadamente. Em Plasma, só confirmei a volta pelo gelo (`9:92 → 9:91`) com as portas internas liberadas. A rota sugerida dispensa essa passagem em todos os modos. Mesmo com o teleporte antecipado para Fantasy, o objetivo padrão continua sendo reunir as quatro medalhas.

**Testes** · Na ROM americana/europeia, 5 mil seeds por idioma passaram pelo modelo de progressão. A suíte também bloqueia cada entrada de chefe e cada acesso à medalha, um de cada vez, para conferir se o solver detecta o bloqueio. O título e o tracker mostram a versão correta nos quatro núcleos listados abaixo. Ainda falta validar uma campanha completa desde um save novo sem assistência e repetir essa bateria na ROM japonesa.

### 0.9.17 • Return paths and GBA colors

Nine more routes were tested in mGBA with a prepared loadout. In each case we opened the passage from the far side, walked through it and walked back. The solver excludes these returns when finding a room for the first time. Eight directions still need testing with internal doors unlocked, nine with normal internal doors. The spoiler log lists them separately.

The title screen, field, pause menu, save menu and Fun Tracker were checked at 240 × 160 on the English Alpha seed with four Libretro cores. The tracker now uses the same version number as the title and lighter secondary text. No LCD filter is baked into the ROM.

| Core | Display settings checked |
| --- | --- |
| mGBA 0.11-199-0756cfb | Color Correction off and GBA |
| gpSP v1.1.0-a9e1ace | Color Correction disabled and enabled |
| VBA-M 2.1.3 115defb | LCD Color Filter disabled and enabled |
| VBA Next v1.0.2 | Default output |

**Em português** — O solver separa nove retornos que exigiram abrir a passagem pelo outro lado durante os testes. Para ver uma simulação das cores do portátil, experimente o núcleo mGBA com *Color Correction* em *GBA*. Deixe outros filtros de cor desligados para evitar aplicar a correção duas vezes. As capturas foram feitas em emuladores. Ainda falta comparar com uma tela física e concluir uma campanha do início ao fim.

### 0.9.16 playtest notes

The spoiler log now separates unverified crossings on the route to the ending, chest detours and directions outside the listed routes. Room numbers use map:room. One direction never certifies the reverse. The search prefers routes with fewer unverified crossings, then shorter routes.

In isolated mGBA tests, four of the 22 previously unverified directions were crossed with both original and unlocked internal doors. A fifth was crossed with internal doors unlocked. The remaining directions are still listed in the log. These tests used prepared rooms and equipment. Combat tests included health refills and reached all four medals and the credits. A full campaign from a clean save is still needed.

**Em português** — O spoiler log separa as passagens pendentes no caminho do final, nos desvios para baús e fora das rotas indicadas. A seta indica o sentido testado. Das 22 pendências anteriores, quatro foram verificadas nos dois modos de portas internas e uma quinta com as portas liberadas. Os testes usaram salas e equipamentos preparados. Os combates tiveram reposição de vida. Ainda falta validar campanhas completas com um save novo.

### Progression tests

Run `node test-progression.cjs /path/to/game.gba 12` for a quick check. Omit the last argument to generate 5,000 distinct seeds per language (EN and PT). The first 12 seeds per language also test 18 deliberate roadblocks each, including missing medals and a closed final arena. It also checks directional paths and deliberately corrupts copies of shop, warp, event and item data to verify that generation fails safely. The script reads your ROM locally and writes no game files.

For GitHub Pages, choose **Settings → Pages → Deploy from a branch → main → / (root)**. Keep personal game files outside the repository.

## Credits

Project by [Guiroshix](https://github.com/guiroshix). Bomberman and related marks belong to their respective owners. Bomb icon by [OpenMoji](https://openmoji.org/data/color/svg/1F4A3.svg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
