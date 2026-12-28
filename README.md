# Bomberman Tournament Redux Studio
 
[Open Redux Studio](https://guiroshix.github.io/bomberman-tournament-redux/)

Fan-made browser patcher and randomizer for the GBA adventure. The interface and the game each have their own English / Brazilian Portuguese selector. All ROM processing runs locally. No ROM, save, uploaded photo or emulator is bundled.

## v0.9.14 · AI disclosure / Uso de IA

I’m Guiroshix. AI generated all the code for this project in ChatGPT 6.3 Astra’s Work mode, with reasoning effort set to Medium. I didn’t write a single line of code. I started this project for education, ROM hacking research, development and entertainment. If you’re uncomfortable with AI, feel free to skip it.

Eu sou o Guiroshix. Todo o código deste projeto foi gerado por IA no modo Work do ChatGPT 6.3 Astra, com esforço de raciocínio médio. Não escrevi nenhuma linha do código. Criei o projeto para fins de ensino, pesquisa em ROM hacking, desenvolvimento e entretenimento. Se o uso de IA te incomoda, fique à vontade para não jogar.

The title screen and Fun Tracker show v0.9.14. Better P.Animal now changes the ability independently of Starting Inventory. Select P.Animal there to start with him. Extras has walking and running multipliers up to 2× (experimental). Randomizer seeds that start with Pommy skip his recruitment while preserving Honey's quest. Duplicate bomb purchases cost no gold. Optional Unpleasant Surprises inflict half a heart of nonlethal damage instead.

The Fun Tracker shows the version. Press SELECT on the in-game save screen.

## Play

Use a clean 4 MiB copy of Bomberman Tournament (USA/Europe) or Bomber Man Story (Japan). Select your game language, set up Redux and the optional Randomizer, then choose Patch ROM. Keep a backup of your save. Use a new save for a new seed.

The two color buttons under Outfit roll independent custom colors. Share the setup code to reproduce the exact palette. The seed alone does not contain these manual overrides. Randomize both keeps the original paired roll. The site language is stored locally, outside the setup code.

## Development

Serve the repository with `python3 -m http.server 8080` and open `http://localhost:8080/`. No build step or external dependencies are required for the website. To generate the single-file offline version, run `python3 offline.py`.

- `randomizer.js` generates the run and applies patches. `market.js` draws shop icons and prices.
- `solver.js` models progression and checks the generated data. Some room connections are inferred. This is not a simulation of every puzzle, collision or fight.
- `settings.js`, `outfit.js`, `photos.js` and `studio.js` cover the UI, shared settings, cosmetics and photo conversion.
- `locales.js` and `language.js` translate the interface. Exported spoiler JSON keeps the generator's existing format and internal labels.
- `patcher.js`, `patch-data.js` and `assets.js` apply the existing 0.9.12 base patches and compiled hooks. This repository contains the web randomizer source. The separate GBA toolchain used to create the binary patches is outside its scope.

For GitHub Pages choose Settings → Pages → Deploy from a branch → main → / (root). Keep all personal game files outside the project.

## Português

Escolha PT-BR ou English no cabeçalho. O idioma do jogo fica em Partida. Em Traje, os sorteios independentes criam cores personalizadas. Para repetir a combinação em outro dispositivo, compartilhe o código da partida. A ROM permanece no navegador.

Projeto de fãs de Guiroshix. Bomberman and related marks belong to their respective owners. Bomb icon by [OpenMoji](https://openmoji.org/data/color/svg/1F4A3.svg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
