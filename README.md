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

## v0.4 — situações e biblioteca alargada (12 Dez 2026)
- Botão **«Situações»**: 7 pontos de partida, cada um com a sua cena e tarefa, e as alterações guardadas por situação neste navegador (`rehearse.sit.<id>`). «Ficheiro → Voltar ao exemplo» repõe a situação em uso. Os objetos da turma passam de uma situação para a outra.
  1. Cafetaria da escola · Abrir o balcão (6 passos, a de sempre)
  2. Cozinha de casa · Fazer uma sandes (9) — pão, queijo e tomate empilham-se no prato e vão juntos para a mesa
  3. Cozinha · Sai fumo do fogão (5) — fumo e vapor que param quando o aluno desliga o fogão; tapar, exaustor, afastar o pano, pedir ajuda
  4. Depois do lanche · Arrumar a cozinha (8)
  5. Lavandaria · Pôr a roupa a lavar (7) — separar brancos/cor, abrir, encher, detergente, fechar, ligar
  6. Mercearia · Fazer as compras (6) — lista, cesto, caixa, multibanco
  7. Casa de banho · Lavar as mãos (5)
- **Biblioteca** de ~45 para ~180 objetos em 8 separadores (Cozinha, Comida, Utensílios, Lavandaria e WC, Quarto e sala, Loja e armazém, Decoração, Da turma): Kenney Furniture Kit completo + Kenney Food Kit 2.0 (CC0; prefixo `f_`, tamanho real acertado por `FOODL`) + objetos simples feitos em código (roupa, cestos, detergente, lista, multibanco, telemóvel, pano, sabonete…).
- Nova ação **«Fechar»** (frigorífico, máquina de lavar). Portas: nos frigoríficos altos abre a porta do frigorífico, não a do congelador.
- **Efeitos** no Inspetor: vapor (a ferver) ou fumo (a queimar) num objeto, e qual o objeto que o aluno tem de usar para o efeito parar.
- Pousar coisas: empilham-se (sandes) e o que está dentro/em cima viaja com o recipiente (cesto, prato); tampas ficam por cima; recipientes que se agarram (cestos, panelas, saco) aceitam objetos também na VR livre.
- `_build/build_models.py` converte os GLB da Kenney em `models/*.json` e embute a textura do Food Kit (que vem num PNG à parte). Fonte usada: cópia CC0 dos kits em `biligsoft/free-rehab-hub` (o kenney.nl não está acessível a partir da sessão).

## v0.5 — aparelhos que funcionam e queda suave (12 Dez 2026)
- Tocar num aparelho (num passo «Tocar») liga-o ou desliga-o, com animação e som suave (sem som se a voz estiver desligada; mais baixo no modo calmo):
  torneira (água a correr: lava-loiça e lavatórios), micro-ondas (luz e prato a rodar, 5 s, «ding»), máquina de café (café a cair, 4 s), placa/fogão (bicos acesos), máquina de lavar/secar (tambor a rodar e a vibrar), exaustor (luz), liquidificadora (vibra, 3 s), torradeira (resistências acesas, 4 s).
- Inspetor: «Começa a funcionar (ligado)» para aparelhos que já estão ligados no início (ex.: a placa na situação do fumo).
- Gravidade mais lenta: na VR, o que se larga cai até ao sítio com um terço da gravidade e um pequeno ressalto; no ecrã, os objetos deslizam num arco até ao destino. Modo calmo: mais devagar e sem ressalto.

## v0.6 — onde vai ficar o que tenho na mão (12 Dez 2026)
- Enquanto se segura um objeto (óculos), aparece em tempo real o sítio exato onde vai ficar se for largado: uma cópia transparente do objeto («fantasma»), um anel na superfície, uma linha da mão até lá e a caixa do destino demarcada.
- Verde quando é o sítio certo do passo (níveis «Passo a passo» e «Destaque»); azul-claro para qualquer outro sítio. No nível «Livre» é sempre azul, para não dar a resposta.
- No ecrã: depois de escolher o objeto, passar o rato por cima de um destino mostra o mesmo fantasma e a caixa.
- A pré-visualização usa exatamente a mesma regra que a largada (`planDrop` + `placeSpot` + `surfaceAt`), por isso o que se vê é o que acontece.
- Editor (v0.7): ao arrastar um objeto com «Pousar na superfície» ligado, o anel, a linha e o fantasma mostram sempre, em tempo real, onde ele vai cair quando se larga.
