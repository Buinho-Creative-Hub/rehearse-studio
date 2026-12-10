# REHEARSE Studio — protótipo v0.1 (9 Dez 2026)

Editor simples tipo motor de jogos para a candidatura REHEARSE (KA220-VET, AE Aljustrel coord.).
- Editar: biblioteca (Cafetaria/Armazém/Decoração) → arrastar para a cena; mover/rodar/duplicar/apagar; tornar um objeto passo da tarefa e escrever a instrução.
- Jogar: cartão com o passo, anel/brilho conforme o nível de apoio (Livre/Passo a passo/Destaque; a ajuda sobe sozinha após 2 tentativas), voz (speechSynthesis), modo calmo, varrimento com botão adaptado (Espaço/Enter; nos óculos: squeeze/gatilho), relatório no fim.
- Óculos: WebXR (immersive-vr, local-floor); o jogador fica atrás do balcão; painel de instruções em 3D; raio do comando para escolher.
- Técnica: three.js 0.170 (lib/ local), modelos Kenney Furniture Kit (CC0) guardados como JSON com o GLB em base64 e lidos com GLTFLoader.parse (o servidor de artefactos não serve .glb e a CSP bloqueia fetch de data: URIs). Cenário guardado em localStorage (`rehearse.scn.v1`) e exportável em JSON.
- Artefacto privado: https://claude.ai/artifact/23bSZ6opt2x4YQMMjLyWFE (no iframe dos artefactos a VR pode estar bloqueada; para os Quest é preciso alojar em HTTPS, ex.: GitHub Pages).

## Try it
Online: https://vr.buinho.pt (also https://buinho-creative-hub.github.io/rehearse-studio/) — open it in the Meta Quest browser and press «Entrar em VR».

3D models: Kenney Furniture Kit (CC0). Engine: three.js (MIT). Prototype by Buinho FabLab, Messejana, for the REHEARSE Erasmus+ KA220-VET proposal.

## v0.2.2 — agarrar nos óculos (10 Dez 2026)
- Agarrar com o botão lateral **ou** com o gatilho. Manter carregado = transportar e largar ao soltar; clique rápido = o objeto fica na mão até ao clique seguinte (útil com as mãos/pinça, sem comandos).
- Seleção tolerante: objeto perto da mão (25 cm) ou num cone de ~7° à volta do raio — objetos pequenos (leite, chávena) já não exigem pontaria exata.
- Retorno: o raio fica verde e o objeto brilha a verde quando se pode agarrar, com vibração curta no comando; o raio encurta até ao que aponta.
- Objetos dentro de um contentor fechado que ainda tem de ser aberto (leite no frigorífico) só se agarram depois de abrir. Num passo «tocar» num contentor (ligar o micro-ondas), apontar para ele toca-o em vez de tirar o que está lá dentro.
- Objetos fora do passo podem ser agarrados livremente e pousam onde se largam, sem contar como erro.
- Correção: a ligação «objeto dentro de contentor» (campo `in`) mantém-se no cenário.

## v0.3 — objetos 3D da turma (10 Dez 2026)
- Separador «Da turma» na biblioteca, com o botão «+ Importar 3D»: aceita OBJ, STL e GLB (Tinkercad, Blender, digitalização com o telemóvel), até 20 MB e 150 000 triângulos.
- Ao importar: nome, altura real em cm (a escala é acertada sozinha), cor para OBJ/STL sem cor, «rodar para ficar de pé» (ligado por defeito no STL, que vem com Z para cima), «pode agarrar-se» e «é um recipiente».
- Os modelos ficam no IndexedDB do navegador (o cenário em localStorage só guarda a lista). «Ficheiro → Descarregar/Copiar» inclui os modelos em base64 (`lib[].b64`), por isso o ficheiro do cenário leva tudo para outro computador ou para os óculos.
- Apagar da biblioteca (×) só é possível quando o objeto já não está na cena.
