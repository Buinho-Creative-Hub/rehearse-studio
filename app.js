import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OBJLoader} from 'three/addons/loaders/OBJLoader.js';
import {STLLoader} from 'three/addons/loaders/STLLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {TransformControls} from 'three/addons/controls/TransformControls.js';

{
/* ---------- text ---------- */
const T={
 pt:{edit:'Editar',play:'Jogar',calm:'Modo calmo',vr:'Entrar nos óculos',file:'Ficheiro',library:'Biblioteca',libHint:'Arrasta um objeto para a cena, ou clica para o pôr no centro.',move:'Mover',rotate:'Rodar',dup:'Duplicar',del:'Apagar',cam:'Vista do aluno',snap:'Pousar na superfície',camE:'Vista do editor',inspector:'Inspetor',selected:'Objeto selecionado',selNone:'Clica num objeto da cena.',addStep:'+ Tornar passo da tarefa',isStep:'É o passo {n} da tarefa',instr:'Instrução (o que o aluno ouve e lê)',support:'Nível de apoio',lv0:'Livre',lv1:'Passo a passo',lv2:'Destaque',lvH0:'Só a instrução. O aluno procura sozinho.',lvH1:'Instrução e um anel no chão à volta do objeto certo.',lvH2:'Instrução, anel e o objeto a brilhar. Depois de 2 tentativas, a ajuda aumenta sozinha.',access:'Acesso',voice:'Ler as instruções em voz alta',scan:'Botão adaptado (varrimento)',calmL:'Modo calmo',task:'Tarefa',taskHint:'clica no texto de um passo para o mudar · para um passo novo: clica num objeto da cena e depois em «Tornar passo da tarefa»',noSteps:'Ainda não há passos. Seleciona um objeto e carrega em «Tornar passo da tarefa».',stepOf:'PASSO {n} DE {m}',well:'Muito bem!',again:'Quase. Tenta outra vez.',done:'Tarefa concluída',doneF:'{m} passos em {s} s · {e} tentativas a mais',restart:'Repetir',back:'Voltar ao editor',swHint:'Espaço: passar ao objeto seguinte · Enter: escolher',loading:'A carregar a cena…',fileHelp:'O cenário guarda-se sozinho neste navegador. Para o passar a outro computador, copia o texto abaixo ou carrega um ficheiro.',copy:'Copiar',saveFile:'Descarregar ficheiro',load:'Carregar ficheiro',apply:'Usar o texto',reset:'Voltar ao exemplo',close:'Fechar',copied:'Copiado.',bad:'Esse texto não é um cenário válido.',applied:'Cenário carregado.',noVR:'Este navegador não abre realidade virtual. Abre esta página no navegador dos óculos Quest.',noHTTPS:'A realidade virtual só funciona em endereços https://. Abre a página com https:// no início.',vrBlocked:'Os óculos não arrancaram aqui. Nesta pré-visualização a realidade virtual pode estar bloqueada: abre a versão publicada no navegador dos óculos.',scnDefault:'Cafetaria da escola · Abrir o balcão',packs:['Cozinha','Comida','Utensílios','Lavandaria e WC','Quarto e sala','Loja e armazém','Decoração','Da turma'],imp:'+ Importar 3D',impT:'Importar objeto 3D',impHelp:'Aceita OBJ, STL ou GLB (Tinkercad, Blender, digitalização com o telemóvel). O objeto fica guardado com o cenário.',impFile:'Ficheiro 3D',impName:'Nome do objeto',impH:'Altura real (cm)',impCol:'Cor (para OBJ/STL sem cor)',impUp:'Rodar para ficar de pé (STL e outros ficheiros com Z para cima)',impGrab:'Pode agarrar-se',impCont:'É um recipiente (pode ter coisas dentro)',impOk:'Importar',cancel:'Cancelar',impBig:'Ficheiro demasiado grande (máx. {x} MB).',impTri:'Modelo demasiado pesado ({x} triângulos). Simplifica-o para menos de 150 000 antes de importar.',impErr:'Não foi possível ler este ficheiro.',impNoFile:'Escolhe primeiro um ficheiro.',impEmpty:'Ainda não há objetos da turma.',delLib:'Apagar da biblioteca',inUse:'Este objeto está na cena: apaga-o primeiro da cena.',act:'Ação do aluno',aTouch:'Tocar',aOpen:'Abrir',aCarry:'Levar para…',tgt:'Para onde',nowTo:'Boa! Agora leva para: {x}',grabHint:'Agarra com o botão lateral ou o gatilho',objects:'objetos',dl:'Se o ficheiro não descarregar, usa «Copiar».',aClose:'Fechar',sit:'Situações',sitT:'Escolher uma situação',sitHelp:'Cada situação é um ponto de partida: podes mudar os objetos e os passos à vontade. As alterações ficam guardadas em cada situação, neste navegador.',sitSteps:'{n} passos',sitNow:'a usar agora',sitCustom:'O meu cenário',sitCustomD:'Cenário carregado de um ficheiro ou feito de raiz.',fx:'Efeito',fx0:'Nenhum',fxSteam:'Vapor (a ferver)',fxSmoke:'Fumo (a queimar)',fxBy:'O efeito para quando o aluno usar:',run:'Começa a funcionar (ligado)'},
 en:{edit:'Edit',play:'Play',calm:'Calm mode',vr:'Enter headset',file:'File',library:'Library',libHint:'Drag an object into the scene, or click to place it in the centre.',move:'Move',rotate:'Rotate',dup:'Duplicate',del:'Delete',cam:'Learner view',snap:'Drop onto surface',camE:'Editor view',inspector:'Inspector',selected:'Selected object',selNone:'Click an object in the scene.',addStep:'+ Make it a task step',isStep:'Step {n} of the task',instr:'Instruction (what the learner hears and reads)',support:'Support level',lv0:'Free',lv1:'Step by step',lv2:'Highlight',lvH0:'Instruction only. The learner searches alone.',lvH1:'Instruction and a ring on the floor around the right object.',lvH2:'Instruction, ring and the object glowing. After 2 tries the help increases by itself.',access:'Access',voice:'Read instructions aloud',scan:'Adapted button (scanning)',calmL:'Calm mode',task:'Task',taskHint:'click a step’s text to change it · for a new step: click an object in the scene, then «Make it a task step»',noSteps:'No steps yet. Select an object and press «Make it a task step».',stepOf:'STEP {n} OF {m}',well:'Well done!',again:'Almost. Try again.',done:'Task complete',doneF:'{m} steps in {s} s · {e} extra tries',restart:'Repeat',back:'Back to editor',swHint:'Space: next object · Enter: choose',loading:'Loading the scene…',fileHelp:'The scenario saves itself in this browser. To move it to another computer, copy the text below or load a file.',copy:'Copy',saveFile:'Download file',load:'Load file',apply:'Use the text',reset:'Back to the example',close:'Close',copied:'Copied.',bad:'That text is not a valid scenario.',applied:'Scenario loaded.',noVR:'This browser cannot open virtual reality. Open this page in the Quest headset browser.',noHTTPS:'Virtual reality only works on https:// addresses. Open the page with https:// at the start.',vrBlocked:'The headset did not start here. In this preview VR may be blocked: open the published version in the headset browser.',scnDefault:'School café · Open the counter',packs:['Kitchen','Food','Kitchenware','Laundry & bathroom','Bedroom & living','Shop & storage','Decor','Class-made'],imp:'+ Import 3D',impT:'Import 3D object',impHelp:'Accepts OBJ, STL or GLB (Tinkercad, Blender, phone scanning). The object is saved with the scenario.',impFile:'3D file',impName:'Object name',impH:'Real height (cm)',impCol:'Colour (for OBJ/STL without colour)',impUp:'Rotate to stand upright (STL and other Z-up files)',impGrab:'Can be grabbed',impCont:'It is a container (can hold things)',impOk:'Import',cancel:'Cancel',impBig:'File too large (max {x} MB).',impTri:'Model too heavy ({x} triangles). Simplify it below 150,000 before importing.',impErr:'Could not read this file.',impNoFile:'Choose a file first.',impEmpty:'No class-made objects yet.',delLib:'Remove from library',inUse:'This object is in the scene: delete it from the scene first.',act:'Learner action',aTouch:'Touch',aOpen:'Open',aCarry:'Carry to…',tgt:'Where to',nowTo:'Good! Now take it to: {x}',grabHint:'Grab with the side button or the trigger',objects:'objects',dl:'If the file does not download, use «Copy».',aClose:'Close',sit:'Situations',sitT:'Choose a situation',sitHelp:'Each situation is a starting point: change the objects and steps as you like. Changes are saved for each situation in this browser.',sitSteps:'{n} steps',sitNow:'in use now',sitCustom:'My scenario',sitCustomD:'Scenario loaded from a file or built from scratch.',fx:'Effect',fx0:'None',fxSteam:'Steam (boiling)',fxSmoke:'Smoke (burning)',fxBy:'The effect stops when the learner uses:',run:'Starts switched on'}
};
/* packs: 0 Cozinha · 1 Comida · 2 Utensílios · 3 Lavandaria e WC · 4 Quarto e sala · 5 Loja e armazém · 6 Decoração · 7 Da turma */
const CUST=7;
const LIB=[
 ['kitchenCoffeeMachine',0,'Máquina de café','Coffee machine',1.55],['kitchenFridgeSmall',0,'Frigorífico','Fridge'],['kitchenFridge',0,'Frigorífico alto','Tall fridge'],['kitchenFridgeLarge',0,'Frigorífico duplo','Double fridge'],['kitchenMicrowave',0,'Micro-ondas','Microwave'],['kitchenBlender',0,'Liquidificadora','Blender'],['toaster',0,'Torradeira','Toaster'],['kitchenStove',0,'Fogão','Cooker'],['kitchenStoveElectric',0,'Placa e forno','Hob and oven'],['hoodModern',0,'Exaustor','Cooker hood'],['kitchenSink',0,'Lava-loiça','Sink'],['trashcan',0,'Caixote do lixo','Bin'],['kitchenCabinet',0,'Balcão','Counter'],['kitchenCabinetDrawer',0,'Balcão com gavetas','Counter with drawers'],['kitchenCabinetCornerInner',0,'Balcão de canto','Corner counter'],['kitchenCabinetUpper',0,'Armário de parede','Wall cupboard'],['kitchenCabinetUpperDouble',0,'Armário de parede duplo','Double wall cupboard'],['kitchenCabinetUpperLow',0,'Armário baixo de parede','Low wall cupboard'],['kitchenBar',0,'Balcão de serviço','Service counter'],['kitchenBarEnd',0,'Topo do balcão','Counter end'],['stoolBar',0,'Banco alto','Bar stool'],['table',0,'Mesa de cozinha','Kitchen table'],['tableCloth',0,'Mesa com toalha','Table with cloth'],['tableRound',0,'Mesa','Table'],['chair',0,'Cadeira','Chair'],['chairCushion',0,'Cadeira com almofada','Cushioned chair'],
 ['propMilk',1,'Pacote de leite','Milk carton'],['propApple',-1,'Maçã','Apple'],['propBottle',1,'Garrafa de água','Water bottle'],
 ['propCup',2,'Chávena','Cup'],['propPlate',-1,'Prato','Plate'],['propCloth',2,'Pano de cozinha','Tea towel'],
 ['washer',3,'Máquina de lavar','Washing machine'],['dryer',3,'Máquina de secar','Tumble dryer'],['washerDryerStacked',3,'Lavar e secar (coluna)','Washer-dryer stack'],['propBasket',3,'Cesto da roupa','Laundry basket'],['propBasketB',3,'Cesto azul','Blue basket'],['propShirtW',3,'Camisola branca','White T-shirt'],['propShirtB',3,'Camisola de cor','Coloured T-shirt'],['propTowel',3,'Toalha','Towel'],['propDetergent',3,'Detergente','Detergent'],['bathroomSink',3,'Lavatório','Washbasin'],['bathroomSinkSquare',3,'Lavatório quadrado','Square washbasin'],['bathroomMirror',3,'Espelho','Mirror'],['bathroomCabinet',3,'Armário de espelho','Mirror cabinet'],['bathroomCabinetDrawer',3,'Lavatório com gavetas','Vanity unit'],['toilet',3,'Sanita','Toilet'],['shower',3,'Duche','Shower'],['bathtub',3,'Banheira','Bathtub'],['propSoap',3,'Sabonete','Soap'],['propToothbrush',3,'Escova de dentes','Toothbrush'],['propToiletRoll',3,'Papel higiénico','Toilet roll'],
 ['bedSingle',4,'Cama de solteiro','Single bed'],['bedDouble',4,'Cama de casal','Double bed'],['bedBunk',4,'Beliche','Bunk bed'],['cabinetBed',4,'Mesa de cabeceira','Bedside table'],['cabinetBedDrawer',4,'Cabeceira com gaveta','Bedside drawer'],['bookcaseClosedDoors',4,'Roupeiro','Wardrobe'],['sideTableDrawers',4,'Cómoda','Chest of drawers'],['pillow',4,'Almofada','Cushion'],['pillowBlue',4,'Almofada azul','Blue cushion'],['desk',4,'Secretária','Desk'],['chairDesk',4,'Cadeira de escritório','Office chair'],['laptop',4,'Portátil','Laptop'],['computerKeyboard',4,'Teclado','Keyboard'],['computerMouse',4,'Rato','Mouse'],['books',4,'Livros','Books'],['lampRoundTable',4,'Candeeiro de mesa','Table lamp'],['lampSquareTable',4,'Candeeiro quadrado','Square lamp'],['loungeSofa',4,'Sofá','Sofa'],['loungeChair',4,'Poltrona','Armchair'],['televisionModern',4,'Televisão','Television'],['cabinetTelevision',4,'Móvel da TV','TV unit'],['speaker',4,'Coluna de som','Speaker'],['propPhone',4,'Telemóvel','Mobile phone'],['doorway',4,'Porta','Door'],['doorwayFront',4,'Porta da rua','Front door'],
 ['bookcaseOpen',5,'Estante','Shelving'],['bookcaseOpenLow',5,'Estante baixa','Low shelving'],['bookcaseClosedWide',5,'Armário largo','Wide cupboard'],['cardboardBoxClosed',5,'Caixa fechada','Closed box'],['cardboardBoxOpen',5,'Caixa aberta','Open box'],['propShopBasket',5,'Cesto de compras','Shopping basket'],['propList',5,'Lista de compras','Shopping list'],['propTerminal',5,'Multibanco (terminal)','Card terminal'],['computerScreen',5,'Computador','Computer'],['sideTable',5,'Mesa de apoio','Side table'],['trashcan',5,'Caixote do lixo','Bin'],
 ['pottedPlant',6,'Planta','Plant'],['plantSmall1',6,'Vaso pequeno','Small pot'],['plantSmall2',6,'Cato','Cactus'],['plantSmall3',6,'Vaso','Pot plant'],['lampRoundFloor',6,'Candeeiro','Floor lamp'],['lampSquareFloor',6,'Candeeiro alto','Tall lamp'],['radio',6,'Rádio','Radio'],['rugRectangle',6,'Tapete','Rug'],['rugRound',6,'Tapete redondo','Round rug'],['rugSquare',6,'Tapete quadrado','Square rug'],['rugDoormat',6,'Capacho','Doormat'],['coatRackStanding',6,'Bengaleiro','Coat rack'],['tableCoffee',6,'Mesa baixa','Coffee table'],['tableCoffeeGlass',6,'Mesa de vidro','Glass table'],['bench',6,'Banco','Bench']
];
/* Kenney Food Kit (CC0): [id, pack, PT, EN, h = altura | w = maior largura, cm reais] */
const FOODL=[
 ['apple',1,'Maçã vermelha','Red apple','h',8],['apple-half',1,'Meia maçã','Half apple','h',8],['banana',1,'Banana','Banana','w',19],['orange',1,'Laranja','Orange','h',8],['lemon',1,'Limão','Lemon','h',7],['pear',1,'Pera','Pear','h',10],['tomato',1,'Tomate','Tomato','h',6.5],['carrot',1,'Cenoura','Carrot','h',18],['onion',1,'Cebola','Onion','h',8],['broccoli',1,'Brócolos','Broccoli','h',14],['cabbage',1,'Couve','Cabbage','h',14],['mushroom',1,'Cogumelo','Mushroom','h',5],['paprika',1,'Pimento','Pepper','h',10],['eggplant',1,'Beringela','Aubergine','h',20],['corn',1,'Maçaroca','Corn','h',20],['watermelon',1,'Melancia','Watermelon','h',25],['grapes',1,'Uvas','Grapes','h',14],['strawberry',1,'Morango','Strawberry','h',4],['pineapple',1,'Ananás','Pineapple','h',30],['cherries',1,'Cerejas','Cherries','h',8],['leek',1,'Alho-francês','Leek','h',35],
 ['cheese',1,'Queijo','Cheese','w',11],['egg',1,'Ovo','Egg','h',5.5],['bread',1,'Fatia de pão','Slice of bread','w',11],['loaf',1,'Pão de forma','Sliced loaf','w',24],['loaf-round',1,'Pão','Bread','w',20],['loaf-baguette',1,'Baguete','Baguette','w',55],['croissant',1,'Croissant','Croissant','w',12],['sandwich',1,'Sandes','Sandwich','w',11],['meat-raw',1,'Carne','Meat','w',15],['fish',1,'Peixe','Fish','w',28],['sausage',1,'Salsicha','Sausage','w',14],
 ['carton',1,'Pacote de leite (roxo)','Milk carton (purple)','h',20],['carton-small',1,'Pacote de sumo','Juice carton','h',12],['can',1,'Lata de conserva','Tin can','h',11],['can-small',1,'Lata de atum','Tuna tin','h',5],['bottle-oil',1,'Azeite','Olive oil','h',28],['bottle-ketchup',1,'Ketchup','Ketchup','h',19],['honey',1,'Mel','Honey','h',10],['peanut-butter',1,'Frasco de doce','Jam jar','h',10],['soda-bottle',1,'Garrafa','Bottle','h',30],['soda-can',1,'Lata de bebida','Drink can','h',12],
 ['chocolate',1,'Chocolate','Chocolate bar','w',16],['cookie',1,'Bolacha','Biscuit','w',6],['cake',1,'Bolo','Cake','w',22],['pizza',1,'Piza','Pizza','w',30],['pizza-box',1,'Caixa de piza','Pizza box','w',33],['salad',1,'Taça de salada','Salad bowl','w',20],['bowl-cereal',1,'Taça de cereais','Cereal bowl','w',15],['bowl-soup',1,'Prato de sopa','Soup bowl','w',20],['pancakes',1,'Panquecas','Pancakes','w',15],['muffin',1,'Queque','Muffin','h',7],['cupcake',1,'Cupcake','Cupcake','h',8],['donut',1,'Dónute','Doughnut','w',9],['fries',1,'Batatas fritas','Fries','h',13],['burger',1,'Hambúrguer','Burger','w',11],['hot-dog',1,'Cachorro','Hot dog','w',17],
 ['pot',2,'Panela','Pot','w',26],['pot-lid',2,'Tampa da panela','Pot lid','w',21],['pot-stew',2,'Panela com sopa','Pot of soup','w',28],['pan',2,'Tacho','Pan','w',34],['frying-pan',2,'Frigideira','Frying pan','w',42],['frying-pan-lid',2,'Tampa da frigideira','Pan lid','w',27],['cutting-board',2,'Tábua de cortar','Chopping board','w',35],['cutting-board-round',2,'Tábua redonda','Round board','w',28],['cooking-knife',2,'Faca de cozinha','Kitchen knife','w',30],['cooking-spatula',2,'Espátula','Spatula','w',30],['cooking-spoon',2,'Colher de pau','Wooden spoon','w',30],['whisk',2,'Vara de bater','Whisk','w',28],['rollingPin',2,'Rolo da massa','Rolling pin','w',40],['plate',2,'Prato raso','Dinner plate','w',26],['plate-deep',2,'Prato fundo','Deep plate','w',23],['bowl',2,'Taça','Bowl','w',15],['cup',2,'Copo','Glass','h',10],['glass',2,'Copo alto','Tall glass','h',14],['cup-saucer',2,'Pires','Saucer','w',13],['utensil-fork',2,'Garfo','Fork','w',19],['utensil-knife',2,'Faca','Knife','w',21],['utensil-spoon',2,'Colher','Spoon','w',18],['knife-block',2,'Cepo das facas','Knife block','h',22],['pepper-mill',2,'Moinho de pimenta','Pepper mill','h',20],['shaker-salt',2,'Frasco de especiarias','Spice jar','h',9],['egg-cup',2,'Oveiro','Egg cup','h',6],
 ['bag',5,'Saco de papel','Paper bag','h',30]
];
const SZ={};FOODL.forEach(r=>{LIB.push(['f_'+r[0],r[1],r[2],r[3]]);SZ['f_'+r[0]]=[r[4],r[5]]});
const NAME={};LIB.forEach(r=>{NAME[r[0]]=[r[2],r[3]]});
const S=2.1; // kit units -> metres
const CONT=['kitchenMicrowave','kitchenFridgeSmall','trashcan','cardboardBoxOpen','kitchenSink','kitchenFridge','kitchenFridgeLarge','washer','dryer','washerDryerStacked','bathroomSink','bathroomSinkSquare','bathtub','propBasket','propBasketB','propShopBasket','f_pot','f_pot-stew','f_pan','f_frying-pan','f_bowl','f_plate-deep','f_bag'];
const LIDS=['f_pot-lid','f_frying-pan-lid'];
const GRABF=['books','laptop','pillow','pillowBlue','computerMouse','computerKeyboard'];
let lang='pt';try{lang=localStorage.getItem('rehearse.lang')||'pt'}catch(e){}
const t=(k,o)=>{let s=(T[lang][k]??T.pt[k]??k);if(o)for(const x in o)s=s.replace('{'+x+'}',o[x]);return s};
const $=id=>document.getElementById(id);
function applyText(){document.documentElement.lang=lang;document.querySelectorAll('[data-t]').forEach(n=>{n.textContent=t(n.dataset.t)});$('bLang').textContent=lang==='pt'?'EN':'PT';if($('loading'))$('loading').textContent=t('loading');$('tCam').textContent=learnerCam?t('camE'):t('cam');renderTabs();renderLib();renderSel();renderSteps();renderLv()}

/* ---------- default scenario (corner placement of the kit, converted on load) ---------- */
function cafeScn(){
 const o=[];let n=0;const add=(m,x,y,z,r=0,sc=1,id,name)=>o.push({id:id||('o'+(n++)),m,c:[x,y,z],r,s:sc,name:name||null});
 for(let i=0;i<5;i++)add('kitchenCabinet',0.3+i*0.43,0,-3.45,0);
 for(let i=0;i<4;i++)add('kitchenCabinetUpper',0.3+i*0.5375,0.78,-3.69,0);
 add('kitchenFridgeSmall',2.5,0,-3.45,0,1,'fridge');
 add('kitchenMicrowave',0.36,0.45,-3.5,0,1,'micro');
 add('kitchenCoffeeMachine',1.12,0.45,-3.47,0,1.55,'machine');
 add('kitchenBlender',1.72,0.45,-3.55,0);add('toaster',2.05,0.45,-3.6,0);
 for(let i=0;i<4;i++)add('kitchenBar',0.55+i*0.43,0,-2.35,Math.PI,1,i===1?'bar':undefined);
 add('kitchenBarEnd',0.45,0,-2.35,Math.PI);
 for(let i=0;i<4;i++)add('stoolBar',0.78+i*0.43,0,-1.95,Math.PI);
 add('trashcan',3.05,0,-3.35,0,1,'bin');
 add('propCup',1.45,0.45,-3.3,0,1,'cup');o.push({id:'milk',m:'propMilk',in:'fridge',r:0,s:1,name:null});
 add('tableRound',3.3,0.27,-1.2,0);add('pottedPlant',4.4,0,-3.4,0);add('pottedPlant',0.25,0,-0.35,0);add('plantSmall1',2.3,0.45,-3.6,0);add('rugRectangle',2.6,0.051,-0.3,0);
 const P=lang==='pt';
 return {v:1,sid:'cafe',name:t('scnDefault'),lv:1,voice:true,scan:false,calm:false,objs:o,steps:[
  {o:'machine',a:'touch',x:P?'Liga a máquina de café':'Turn on the coffee machine'},
  {o:'fridge',a:'open',x:P?'Abre o frigorífico':'Open the fridge'},
  {o:'milk',a:'carry',t:'micro',x:P?'Leva o leite ao micro-ondas':'Put the milk in the microwave'},
  {o:'micro',a:'touch',x:P?'Liga o micro-ondas':'Turn on the microwave'},
  {o:'cup',a:'carry',t:'bar',x:P?'Serve o café no balcão':'Serve the coffee at the counter'},
  {o:'milk',a:'carry',t:'bin',x:P?'Deita o pacote no lixo':'Put the carton in the bin'}]};
}

/* ---------- situations (each one keeps its own edits in this browser) ---------- */
const BZ=-3.9; // inner face of the back wall (kit units)
function mkScn(sid,name,build,opt={}){const o=[];let n=0;const P=lang==='pt';
 const A=(m,x,y,z,r=0,id,ex={})=>{const ob={id:id||('o'+(n++)),m,p:[x,y,z],r,s:1,name:null,...ex};if(ob.name&&typeof ob.name==='object')ob.name=ob.name[P?0:1];o.push(ob);return ob};
 const IN=(m,inn,id,ex={})=>A(m,0,0,0,0,id,{...ex,in:inn,p:undefined});
 const ON=(m,on,id,ex={})=>A(m,0,0,0,0,id,{...ex,on,p:undefined});
 const steps=build({A,IN,ON,P}).map(s=>({...s,x:P?s.x[0]:s.x[1]}));o.forEach(x=>{if(!x.p)delete x.p});
 return {v:1,sid,name:P?name[0]:name[1],lv:opt.lv??1,voice:true,scan:false,calm:false,objs:o,steps}}
function homeKitchen(A,front=true,ex={}){
 A('kitchenFridge',0.25,0,BZ+0.146,0,'fridge');A('kitchenCabinet',0.68,0,BZ+0.225,0,'counterL');A('kitchenCabinetDrawer',1.11,0,BZ+0.225,0,'counter2');A('kitchenCabinet',1.54,0,BZ+0.225,0,'counter');
 A('kitchenSink',1.97,0,BZ+0.225,0,'sink');A('kitchenStoveElectric',2.40,0,BZ+0.225,0,'stove',ex.stove||{});A('kitchenCabinet',2.83,0,BZ+0.225,0,'counterR');
 for(const x of [0.68,1.11,1.54,1.97,2.83])A('kitchenCabinetUpper',x,0.78,BZ+0.11);A('hoodModern',2.40,0.78,BZ+0.143,0,'hood');
 A('trashcan',3.2,0,BZ+0.15,0,'bin');A('pottedPlant',4.4,0,-3.4);A('plantSmall3',3.4,0.45,-3.75);
 if(front){A('rugRound',1.35,0,-1.95);A('table',1.35,0,-2.0,0,'table');A('chairCushion',1.12,0,-1.62,Math.PI);A('chairCushion',1.58,0,-1.62,Math.PI)}}
const SITS=[
 {id:'cafe',n:['Cafetaria da escola · Abrir o balcão','School café · Open the counter'],d:['Ligar a máquina de café, aquecer o leite no micro-ondas e servir ao balcão.','Turn on the coffee machine, heat the milk in the microwave and serve at the counter.'],make:cafeScn},
 {id:'sandes',n:['Cozinha de casa · Fazer uma sandes','Home kitchen · Make a sandwich'],d:['Tirar o queijo e o tomate do frigorífico, montar a sandes no prato e levá-la para a mesa.','Take cheese and tomato from the fridge, build the sandwich on the plate and take it to the table.'],
  make:()=>mkScn('sandes',['Cozinha de casa · Fazer uma sandes','Home kitchen · Make a sandwich'],({A,IN})=>{homeKitchen(A);
   IN('f_cheese','fridge','cheese');IN('f_tomato','fridge','tomato');IN('f_carton','fridge');
   A('f_bread',0.70,0.45,-3.6,0,'bread');A('f_plate',1.06,0.45,-3.6,0,'plate');A('f_cutting-board',1.50,0.45,-3.62,0,'board');A('f_cooking-knife',1.50,0.45,-3.5,0.15,'knife');A('f_knife-block',2.85,0.45,-3.75);A('f_bowl',2.75,0.45,-3.55);A('f_glass',1.2,0.327,-1.9);
   return [{o:'bread',a:'carry',t:'plate',x:['Põe uma fatia de pão no prato','Put a slice of bread on the plate']},{o:'fridge',a:'open',x:['Abre o frigorífico','Open the fridge']},
    {o:'cheese',a:'carry',t:'plate',x:['Põe o queijo em cima do pão','Put the cheese on the bread']},{o:'tomato',a:'carry',t:'board',x:['Põe o tomate na tábua','Put the tomato on the board']},
    {o:'fridge',a:'close',x:['Fecha o frigorífico','Close the fridge']},{o:'knife',a:'touch',x:['Corta o tomate com a faca','Cut the tomato with the knife']},
    {o:'tomato',a:'carry',t:'plate',x:['Põe o tomate na sandes','Put the tomato in the sandwich']},{o:'plate',a:'carry',t:'table',x:['Leva o prato para a mesa','Take the plate to the table']},
    {o:'knife',a:'carry',t:'sink',x:['Põe a faca no lava-loiça','Put the knife in the sink']}]})},
 {id:'seguranca',n:['Cozinha · Sai fumo do fogão','Kitchen · Smoke on the cooker'],d:['Algo está a queimar: desligar o fogão, tapar a frigideira, ligar o exaustor, afastar o pano e pedir ajuda.','Something is burning: switch off, cover the pan, turn on the hood, move the cloth away and ask for help.'],
  make:()=>mkScn('seguranca',['Cozinha · Sai fumo do fogão','Kitchen · Smoke on the cooker'],({A})=>{homeKitchen(A,true,{stove:{run:true}});
   A('f_frying-pan',2.36,0.45,-3.6,0.4,'pan',{fx:'smoke',fxBy:'stove'});A('f_pot-stew',2.48,0.45,-3.78,0,'pot',{fx:'steam',fxBy:'stove'});A('propCloth',2.62,0.45,-3.52,0.3,'cloth');
   A('f_frying-pan-lid',1.10,0.45,-3.6,0,'lid');A('f_cutting-board',1.55,0.45,-3.62);A('f_onion',1.5,0.467,-3.6);A('propPhone',1.5,0.327,-1.95,0.4,'phone');
   return [{o:'stove',a:'touch',x:['Sai fumo! Desliga o fogão','Smoke! Switch off the cooker']},{o:'lid',a:'carry',t:'pan',x:['Tapa a frigideira com a tampa','Cover the frying pan with the lid']},
    {o:'hood',a:'touch',x:['Liga o exaustor','Turn on the cooker hood']},{o:'cloth',a:'carry',t:'counterL',x:['Afasta o pano do fogão','Move the cloth away from the cooker']},
    {o:'phone',a:'touch',x:['Pede ajuda: toca no telemóvel','Ask for help: touch the phone']}]})},
 {id:'arrumar',n:['Depois do lanche · Arrumar a cozinha','After the snack · Tidy the kitchen'],d:['Deitar os restos no lixo, levar a loiça ao lava-loiça, guardar o leite e limpar a mesa.','Bin the leftovers, take the dishes to the sink, put the milk away and wipe the table.'],
  make:()=>mkScn('arrumar',['Depois do lanche · Arrumar a cozinha','After the snack · Tidy the kitchen'],({A})=>{homeKitchen(A);
   A('f_plate',1.22,0.327,-2.0,0,'plate');A('f_apple-half',1.22,0.34,-2.0,0,'rest',{on:'plate'});A('propCup',1.5,0.327,-1.92,0,'cup');A('f_utensil-fork',1.36,0.327,-2.12,1.2,'fork');A('propMilk',1.6,0.327,-2.1,0,'milk');A('propCloth',2.85,0.45,-3.6,0,'cloth');
   return [{o:'rest',a:'carry',t:'bin',x:['Deita os restos no lixo','Put the leftovers in the bin']},{o:'plate',a:'carry',t:'sink',x:['Leva o prato para o lava-loiça','Take the plate to the sink']},
    {o:'cup',a:'carry',t:'sink',x:['Leva a chávena para o lava-loiça','Take the cup to the sink']},{o:'fork',a:'carry',t:'sink',x:['Leva o garfo para o lava-loiça','Take the fork to the sink']},
    {o:'fridge',a:'open',x:['Abre o frigorífico','Open the fridge']},{o:'milk',a:'carry',t:'fridge',x:['Guarda o leite no frigorífico','Put the milk in the fridge']},
    {o:'fridge',a:'close',x:['Fecha o frigorífico','Close the fridge']},{o:'cloth',a:'carry',t:'table',x:['Limpa a mesa com o pano','Wipe the table with the cloth']}]})},
 {id:'lavandaria',n:['Lavandaria · Pôr a roupa a lavar','Laundry · Start a wash'],d:['Separar a roupa branca da de cor, encher a máquina, pôr detergente, fechar e ligar.','Sort whites from colours, load the machine, add detergent, close it and switch it on.'],
  make:()=>mkScn('lavandaria',['Lavandaria · Pôr a roupa a lavar','Laundry · Start a wash'],({A,IN})=>{
   A('washer',0.25,0,BZ+0.195,0,'washer');A('dryer',0.68,0,BZ+0.19,0,'dryer');A('kitchenCabinet',1.11,0,BZ+0.225,0,'counter');A('kitchenCabinet',1.54,0,BZ+0.225);A('kitchenSink',1.97,0,BZ+0.225,0,'sink');A('bookcaseOpenLow',2.42,0,BZ+0.125);
   for(const x of [1.11,1.54,1.97])A('kitchenCabinetUpper',x,0.78,BZ+0.11);A('propDetergent',1.12,0.45,-3.62,0,'det');A('propTowel',1.52,0.45,-3.62);A('propTowel',1.52,0.51,-3.62);A('pottedPlant',4.4,0,-3.4);A('rugDoormat',1.3,0,-2.6);
   A('propBasket',0.95,0,-2.95,0,'basket',{name:['Cesto da roupa suja','Dirty laundry basket']});A('propBasketB',1.75,0,-2.95,0,'basketC',{name:['Cesto da roupa de cor','Coloured laundry basket']});
   IN('propShirtW','basket','shirtW');IN('propShirtB','basket','shirtB');IN('propTowel','basket','towel',{name:['Toalha branca','White towel']});
   return [{o:'shirtB',a:'carry',t:'basketC',x:['Separa a roupa: a camisola de cor vai para o cesto azul','Sort the clothes: the coloured T-shirt goes in the blue basket']},
    {o:'washer',a:'open',x:['Abre a máquina de lavar','Open the washing machine']},{o:'shirtW',a:'carry',t:'washer',x:['Põe a camisola branca na máquina','Put the white T-shirt in the machine']},
    {o:'towel',a:'carry',t:'washer',x:['Põe a toalha branca na máquina','Put the white towel in the machine']},{o:'det',a:'touch',x:['Deita uma medida de detergente','Add one measure of detergent']},
    {o:'washer',a:'close',x:['Fecha a porta da máquina','Close the machine door']},{o:'washer',a:'touch',x:['Liga a máquina de lavar','Switch on the washing machine']}]})},
 {id:'mercearia',n:['Mercearia · Fazer as compras','Grocery shop · Do the shopping'],d:['Ler a lista, pôr o pão, o leite e a fruta no cesto e pagar na caixa.','Read the list, put bread, milk and fruit in the basket and pay at the till.'],
  make:()=>mkScn('mercearia',['Mercearia · Fazer as compras','Grocery shop · Do the shopping'],({A,IN})=>{
   const sh=[0.35,0.80,1.25,1.70];sh.forEach(x=>A('bookcaseOpen',x,0,BZ+0.125));const L=SHELF;
   A('f_loaf',0.30,L[1],-3.78,0,'loaf');A('f_loaf',0.42,L[1],-3.78);A('f_loaf-round',0.36,L[2],-3.78);A('f_loaf-baguette',0.36,L[3],-3.78,0.1);
   A('propMilk',0.72,L[1],-3.76,0,'milk');A('propMilk',0.80,L[1],-3.76);A('propMilk',0.88,L[1],-3.76);A('f_carton-small',0.76,L[2],-3.76);A('f_carton-small',0.84,L[2],-3.76);A('propBottle',0.8,L[3],-3.76);
   A('f_can',1.18,L[1],-3.76);A('f_can',1.25,L[1],-3.76);A('f_can',1.32,L[1],-3.76);A('f_bottle-oil',1.2,L[2],-3.76);A('f_bottle-oil',1.3,L[2],-3.76);A('f_honey',1.25,L[3],-3.76);
   A('f_peanut-butter',1.64,L[1],-3.76);A('f_peanut-butter',1.72,L[1],-3.76);A('f_chocolate',1.7,L[2],-3.76);A('f_soda-can',1.66,L[3],-3.76);A('f_soda-can',1.74,L[3],-3.76);
   A('cardboardBoxOpen',2.28,0,-3.72,0,'crate',{name:['Caixa da fruta','Fruit crate']});IN('f_apple','crate','apple');IN('f_apple','crate');IN('f_orange','crate');IN('f_pear','crate');A('kitchenFridge',2.78,0,BZ+0.146,0,'fridge',{name:['Frigorífico da loja','Shop fridge']});IN('f_cheese','fridge');
   for(const x of [0.70,1.13,1.56])A('kitchenBar',x,0,-2.245,Math.PI,x===1.13?'till':undefined,x===1.13?{name:['Caixa','Till']}:{});A('computerScreen',1.60,0.42,-2.25,Math.PI,undefined,{name:['Caixa registadora','Cash register']});
   A('propTerminal',1.13,0.42,-2.22,Math.PI,'tpa');A('propList',0.75,0.42,-2.24,0.2,'list');A('propShopBasket',1.3,0,-2.95,0,'cart');A('pottedPlant',4.4,0,-3.4);
   return [{o:'list',a:'touch',x:['Lê a lista de compras','Read the shopping list']},{o:'loaf',a:'carry',t:'cart',x:['Põe o pão no cesto','Put the bread in the basket']},
    {o:'milk',a:'carry',t:'cart',x:['Põe o leite no cesto','Put the milk in the basket']},{o:'apple',a:'carry',t:'cart',x:['Põe uma maçã no cesto','Put an apple in the basket']},
    {o:'cart',a:'carry',t:'till',x:['Leva o cesto à caixa','Take the basket to the till']},{o:'tpa',a:'touch',x:['Paga no multibanco','Pay at the card terminal']}]})},
 {id:'wc',n:['Casa de banho · Lavar as mãos','Bathroom · Wash your hands'],d:['Abrir a torneira, pôr sabonete, fechar a torneira, secar as mãos e pôr a toalha no cesto.','Turn on the tap, use soap, turn off the tap, dry your hands and put the towel in the basket.'],
  make:()=>mkScn('wc',['Casa de banho · Lavar as mãos','Bathroom · Wash your hands'],({A})=>{
   A('bathtub',0.62,0,BZ+0.28);A('bathroomSinkSquare',1.5,0,BZ+0.15,0,'sink');A('bathroomMirror',1.5,0.62,BZ+0.072);A('cabinetBedDrawer',1.9,0,BZ+0.11,0,'drawers',{name:['Móvel pequeno','Small cabinet']});A('toilet',2.45,0,BZ+0.24,0);A('propToiletRoll',2.75,0,-3.75);
   A('propSoap',1.66,0.58,-3.72,0,'soap');A('propToothbrush',1.36,0.58,-3.74,0.3);A('f_glass',1.33,0.58,-3.7);A('propTowel',1.9,0.233,-3.79,0,'towel');A('propBasket',3.05,0,-3.6,0,'basket');A('rugSquare',1.5,0,-3.25);A('plantSmall1',1.2,0.58,-3.8);
   return [{o:'sink',a:'touch',x:['Abre a torneira e molha as mãos','Turn on the tap and wet your hands']},{o:'soap',a:'touch',x:['Põe sabonete nas mãos','Put soap on your hands']},
    {o:'sink',a:'touch',x:['Passa as mãos por água e fecha a torneira','Rinse your hands and turn off the tap']},{o:'towel',a:'touch',x:['Seca as mãos na toalha','Dry your hands on the towel']},
    {o:'towel',a:'carry',t:'basket',x:['Põe a toalha no cesto da roupa','Put the towel in the laundry basket']}]})}
];
const SHELF=[0,0.13,0.37,0.61];
function defaultScn(){return SITS[0].make()}

/* ---------- three ---------- */
const cv=$('c'),view=$('view');
let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){$('loading').textContent=lang==='pt'?'Este navegador não está a deixar desenhar 3D (WebGL). Experimenta abrir noutro navegador ou ativar a aceleração gráfica.':'This browser is not allowing 3D drawing (WebGL). Try another browser or turn on hardware acceleration.';throw e}
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.08;R.outputColorSpace=THREE.SRGBColorSpace;R.xr.enabled=true;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x2a2e36);
scene.add(new THREE.HemisphereLight(0xffffff,0xb8a58c,1.6));
const sun=new THREE.DirectionalLight(0xfff1dc,2.2);sun.position.set(6,10,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-8,right:12,top:10,bottom:-10});sun.shadow.bias=-0.0006;scene.add(sun);
const world=new THREE.Group();world.scale.setScalar(S);scene.add(world);
const room=new THREE.Group(),objG=new THREE.Group();world.add(room,objG);
const grid=new THREE.GridHelper(5,20,0x556070,0x3a414d);grid.position.set(2.5,0.052,-2);world.add(grid);
const cam=new THREE.PerspectiveCamera(42,1,0.05,100);
const orbit=new OrbitControls(cam,cv);orbit.enableDamping=true;orbit.maxPolarAngle=Math.PI*0.49;
const tc=new TransformControls(cam,cv);tc.setSize(0.8);scene.add(tc.getHelper());
tc.addEventListener('dragging-changed',e=>{orbit.enabled=!e.value;dragPv=e.value;if(!e.value)previewHide();if(!e.value){if(snapOn&&tc.mode==='translate')dropOnSurface(sel);const o=scn.objs.find(x=>x.id===sel);if(o)delete o.on;syncFromPivot(sel);save()}});
let snapOn=true;
function surfaceAt(cx,cz,minY,topY,excl){const lim=minY+0.6*S;const rc=new THREE.Raycaster(new THREE.Vector3(cx,topY+1.2*S,cz),new THREE.Vector3(0,-1,0));const others=objG.children.filter(o=>!excl.includes(o));const hit=rc.intersectObjects([room,...others],true).find(h=>h.face&&h.face.normal.clone().transformDirection(h.object.matrixWorld).y>0.5&&h.point.y<=lim);return hit?hit.point.y:world.localToWorld(new THREE.Vector3()).y}
function dropOnSurface(id){const p=pivots[id];if(!p)return;p.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(p),c=b.getCenter(new THREE.Vector3());const y=surfaceAt(c.x,c.z,b.min.y,b.max.y,[p]);const lp=world.worldToLocal(new THREE.Vector3(c.x,y,c.z));p.position.y=Math.max(0,lp.y);updSelBox()}
const selBox=new THREE.Box3Helper(new THREE.Box3(),0xf97316);selBox.visible=false;scene.add(selBox);
const ring=new THREE.Mesh(new THREE.RingGeometry(0.86,1,64),new THREE.MeshBasicMaterial({color:0xf97316,transparent:true,depthWrite:false,depthTest:false}));ring.renderOrder=10;ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(ring);
const scanRing=new THREE.Mesh(new THREE.RingGeometry(0.86,1,64),new THREE.MeshBasicMaterial({color:0x3d5fc4,transparent:true,depthWrite:false,depthTest:false}));scanRing.renderOrder=11;scanRing.rotation.x=-Math.PI/2;scanRing.visible=false;scene.add(scanRing);

const loader=new GLTFLoader();const cache={};
function propM(m){const k=1/S,g=new THREE.Group(),M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:0.6,...o}),add=(geo,mat,y)=>{const me=new THREE.Mesh(geo,mat);me.position.y=y;me.castShadow=true;me.receiveShadow=true;g.add(me);return me};
 if(m==='propMilk'){add(new THREE.BoxGeometry(0.075*k,0.19*k,0.075*k),M(0xf5f7fb),0.095*k);add(new THREE.BoxGeometry(0.077*k,0.06*k,0.077*k),M(0x2f6fe0),0.07*k);const r=add(new THREE.BoxGeometry(0.076*k,0.04*k,0.04*k),M(0xf5f7fb),0.205*k);r.rotation.x=Math.PI/4}
 else if(m==='propCup'){add(new THREE.CylinderGeometry(0.042*k,0.034*k,0.08*k,24),M(0xffffff),0.04*k);const h=add(new THREE.TorusGeometry(0.022*k,0.007*k,8,16),M(0xffffff),0.045*k);h.position.x=0.048*k;add(new THREE.CylinderGeometry(0.075*k,0.065*k,0.012*k,24),M(0xffffff),0.006*k)}
 else if(m==='propPlate'){add(new THREE.CylinderGeometry(0.12*k,0.09*k,0.02*k,32),M(0xfafafa),0.01*k)}
 else if(m==='propApple'){add(new THREE.SphereGeometry(0.042*k,20,16),M(0xd7262e,{roughness:0.4}),0.042*k);add(new THREE.CylinderGeometry(0.003*k,0.003*k,0.025*k),M(0x5b3a1e),0.09*k)}
 else if(m==='propShirtW'||m==='propShirtB'){const w=m==='propShirtW';add(new THREE.BoxGeometry(0.26*k,0.045*k,0.2*k),M(w?0xf4f5f7:0x2f7de1,{roughness:0.95}),0.0225*k);const c=add(new THREE.BoxGeometry(0.1*k,0.012*k,0.035*k),M(w?0xd5dae3:0x1b58a8,{roughness:0.95}),0.05*k);c.position.z=-0.08*k;for(const x of [-1,1]){const sl=add(new THREE.BoxGeometry(0.05*k,0.01*k,0.12*k),M(w?0xe6e9ef:0x256ccc,{roughness:0.95}),0.05*k);sl.position.x=x*0.09*k}}
 else if(m==='propTowel'){add(new THREE.BoxGeometry(0.3*k,0.06*k,0.2*k),M(0xf7f3ea,{roughness:1}),0.03*k);const st=add(new THREE.BoxGeometry(0.302*k,0.062*k,0.03*k),M(0x3d9be0,{roughness:1}),0.03*k);st.position.z=0.06*k}
 else if(m==='propBasket'||m==='propBasketB'||m==='propShopBasket'){const shop=m==='propShopBasket',w=shop?0.42:0.52,d=shop?0.3:0.38,h=shop?0.2:0.26,th=0.016,mt=M(m==='propBasket'?0xd2a868:m==='propBasketB'?0x3b82f6:0xdc2626,{roughness:0.8});add(new THREE.BoxGeometry(w*k,th*k,d*k),mt,th/2*k);for(const [x,z,sx,sz] of [[0,d/2,w,th],[0,-d/2,w,th],[w/2,0,th,d],[-w/2,0,th,d]]){const e=add(new THREE.BoxGeometry(sx*k,h*k,sz*k),mt,h/2*k);e.position.x=x*k;e.position.z=z*k}
  if(shop){add(new THREE.TorusGeometry(0.16*k,0.01*k,8,24,Math.PI),M(0x1f2937),h*k)}else{for(const x of [-1,1]){const hd=add(new THREE.BoxGeometry(0.02*k,0.03*k,0.12*k),M(0x9a7444),(h-0.04)*k);hd.position.x=x*(w/2+0.012)*k}}}
 else if(m==='propDetergent'){add(new THREE.BoxGeometry(0.13*k,0.24*k,0.08*k),M(0x1e88e5,{roughness:0.4}),0.12*k);const cp=add(new THREE.CylinderGeometry(0.025*k,0.025*k,0.035*k,16),M(0xf97316),0.2575*k);cp.position.x=0.035*k;const lb=add(new THREE.BoxGeometry(0.09*k,0.08*k,0.082*k),M(0xffffff),0.11*k);lb.position.x=-0.01*k}
 else if(m==='propList'){add(new THREE.BoxGeometry(0.11*k,0.004*k,0.16*k),M(0xfdfcf7,{roughness:1}),0.002*k);for(let i=0;i<5;i++){const l=add(new THREE.BoxGeometry((i%2?0.06:0.075)*k,0.002*k,0.007*k),M(0x3b4a6b),0.005*k);l.position.z=(-0.05+i*0.025)*k}}
 else if(m==='propTerminal'){add(new THREE.BoxGeometry(0.08*k,0.035*k,0.16*k),M(0x2b2f36,{roughness:0.5}),0.0175*k);const sc=add(new THREE.BoxGeometry(0.062*k,0.004*k,0.05*k),M(0x7dd3fc,{roughness:0.2}),0.037*k);sc.position.z=-0.04*k;for(let i=0;i<9;i++){const b=add(new THREE.BoxGeometry(0.014*k,0.005*k,0.012*k),M(0xd5dbea),0.037*k);b.position.x=((i%3)-1)*0.02*k;b.position.z=(0.015+Math.floor(i/3)*0.02)*k}}
 else if(m==='propPhone'){add(new THREE.BoxGeometry(0.075*k,0.01*k,0.155*k),M(0x111318,{roughness:0.3}),0.005*k);add(new THREE.BoxGeometry(0.066*k,0.002*k,0.14*k),M(0x60a5fa,{roughness:0.2}),0.011*k)}
 else if(m==='propCloth'){add(new THREE.BoxGeometry(0.22*k,0.016*k,0.16*k),M(0xffffff,{roughness:1}),0.008*k);for(let i=0;i<3;i++){const st=add(new THREE.BoxGeometry(0.222*k,0.017*k,0.022*k),M(0xd23c3c,{roughness:1}),0.008*k);st.position.z=(-0.05+i*0.05)*k}}
 else if(m==='propSoap'){const so=add(new THREE.SphereGeometry(0.045*k,20,12),M(0xf9a8d4,{roughness:0.35}),0.02*k);so.scale.set(1.2,0.45,0.8)}
 else if(m==='propToothbrush'){add(new THREE.BoxGeometry(0.18*k,0.012*k,0.016*k),M(0x22c55e,{roughness:0.4}),0.006*k);const hd=add(new THREE.BoxGeometry(0.03*k,0.02*k,0.014*k),M(0xffffff,{roughness:1}),0.022*k);hd.position.x=0.07*k}
 else if(m==='propToiletRoll'){add(new THREE.CylinderGeometry(0.055*k,0.055*k,0.1*k,24),M(0xfbfbf8,{roughness:1}),0.05*k);add(new THREE.CylinderGeometry(0.02*k,0.02*k,0.102*k,16),M(0x9a7b55),0.05*k)}
 else{add(new THREE.CylinderGeometry(0.035*k,0.035*k,0.2*k,20),M(0x5aa9e6,{transparent:true,opacity:0.75}),0.1*k);add(new THREE.CylinderGeometry(0.016*k,0.016*k,0.03*k,12),M(0x1f4fa8),0.215*k)}
 return Promise.resolve({sc:g,b:new THREE.Box3().setFromObject(g)})}
function loadM(m){if(m.startsWith('prop'))return cache[m]||(cache[m]=propM(m));if(m.startsWith('c_'))return cache[m]||(cache[m]=customM(m));if(!cache[m])cache[m]=fetch('./models/'+m+'.json').then(r=>{if(!r.ok)throw new Error(m+' '+r.status);return r.json()}).then(j=>{const s=atob(j.glb),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return loader.parseAsync(u.buffer,'')}).then(g=>{let sc=g.scene;sc.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});let b=new THREE.Box3().setFromObject(sc);const z=SZ[m];if(z){const d=b.getSize(new THREE.Vector3()),cur=z[0]==='h'?d.y:Math.max(d.x,d.z);sc.scale.multiplyScalar(z[1]/100/S/Math.max(cur,1e-6));const w=new THREE.Group();w.add(sc);sc=w;b=new THREE.Box3().setFromObject(sc)}return {sc,b}});return cache[m]}
async function makePivot(m){const {sc,b}=await loadM(m);const inner=sc.clone(true);inner.traverse(o=>{if(o.isMesh)o.material=o.material.clone()});const c=b.getCenter(new THREE.Vector3());inner.position.set(-c.x,-b.min.y,-c.z);const p=new THREE.Group();p.add(inner);p.userData.size=b.getSize(new THREE.Vector3());return p}

/* ---------- state ---------- */
let scn,pivots={},sel=null,mode='edit',learnerCam=false,pack=0,selSi=-1;
const KEY='rehearse.scn.v2';
const SKEY=sid=>'rehearse.sit.'+sid;
function save(){try{const j=JSON.stringify(scn);localStorage.setItem(KEY,j);if(scn.sid)localStorage.setItem(SKEY(scn.sid),j)}catch(e){}}
function sitScn(sid){try{const s=JSON.parse(localStorage.getItem(SKEY(sid))||'null');if(s&&s.v===1&&Array.isArray(s.objs))return s}catch(e){}return (SITS.find(x=>x.id===sid)||SITS[0]).make()}
function loadSaved(){try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.v===1&&Array.isArray(s.objs))return s}catch(e){}return null}

async function buildRoom(){
 for(let x=0;x<5;x++)for(let z=0;z<4;z++){const {sc}=await loadM('floorFull');const f=sc.clone(true);f.position.set(x,0,-z);room.add(f)}
 for(let x=0;x<5;x++){const {sc}=await loadM(x%2?'wallWindow':'wall');const w=sc.clone(true);w.position.set(x,0,-3.95);room.add(w)}
 for(let z=0;z<4;z++){const {sc}=await loadM('wall');const w=sc.clone(true);w.position.set(-0.05,0,-z);w.rotation.y=Math.PI/2;room.add(w)}
 for(const [x,z] of [[1,-2.8],[2,-2.8],[3.4,-1.5]]){const {sc}=await loadM('lampSquareCeiling');const l=sc.clone(true);l.position.set(x,2.3,z);room.add(l)}
}
function syncFromPivot(id){if(!id||!pivots[id])return;const p=pivots[id],o=scn.objs.find(x=>x.id===id);if(!o)return;o.p=[+p.position.x.toFixed(3),+p.position.y.toFixed(3),+p.position.z.toFixed(3)];o.r=+p.rotation.y.toFixed(4);delete o.c;updSelBox()}
async function addPivot(o){const p=await makePivot(o.m);const s=o.s||1;p.scale.setScalar(s);
 if(o.c&&!o.p){const sz=p.userData.size.clone().multiplyScalar(s);const k=Math.abs(Math.cos(o.r||0))>0.5?(Math.cos(o.r||0)>0?1:-1):1;o.p=[o.c[0]+k*sz.x/2,o.c[1],o.c[2]-k*sz.z/2];delete o.c}
 p.position.fromArray(o.p);p.rotation.y=o.r||0;p.userData.id=o.id;objG.add(p);pivots[o.id]=p;return p}
async function loadScn(s){scn=s;if(!scn.sid)scn.sid='custom';for(const id in pivots){objG.remove(pivots[id])}pivots={};sel=null;tc.detach();selBox.visible=false;fxClear();devClear();tw.length=0;
 const later=scn.objs.filter(o=>(o.in||o.on)&&!o.p);for(const o of later)o.p=[0,0,0];
 await Promise.all(scn.objs.map(addPivot));
 const cnt={};for(const o of later){const ci=o.in||o.on,c=pivots[ci];if(!c)continue;c.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(c),cc=b.getCenter(new THREE.Vector3()),bz=b.getSize(new THREE.Vector3());const j=cnt[ci]=(cnt[ci]??-1)+1;const ox=o.in?((j%3)-1)*bz.x*0.24:((j%3)-1)*bz.x*0.28,oz=Math.floor(j/3)*bz.z*0.25;const lp=world.worldToLocal(new THREE.Vector3(cc.x+ox,o.in?b.min.y+bz.y*(isGrabM(objOf(ci).m)?0.06:0.32):b.max.y,cc.z+oz));pivots[o.id].position.copy(lp);o.p=[+lp.x.toFixed(3),+lp.y.toFixed(3),+lp.z.toFixed(3)]}for(const id in pivots)if(isGrabM(objOf(id).m))pivots[id].userData.on=objOf(id).on||null;$('scnName').value=scn.name||'';setOpt();renderSel();renderSteps();fxSync();devReset();save()}
const nm=o=>o.name||(NAME[o.m]?NAME[o.m][lang==='pt'?0:1]:(libE(o.m)?libE(o.m).name:o.m));

/* ---------- camera ---------- */
function editorCam(){cam.position.set(3.05*S,1.75*S,-0.2*S);orbit.target.set(1.4*S,0.4*S,-2.7*S);orbit.update()}
function playView(){cam.position.set(3.35*S,1.45*S,-0.55*S);orbit.target.set(1.55*S,0.35*S,-2.85*S);orbit.update()}
function learnerView(){cam.position.set(1.45*S,0.80*S,-2.35*S);orbit.target.set(1.3*S,0.5*S,-3.6*S);orbit.update()}
function resize(){if(R.xr.isPresenting)return;const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
new ResizeObserver(resize).observe(view);


/* ---------- class-made 3D objects (OBJ / STL / GLB) ---------- */
const libE=m=>scn&&scn.lib&&scn.lib.find(e=>e.id===m);
const isCont=m=>CONT.includes(m)||!!(libE(m)&&libE(m).cont);
const isGrabM=m=>/^(prop|f_)/.test(m||'')||GRABF.includes(m)||!!(libE(m)&&libE(m).grab);
const memM={};
const idb=(()=>{let p=null;const db=()=>p||(p=new Promise((res,rej)=>{const r=indexedDB.open('rehearse',1);r.onupgradeneeded=()=>r.result.createObjectStore('models');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
 const tx=async(mode,f)=>{const d=await db();return new Promise((res,rej)=>{const t=d.transaction('models',mode);const q=f(t.objectStore('models'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)})};
 return{get:k=>tx('readonly',s=>s.get(k)).catch(()=>null),put:(k,v)=>tx('readwrite',s=>s.put(v,k)).catch(()=>null),del:k=>tx('readwrite',s=>s.delete(k)).catch(()=>null)}})();
async function modelData(id){return memM[id]||(memM[id]=await idb.get(id))}
const b64e=buf=>{const u=new Uint8Array(buf);let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
const b64d=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
async function parse3D(kind,buf,col){let g;if(kind==='stl'){const geo=new STLLoader().parse(buf);geo.computeVertexNormals();g=new THREE.Group();g.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:col,roughness:0.6,vertexColors:!!geo.attributes.color})))}
 else if(kind==='obj'){g=new OBJLoader().parse(new TextDecoder().decode(buf));g.traverse(o=>{if(o.isMesh||o.isLine||o.isPoints){if(!o.isMesh){o.visible=false;return}o.material=new THREE.MeshStandardMaterial({color:col,roughness:0.6});if(!o.geometry.attributes.normal)o.geometry.computeVertexNormals()}})}
 else{g=(await loader.parseAsync(buf,'')).scene}
 let tri=0;g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;const gm=o.geometry;tri+=(gm.index?gm.index.count:gm.attributes.position.count)/3}});return {g,tri:Math.round(tri)}}
function fit3D(g,e){const w=new THREE.Group();if(e.up)g.rotation.x=-Math.PI/2;w.add(g);w.updateMatrixWorld(true);let b=new THREE.Box3().setFromObject(w);const z=b.getSize(new THREE.Vector3());const h=Math.max(1,+e.h||20)/100/S;g.scale.multiplyScalar(h/Math.max(z.y,1e-6));w.updateMatrixWorld(true);b=new THREE.Box3().setFromObject(w);return {sc:w,b}}
async function customM(m){const e=libE(m),d=await modelData(m);if(!e||!d){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.BoxGeometry(0.1,0.1,0.1),new THREE.MeshStandardMaterial({color:0x9aa3b5})));g.children[0].position.y=0.05;return {sc:g,b:new THREE.Box3().setFromObject(g)}}
 const {g}=await parse3D(e.kind,d.buf,e.col||'#d0d6e2');return fit3D(g,e)}
/* ---------- library ---------- */
const thumbs={};let thumbR=null;
async function thumb(m){if(thumbs[m])return thumbs[m];if(!thumbR){thumbR=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});thumbR.setSize(200,156);thumbR.outputColorSpace=THREE.SRGBColorSpace;thumbR.toneMapping=THREE.ACESFilmicToneMapping}
 const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xffffff,0x887766,2.3));const d=new THREE.DirectionalLight(0xffffff,2);d.position.set(2,3,3);s.add(d);const {sc,b}=await loadM(m);s.add(sc.clone(true));const c=b.getCenter(new THREE.Vector3()),z=b.getSize(new THREE.Vector3()).length();const k=new THREE.PerspectiveCamera(30,200/156,0.01,50);k.position.copy(c).add(new THREE.Vector3(0.7,0.55,1).multiplyScalar(z*1.45));k.lookAt(c);thumbR.render(s,k);thumbs[m]=thumbR.domElement.toDataURL();return thumbs[m]}
function renderTabs(){$('tabs').innerHTML=T[lang].packs.map((p,i)=>`<button class="tab${i===pack?' on':''}" data-i="${i}">${p}</button>`).join('')}
async function renderLib(){const g=$('lib');const cust=pack===CUST;const items=cust?((scn&&scn.lib)||[]).map(e=>[e.id,CUST,e.name,e.name,1]):LIB.filter(r=>r[1]===pack);$('libCount').textContent=items.length+' '+t('objects');
 const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 g.innerHTML=(cust?`<button class="it imp" id="bImp" type="button"><span>${t('imp')}</span></button>`:'')+items.map(r=>`<div class="it" draggable="true" tabindex="0" role="button" data-m="${r[0]}" data-s="${r[4]||1}"><img alt="" data-m="${r[0]}"><div>${esc(lang==='pt'?r[2]:r[3])}</div>${cust?`<button class="x" type="button" data-del="${r[0]}" title="${t('delLib')}" aria-label="${t('delLib')}">×</button>`:''}</div>`).join('');
 for(const im of g.querySelectorAll('img')){im.src=await thumb(im.dataset.m)}}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;pack=+b.dataset.i;renderTabs();renderLib()});
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
function hitAt(cx,cy,targets){const r=cv.getBoundingClientRect();ndc.set(((cx-r.left)/r.width)*2-1,-((cy-r.top)/r.height)*2+1);ray.setFromCamera(ndc,cam);return ray.intersectObjects(targets,true)[0]}
async function placeNew(m,s,cx,cy){const r=cv.getBoundingClientRect();if(cx==null){cx=r.left+r.width/2;cy=r.top+r.height/2}
 const h=hitAt(cx,cy,[room,objG]);let p=h?world.worldToLocal(h.point.clone()):new THREE.Vector3(2,0,-1.5);if(h&&h.face){const nrm=h.face.normal.clone().transformDirection(h.object.matrixWorld);if(nrm.y<0.5)p.y=0}
 p.x=Math.min(4.8,Math.max(0.1,p.x));p.z=Math.min(-0.1,Math.max(-3.8,p.z));
 const o={id:'u'+Date.now().toString(36),m,p:[+p.x.toFixed(3),+p.y.toFixed(3),+p.z.toFixed(3)],r:0,s:+s||1,name:null};scn.objs.push(o);await addPivot(o);select(o.id);save()}
$('lib').addEventListener('click',e=>{if(e.target.closest('#bImp')){openImp();return}const dl=e.target.closest('[data-del]');if(dl){delLib(dl.dataset.del);return}const it=e.target.closest('.it');if(it&&it.dataset.m)placeNew(it.dataset.m,it.dataset.s)});
$('lib').addEventListener('keydown',e=>{const it=e.target.closest('.it');if(it&&(e.key==='Enter'||e.key===' ')){e.preventDefault();placeNew(it.dataset.m,it.dataset.s)}});
$('lib').addEventListener('dragstart',e=>{const it=e.target.closest('.it');if(it){e.dataTransfer.setData('text/plain',it.dataset.m+'|'+it.dataset.s);e.dataTransfer.effectAllowed='copy'}});
view.addEventListener('dragover',e=>{e.preventDefault()});
view.addEventListener('drop',e=>{e.preventDefault();const d=(e.dataTransfer.getData('text/plain')||'').split('|');if(d[0])placeNew(d[0],d[1],e.clientX,e.clientY)});

/* ---------- selection & inspector ---------- */
function pivotOf(obj){while(obj&&obj.parent!==objG)obj=obj.parent;return obj&&obj.userData.id}
function updSelBox(){if(!sel||!pivots[sel]){selBox.visible=false;return}selBox.box.setFromObject(pivots[sel]);selBox.visible=mode==='edit'}
function select(id){sel=id&&pivots[id]?id:null;if(sel&&mode==='edit')tc.attach(pivots[sel]);else tc.detach();updSelBox();renderSel();renderSteps()}
function curSi(){if(!sel)return -1;if(scn.steps[selSi]&&scn.steps[selSi].o===sel)return selSi;return scn.steps.findIndex(s=>s.o===sel)}
function renderSel(){if(!scn)return;const o=sel&&scn.objs.find(x=>x.id===sel);$('selNone').hidden=!!o;$('selBox').hidden=!o;const si=o?curSi():-1;
 if(o){$('selName').value=nm(o);$('selStep').textContent=t('addStep');$('selStep').disabled=false;renderFx(o)}
 $('stepSec').hidden=si<0;if(si>=0){const st=scn.steps[si];$('stepK').textContent=t('stepOf',{n:si+1,m:scn.steps.length});$('stepText').value=st.x;$('stepAct').value=st.a||'touch';const tg=$('stepTgt');tg.hidden=st.a!=='carry';$('stepTgtL').hidden=st.a!=='carry';tg.innerHTML=scn.objs.filter(x=>x.id!==st.o).map(x=>`<option value="${x.id}">${nm(x).replace(/</g,'&lt;')}</option>`).join('');if(st.t)tg.value=st.t}}

const escH=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function renderFx(o){const f=$('selFx');if(!o)return;$('runRow').hidden=!DEV[o.m];$('selRun').setAttribute('aria-pressed',!!o.run);f.value=o.fx||'';const on=!!o.fx;$('selFxBy').hidden=!on;$('selFxByL').hidden=!on;if(on){$('selFxBy').innerHTML=scn.objs.map(x=>`<option value="${x.id}">${escH(nm(x))}</option>`).join('');$('selFxBy').value=o.fxBy&&scn.objs.some(x=>x.id===o.fxBy)?o.fxBy:o.id}}
$('selFx').addEventListener('change',e=>{const o=scn.objs.find(x=>x.id===sel);if(!o)return;if(e.target.value)o.fx=e.target.value;else{delete o.fx;delete o.fxBy}renderFx(o);fxSync();save()});
$('selRun').onclick=()=>{const o=scn.objs.find(x=>x.id===sel);if(!o)return;if(o.run)delete o.run;else o.run=true;renderFx(o);devReset();save()};
$('selFxBy').addEventListener('change',e=>{const o=scn.objs.find(x=>x.id===sel);if(!o)return;if(e.target.value===o.id)delete o.fxBy;else o.fxBy=e.target.value;save()});
$('stepAct').addEventListener('change',e=>{const si=curSi();if(si<0)return;const st=scn.steps[si];st.a=e.target.value;if(st.a==='carry'&&!st.t){const f=scn.objs.find(x=>x.id!==st.o);if(f)st.t=f.id}renderSel();save()});
$('stepTgt').addEventListener('change',e=>{const si=curSi();if(si<0)return;scn.steps[si].t=e.target.value;save()});
$('selName').addEventListener('input',e=>{const o=scn.objs.find(x=>x.id===sel);if(o){o.name=e.target.value;renderSteps();save()}});
$('selStep').addEventListener('click',()=>{const o=scn.objs.find(x=>x.id===sel);if(!o)return;scn.steps.push({o:o.id,a:'touch',x:(lang==='pt'?'Toca em: ':'Touch: ')+nm(o).toLowerCase()});selSi=scn.steps.length-1;renderSel();renderSteps();save();$('stepText').focus();$('stepText').select()});
$('stepText').addEventListener('input',e=>{const i=curSi();if(i>=0){scn.steps[i].x=e.target.value;const tt=$('steps').querySelector('.tt[data-i="'+i+'"]');if(tt)tt.textContent=e.target.value;save()}});
let down=null;
cv.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
cv.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5||tc.dragging)return;down=null;const h=hitAt(e.clientX,e.clientY,[objG]);const id=h?pivotOf(h.object):null;if(mode==='edit')select(id);else choose(id)});
$('tMove').onclick=()=>{tc.setMode('translate');tc.showY=true;$('tMove').classList.add('on');$('tRot').classList.remove('on')};
$('tRot').onclick=()=>{tc.setMode('rotate');tc.showX=false;tc.showZ=false;tc.showY=true;$('tRot').classList.add('on');$('tMove').classList.remove('on')};
$('tMove').addEventListener('click',()=>{tc.showX=true;tc.showZ=true});
$('tDel').onclick=()=>{if(!sel)return;const id=sel;select(null);objG.remove(pivots[id]);delete pivots[id];scn.objs=scn.objs.filter(o=>o.id!==id);scn.steps=scn.steps.filter(s=>s.o!==id);fxSync();renderSteps();save()};
$('tDup').onclick=async()=>{const o=scn.objs.find(x=>x.id===sel);if(!o)return;syncFromPivot(sel);const c={...o,id:'u'+Date.now().toString(36),p:[o.p[0]+0.3,o.p[1],o.p[2]+0.2]};scn.objs.push(c);await addPivot(c);select(c.id);save()};
$('tSnap').onclick=()=>{snapOn=!snapOn;$('tSnap').classList.toggle('on',snapOn);if(snapOn&&sel){dropOnSurface(sel);syncFromPivot(sel);save()}};
$('tCam').onclick=()=>{learnerCam=!learnerCam;learnerCam?learnerView():editorCam();$('tCam').textContent=learnerCam?t('camE'):t('cam')};
addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(mode==='edit'){if(e.key==='Delete'||e.key==='Backspace'){$('tDel').click()}else if(e.key==='w')$('tMove').click();else if(e.key==='e')$('tRot').click()}else if(scn.scan){if(e.key===' '){e.preventDefault();scanNext()}else if(e.key==='Enter'){e.preventDefault();choose(scanList[scanI])}}});

/* ---------- steps ---------- */
async function renderSteps(){if(!scn)return;const box=$('steps');if(!scn.steps.length){box.innerHTML=`<div class="empty">${t('noSteps')}</div>`;return}
 box.innerHTML=scn.steps.map((s,i)=>{const o=scn.objs.find(x=>x.id===s.o);return `<div class="st${i===curSi()?' on':''}" data-o="${s.o}" data-k="${i}" tabindex="0" role="button"><span class="n">${i+1}</span><div><div class="tt"></div><div class="ob"></div></div><div class="ar"><button data-a="u" aria-label="up">▲</button><button data-a="d" aria-label="down">▼</button><button data-a="x" aria-label="remove">✕</button></div></div>`}).join('');
 [...box.children].forEach((c,i)=>{const s=scn.steps[i],o=scn.objs.find(x=>x.id===s.o);const tt=c.querySelector('.tt');tt.textContent=s.x;tt.contentEditable='true';tt.spellcheck=true;tt.dataset.i=i;const tg=s.a==='carry'&&scn.objs.find(x=>x.id===s.t);c.querySelector('.ob').textContent=(o?nm(o):'?')+(s.a==='open'?' · '+t('aOpen').toLowerCase():s.a==='close'?' · '+t('aClose').toLowerCase():tg?' → '+nm(tg):'')})}
$('steps').addEventListener('input',e=>{const tt=e.target.closest('.tt');if(!tt)return;const st=scn.steps[+tt.dataset.i];if(!st)return;st.x=tt.textContent;if(+tt.dataset.i===curSi())$('stepText').value=st.x;save()});
$('steps').addEventListener('keydown',e=>{if(e.target.closest('.tt')&&e.key==='Enter'){e.preventDefault();e.target.blur()}});
$('steps').addEventListener('click',e=>{const c=e.target.closest('.st');if(!c)return;selSi=+c.dataset.k;if(e.target.closest('.tt')){sel=c.dataset.o;if(pivots[sel]&&mode==='edit')tc.attach(pivots[sel]);updSelBox();renderSel();[...$('steps').children].forEach(x=>x.classList.toggle('on',+x.dataset.k===selSi));return}const i=selSi;const a=e.target.dataset.a;
 if(a==='u'&&i>0)[scn.steps[i-1],scn.steps[i]]=[scn.steps[i],scn.steps[i-1]];else if(a==='d'&&i<scn.steps.length-1)[scn.steps[i+1],scn.steps[i]]=[scn.steps[i],scn.steps[i+1]];else if(a==='x'){scn.steps.splice(i,1);selSi=-1}else{select(c.dataset.o);return}
 if(a==='u'&&i>0)selSi=i-1;else if(a==='d'&&i<scn.steps.length-1)selSi=i+1;
 renderSteps();renderSel();save()});

/* ---------- options ---------- */
function setOpt(){$('oVoice').setAttribute('aria-pressed',!!scn.voice);$('oScan').setAttribute('aria-pressed',!!scn.scan);$('oCalm').setAttribute('aria-pressed',!!scn.calm);$('bCalm').classList.toggle('on',!!scn.calm);document.body.classList.toggle('calm',!!scn.calm);document.body.classList.toggle('scan',!!scn.scan);renderLv()}
function renderLv(){if(!scn)return;document.querySelectorAll('#lv button').forEach(b=>b.classList.toggle('on',+b.dataset.v===scn.lv));$('lvHelp').textContent=t('lvH'+scn.lv)}
$('lv').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;scn.lv=+b.dataset.v;renderLv();save();if(mode==='play')showStep()});
const tog=k=>()=>{scn[k]=!scn[k];setOpt();save();if(mode==='play'){if(k==='scan')resetScan();showStep()}};
$('oVoice').onclick=tog('voice');$('oScan').onclick=tog('scan');$('oCalm').onclick=tog('calm');$('bCalm').onclick=tog('calm');
$('scnName').addEventListener('input',e=>{scn.name=e.target.value;save()});
$('bLang').onclick=()=>{lang=lang==='pt'?'en':'pt';try{localStorage.setItem('rehearse.lang',lang)}catch(e){}applyText();if(mode==='play')showStep()};


/* ---------- effects: steam / smoke that stop when the learner acts ---------- */
const fxTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(0.5,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const fxG={};let fxOff=new Set();
function fxClear(){for(const id in fxG){scene.remove(fxG[id]);delete fxG[id]}fxOff=new Set()}
function fxSync(){if(!scn)return;for(const id in fxG){const o=scn.objs.find(x=>x.id===id);if(!o||!o.fx||fxOff.has(id)||!pivots[id]||fxG[id].userData.k!==o.fx){scene.remove(fxG[id]);delete fxG[id]}}
 for(const o of scn.objs){if(o.fx&&!fxOff.has(o.id)&&pivots[o.id]&&!fxG[o.id]){const g=new THREE.Group(),smoke=o.fx==='smoke';g.userData.k=o.fx;for(let i=0;i<18;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:fxTex,color:smoke?0x3f434a:0xffffff,transparent:true,depthWrite:false,opacity:0}));sp.userData.ph=i/18;sp.userData.a=i*2.4;g.add(sp)}scene.add(g);fxG[o.id]=g}}}
function fxStop(st){if(!st||!scn)return;let ch=false;for(const o of scn.objs)if(o.fx&&(o.fxBy||o.id)===st.o){fxOff.add(o.id);ch=true}if(ch)fxSync()}
const FV1=new THREE.Vector3(),FV2=new THREE.Vector3();
function fxTick(k){for(const id in fxG){const g=fxG[id],p=pivots[id];if(!p)continue;const b=new THREE.Box3().setFromObject(p),c=b.getCenter(FV1),z=b.getSize(FV2),w=Math.max(z.x,z.z),smoke=g.userData.k==='smoke',calm=scn&&scn.calm;const rise=(smoke?1.0:0.55)*S,spd=(smoke?0.32:0.24)*(calm?0.6:1);
 for(const sp of g.children){const t=(k*spd+sp.userData.ph)%1,a=sp.userData.a+k*0.7;sp.position.set(c.x+Math.cos(a)*w*0.22*t,b.max.y+t*rise,c.z+Math.sin(a)*w*0.22*t);sp.scale.setScalar((w*0.45+t*(smoke?0.55:0.3)*S)*(0.55+0.45*t));sp.material.opacity=(smoke?(calm?0.35:0.6):0.45)*Math.sin(Math.PI*t)}}}

/* ---------- devices that work: water, microwave, coffee, hob, washing machine, hood ---------- */
const DEV={kitchenMicrowave:'micro',kitchenCoffeeMachine:'coffee',kitchenSink:'water',bathroomSink:'water',bathroomSinkSquare:'water',bathroomCabinetDrawer:'water',kitchenStove:'burner',kitchenStoveElectric:'burner',washer:'drum',dryer:'drum',washerDryerStacked:'drum',hoodModern:'hood',kitchenBlender:'shake',toaster:'toast'};
const TIMED={micro:5,coffee:4,shake:3,toast:4};
const isDev=id=>!!DEV[(scn.objs.find(x=>x.id===id)||{}).m];
const dev={};
const stripeTex=(c1,c2)=>{const c=document.createElement('canvas');c.width=16;c.height=64;const g=c.getContext('2d');for(let i=0;i<8;i++){g.fillStyle=i%2?c1:c2;g.fillRect(0,i*8,16,8)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
const swirlTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#2c5f9e';g.beginPath();g.arc(64,64,64,0,7);g.fill();for(let i=0;i<6;i++){g.fillStyle=['#e8f1fb','#7fb8ef','#f4a261','#ffffff','#5aa0e8','#d9e7f7'][i];g.beginPath();g.ellipse(64+Math.cos(i)*30,64+Math.sin(i)*30,22,10,i,0,7);g.fill()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
const noRay=o=>{o.traverse(m=>{m.raycast=()=>{}})};
const BM=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1});
function topVertex(p){const inv=new THREE.Matrix4().copy(p.matrixWorld).invert(),v=new THREE.Vector3();let best=null;p.children[0].traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld).applyMatrix4(inv);if(!best||v.y>best.y)best=v.clone()}});return best}
function basinBelow(p,lp){const w=p.localToWorld(lp.clone());const rc=new THREE.Raycaster(w,new THREE.Vector3(0,-1,0));const h=rc.intersectObject(p.children[0],true)[0];return h?p.worldToLocal(h.point.clone()).y:0}
function stream(len,r,col,op){const tex=stripeTex(col[0],col[1]);tex.repeat.set(1,Math.max(1,len*14));const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.15,len,10,1,true),new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:op,depthWrite:false}));m.userData.tex=tex;return m}
function devBuild(id,k){const p=pivots[id];if(!p)return null;p.updateMatrixWorld(true);const z=p.userData.size,g=new THREE.Group();const d={k,g,p,on:false,t0:0,parts:{}};
 if(k==='water'||k==='coffee'){let st,end;if(k==='water'){const tv=topVertex(p)||new THREE.Vector3(0,z.y,0);st=new THREE.Vector3(tv.x,tv.y-0.012,tv.z+Math.min(0.06,z.z*0.16));end=basinBelow(p,st)}else{st=new THREE.Vector3(0,z.y*0.62,z.z*0.18);end=z.y*0.16}
  const len=Math.max(0.02,st.y-end),s=stream(len,k==='water'?0.008:0.004,k==='water'?['#e4f5ff','#a9dcfa']:['#5b3418','#3b200d'],k==='water'?0.85:0.95);s.position.set(st.x,end+len/2,st.z);g.add(s);d.parts.s=s;
  if(k==='water'){const sp=new THREE.Mesh(new THREE.CircleGeometry(0.03,20),BM(0xe6f6ff,0.55));sp.rotation.x=-Math.PI/2;sp.position.set(st.x,end+0.002,st.z);g.add(sp);d.parts.sp=sp}}
 else if(k==='micro'){const w=new THREE.Mesh(new THREE.PlaneGeometry(z.x*0.56,z.y*0.62),BM(0xffd47a,0.55));w.position.set(-z.x*0.12,z.y*0.5,z.z/2+0.004);g.add(w);const pl=new THREE.Mesh(new THREE.CircleGeometry(z.y*0.22,24),BM(0xfff3d6,0.8));pl.position.set(-z.x*0.12,z.y*0.42,z.z/2+0.005);g.add(pl);d.parts.pl=pl;d.parts.w=w}
 else if(k==='burner'){d.parts.b=[];for(const [x,zz] of [[-0.1,-0.1],[0.1,-0.1],[-0.1,0.09],[0.1,0.09]]){const b=new THREE.Mesh(new THREE.RingGeometry(0.018,0.05,28),BM(0xff4a1c,0.9));b.rotation.x=-Math.PI/2;b.position.set(x*z.x/0.43,z.y+0.003,zz*z.z/0.45);g.add(b);d.parts.b.push(b)}}
 else if(k==='drum'){const r=Math.min(z.x,z.y)*0.27,dk=new THREE.Mesh(new THREE.CircleGeometry(r,32),new THREE.MeshBasicMaterial({map:swirlTex,transparent:true,opacity:0.92}));dk.position.set(0,z.y*(k==='drum'&&z.y>0.8?0.27:0.52),z.z/2+0.006);g.add(dk);d.parts.dk=dk}
 else if(k==='hood'){const l=new THREE.Mesh(new THREE.PlaneGeometry(z.x*0.8,z.z*0.55),new THREE.MeshBasicMaterial({color:0xfff1c4,side:THREE.DoubleSide}));l.rotation.x=Math.PI/2;l.position.set(0,-0.003,0);g.add(l)}
 else if(k==='toast'){for(const x of [-0.035,0.035]){const t=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.012,z.z*0.6),BM(0xff6a2a,0.9));t.position.set(x*z.x/0.15,z.y+0.004,0);g.add(t)}}
 noRay(g);g.visible=false;p.add(g);return d}
function devSet(id,on,quiet){const m=(scn.objs.find(x=>x.id===id)||{}).m,k=DEV[m];if(!k||!pivots[id])return;const d=dev[id]||(dev[id]=devBuild(id,k));if(!d)return;if(d.on===on)return;d.on=on;d.g.visible=on;d.t0=clock.getElapsedTime();if(!on){const inn=d.p.children[0];if(inn&&inn.userData.base)inn.position.copy(inn.userData.base)}if(!quiet)devSound(id,on?k:null)}
function devClear(){for(const id in dev){devSound(id,null);const d=dev[id];if(d&&d.g.parent)d.g.parent.remove(d.g);delete dev[id]}}
function devReset(){for(const id in dev)devSet(id,false,true);for(const id in dev)devSound(id,null);if(!scn)return;for(const o of scn.objs)if(o.run&&DEV[o.m])devSet(o.id,true,mode!=='play')}
function devTick(k){for(const id in dev){const d=dev[id];if(!d.on)continue;const t=k-d.t0,P=d.parts,calm=scn&&scn.calm;
 if(P.s)P.s.userData.tex.offset.y=-k*(d.k==='water'?2.2:1.2);if(P.sp)P.sp.scale.setScalar(0.8+0.25*Math.sin(k*18));
 if(P.pl)P.pl.rotation.z=k*1.4;if(P.w)P.w.material.opacity=0.5+0.06*Math.sin(k*7);
 if(P.b)P.b.forEach((b,i)=>{b.material.opacity=0.75+0.2*Math.sin(k*9+i*1.7)});
 if(P.dk)P.dk.rotation.z=-k*(calm?3:6);
 if(d.k==='drum'||d.k==='shake'){const inn=d.p.children[0];if(inn){if(!inn.userData.base)inn.userData.base=inn.position.clone();const a=(d.k==='shake'?0.004:0.0025)*(calm?0.4:1);inn.position.set(inn.userData.base.x+Math.sin(k*61)*a,inn.userData.base.y,inn.userData.base.z+Math.cos(k*53)*a)}}
 const lim=TIMED[d.k];if(lim&&t>lim){devSet(id,false,true);devSound(id,null);if(d.k==='micro'||d.k==='toast')ding()}}}
/* sound: soft water noise, low hum; quieter in calm mode, none when the voice is off */
const snd={};
function devSound(id,k){try{if(snd[id]){const s=snd[id];s.g.gain.setTargetAtTime(0.0001,actx.currentTime,0.08);setTimeout(()=>{try{s.src.stop()}catch(e){}},400);delete snd[id]}
 if(!k||!scn||!scn.voice||k==='hood'||k==='burner')return;actx=actx||new AudioContext();const g=actx.createGain(),v=(scn.calm?0.4:1);let src;
 if(k==='water'||k==='coffee'){const b=actx.createBuffer(1,actx.sampleRate*2,actx.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;src=actx.createBufferSource();src.buffer=b;src.loop=true;const f=actx.createBiquadFilter();f.type='bandpass';f.frequency.value=k==='water'?1400:700;f.Q.value=0.7;src.connect(f).connect(g);g.gain.value=0.0001;g.gain.setTargetAtTime((k==='water'?0.05:0.03)*v,actx.currentTime,0.1)}
 else{src=actx.createOscillator();src.type=k==='shake'?'sawtooth':'sine';src.frequency.value=k==='shake'?180:k==='drum'?70:110;src.connect(g);g.gain.value=0.0001;g.gain.setTargetAtTime((k==='shake'?0.012:0.03)*v,actx.currentTime,0.1)}
 g.connect(actx.destination);src.start();snd[id]={src,g}}catch(e){}}
function ding(){if(!scn||!scn.voice)return;try{actx=actx||new AudioContext();for(const [f,d] of [[1318,0],[1760,0.18]]){const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;g.gain.setValueAtTime(0.0001,actx.currentTime+d);g.gain.exponentialRampToValueAtTime(scn.calm?0.04:0.12,actx.currentTime+d+0.02);g.gain.exponentialRampToValueAtTime(0.0001,actx.currentTime+d+0.9);o.connect(g).connect(actx.destination);o.start(actx.currentTime+d);o.stop(actx.currentTime+d+1)}}catch(e){}}

/* ---------- gentle motion: things glide and fall into place (slow gravity, small bounce) ---------- */
const tw=[];const G=9.81*0.35; // m/s², a third of real gravity
function tweenTo(p,from,to,kind){for(let i=tw.length-1;i>=0;i--)if(tw[i].p===p)tw.splice(i,1);const h=Math.max(0,from.y-to.y)*S,dist=from.distanceTo(to);if(dist<1e-4)return;
 let dur=kind==='fall'?Math.max(0.22,Math.sqrt(2*h/G)):kind==='lift'?0.25:0.45+Math.min(0.35,dist*0.25);if(scn&&scn.calm)dur*=1.4;
 p.position.copy(from);tw.push({p,from:from.clone(),to:to.clone(),t:0,dur,kind,bh:kind==='fall'&&!(scn&&scn.calm)?Math.min(0.02,h/S*0.05):0,ah:kind==='arc'?0.06+dist*0.12:0})}
function twTick(dt){for(let i=tw.length-1;i>=0;i--){const a=tw[i];a.t+=dt/a.dur;const u=Math.min(1,a.t),p=a.p.position;
 if(a.kind==='fall'){p.lerpVectors(a.from,a.to,u);p.y=a.from.y+(a.to.y-a.from.y)*u*u;if(u>=1){const b=(a.t-1)/(0.25/a.dur);if(a.bh&&b<1)p.y=a.to.y+Math.sin(Math.PI*b)*a.bh;else{p.copy(a.to);tw.splice(i,1)}}}
 else{const e=a.kind==='lift'?1-Math.pow(1-u,3):u<0.5?2*u*u:1-Math.pow(-2*u+2,2)/2;p.lerpVectors(a.from,a.to,e);if(a.ah)p.y+=Math.sin(Math.PI*u)*a.ah;if(u>=1){p.copy(a.to);tw.splice(i,1)}}}}

/* ---------- live landing preview while holding something ---------- */
const ghostG=new THREE.Group();world.add(ghostG);
const ghostMat=new THREE.MeshBasicMaterial({color:0x9ec5ff,transparent:true,opacity:0.38,depthWrite:false});
const landRing=new THREE.Mesh(new THREE.RingGeometry(0.78,1,48),new THREE.MeshBasicMaterial({color:0x9ec5ff,transparent:true,opacity:0.85,depthWrite:false,depthTest:false,side:THREE.DoubleSide}));landRing.rotation.x=-Math.PI/2;landRing.renderOrder=12;ghostG.add(landRing);
const landDot=new THREE.Mesh(new THREE.CircleGeometry(1,40),new THREE.MeshBasicMaterial({color:0x9ec5ff,transparent:true,opacity:0.22,depthWrite:false,depthTest:false,side:THREE.DoubleSide}));landDot.rotation.x=-Math.PI/2;landDot.renderOrder=11;ghostG.add(landDot);
const tgtBox=new THREE.Box3Helper(new THREE.Box3(),0x9ec5ff);tgtBox.material.transparent=true;tgtBox.material.depthTest=false;tgtBox.renderOrder=13;scene.add(tgtBox);
const dropLine=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:0x9ec5ff,transparent:true,opacity:0.7,depthTest:false}));dropLine.renderOrder=12;scene.add(dropLine);
let ghost=null,ghostFor=null,mouseXY=null;
[ghostG,tgtBox,dropLine].forEach(o=>{o.visible=false;noRay(o)});
function previewHide(){ghostG.visible=false;tgtBox.visible=false;dropLine.visible=false}
function ghostOf(id){if(ghostFor===id&&ghost)return ghost;if(ghost)ghostG.remove(ghost);const g=new THREE.Group();const inner=pivots[id].children[0].clone(true);inner.traverse(o=>{if(o.isMesh)o.material=ghostMat});g.add(inner);noRay(g);ghostG.add(g);ghost=g;ghostFor=id;return g}
let dragPv=false;
function previewEdit(){const p=pivots[sel];if(!p){previewHide();return}p.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(p),org=p.getWorldPosition(new THREE.Vector3());const wv=new THREE.Vector3(org.x,surfaceAt(org.x,org.z,b.min.y,b.max.y,[p]),org.z);if(world.worldToLocal(wv.clone()).y<0)wv.y=world.localToWorld(new THREE.Vector3()).y;
 [ghostMat,landRing.material,landDot.material,dropLine.material].forEach(m=>m.color.setHex(0x9ec5ff));const g=ghostOf(sel),o=objOf(sel),lp=world.worldToLocal(wv.clone());g.position.copy(lp);g.rotation.set(0,p.rotation.y,0);g.scale.setScalar(o.s||1);
 const sz=p.userData.size,r=Math.max(sz.x,sz.z)*(o.s||1)*0.62+0.025;landRing.position.set(lp.x,lp.y+0.004,lp.z);landRing.scale.setScalar(r);landDot.position.copy(landRing.position);landDot.scale.setScalar(r*0.8);landRing.material.opacity=0.8;
 dropLine.geometry.setFromPoints([new THREE.Vector3(org.x,b.min.y,org.z),wv]);dropLine.visible=b.min.y-wv.y>0.01;tgtBox.visible=false;ghostG.visible=b.min.y-wv.y>0.01}
function preview(){if(mode==='edit'&&dragPv&&snapOn&&tc.mode==='translate'&&sel){previewEdit();return}
 if(mode!=='play'||finished||!holding||!pivots[holding]||scan()){previewHide();return}
 const id=holding,p=pivots[id],o=objOf(id);let pl=null;
 if(grabC)pl=planDrop(grabC,id);else{if(!mouseXY){previewHide();return}const h=hitAt(mouseXY[0],mouseXY[1],[objG]);const t=h?pivotOf(h.object):null;const s=scn.steps[si];pl=t&&t!==id?{tgt:t,place:canPlace(id,t),ok:!!(s&&s.o===id&&t===s.t)}:{tgt:null,place:false,ok:false};if(!pl.place){previewHide();return}}
 const isOk=pl.ok&&scn.lv>=1,col=isOk?0x22c55e:0x9ec5ff;[ghostMat,landRing.material,landDot.material,tgtBox.material,dropLine.material].forEach(m=>m.color.setHex(col));
 const g=ghostOf(id);let wv,rot;
 if(pl.place){wv=placeSpot(id,pl.tgt,riders(id)).v;rot=0;tgtBox.box.setFromObject(pivots[pl.tgt]);tgtBox.visible=true}
 else{p.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(p),org=p.getWorldPosition(new THREE.Vector3());wv=new THREE.Vector3(org.x,surfaceAt(org.x,org.z,b.min.y,b.max.y,[p]),org.z);if(world.worldToLocal(wv.clone()).y<0)wv.y=world.localToWorld(new THREE.Vector3()).y;rot=o.r||0;tgtBox.visible=false}
 const lp=world.worldToLocal(wv.clone());g.position.copy(lp);g.rotation.set(0,rot,0);g.scale.setScalar(o.s||1);
 const sz=p.userData.size,r=Math.max(sz.x,sz.z)*(o.s||1)*0.62+0.025;landRing.position.set(lp.x,lp.y+0.004,lp.z);landRing.scale.setScalar(r);landDot.position.copy(landRing.position);landDot.scale.setScalar(r*0.8);
 const k=clock.getElapsedTime();landRing.material.opacity=scn.calm?0.75:0.6+0.3*Math.sin(k*5);
 const from=new THREE.Box3().setFromObject(p).getCenter(new THREE.Vector3());dropLine.geometry.setFromPoints([from,wv.clone().add(new THREE.Vector3(0,0.01,0))]);dropLine.visible=!!grabC;
 ghostG.visible=true}
cv.addEventListener('pointermove',e=>{mouseXY=[e.clientX,e.clientY]});cv.addEventListener('pointerleave',()=>{mouseXY=null});

/* ---------- play ---------- */
let si=0,tries=0,extra=0,t0=0,finished=false,scanList=[],scanI=0,holding=null,grabC=null;
const anims=[];
function doorOf(id){const p=pivots[id];if(!p)return null;if(p.userData.hinge)return p.userData.hinge;const ds=[];p.traverse(o=>{if(o!==p&&/door/i.test(o.name||''))ds.push(o)});const d=ds.find(o=>/fridge|washer|dryer/i.test(o.name))||ds[0];if(!d)return null;const par=d.parent;par.updateMatrixWorld(true);const b=new THREE.Box3();d.traverse(o=>{if(o.isMesh){o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);b.union(bb)}});const inv=new THREE.Matrix4().copy(par.matrixWorld).invert();b.applyMatrix4(inv);const h=new THREE.Group();h.position.set(b.min.x,0,b.max.z);par.add(h);h.attach(d);p.userData.hinge=h;return h}
function openDoor(id,open=true){const h=doorOf(id);if(!h)return;anims.push({h,from:h.rotation.y,to:open?-1.9:0,t:0})}
function dropRiders(p){[...p.children].filter(ch=>ch.userData&&ch.userData.id).forEach(ch=>objG.attach(ch))}
function riders(id){return Object.keys(pivots).filter(k=>k!==id&&(pivots[k].userData.in===id||pivots[k].userData.on===id))}
function propHome(id){const o=scn.objs.find(x=>x.id===id),p=pivots[id];if(!o||!p)return;dropRiders(p);objG.attach(p);p.position.fromArray(o.p);p.rotation.set(0,o.r||0,0);p.scale.setScalar(o.s||1);p.userData.in=homeIn(id);p.userData.on=o.on&&pivots[o.on]?o.on:null}
function homeIn(id){const o=scn.objs.find(x=>x.id===id);if(!o)return null;if(o.in&&pivots[o.in])return o.in;if(!isGrabM(o.m))return null;const p=pivots[id];p.updateMatrixWorld(true);const c=new THREE.Box3().setFromObject(p).getCenter(new THREE.Vector3());const k=scn.objs.find(x=>x.id!==id&&isCont(x.m)&&pivots[x.id]&&new THREE.Box3().setFromObject(pivots[x.id]).containsPoint(c));return k?k.id:null}
function resetWorld(){holding=null;grabC=null;tw.length=0;previewHide();for(const id in pivots){const h=pivots[id].userData.hinge;if(h)h.rotation.y=0;if(isGrabM((scn.objs.find(x=>x.id===id)||{}).m))propHome(id)}anims.length=0}
function placeSpot(item,tgt,rs){const c=pivots[tgt];const others=Object.keys(pivots).filter(k=>k!==item&&!rs.includes(k)&&(pivots[k].userData.in===tgt||pivots[k].userData.on===tgt));
 c.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(c),cc=b.getCenter(new THREE.Vector3()),bz=b.getSize(new THREE.Vector3());const m=objOf(tgt).m;const inside=isCont(m)&&!LIDS.includes(objOf(item).m);let y,x=cc.x;
 if(inside){y=b.min.y+bz.y*(m==='trashcan'?0.55:isGrabM(m)?0.06:0.3);const n=others.length;if(n)x+=(n%2?1:-1)*Math.ceil(n/2)*Math.min(bz.x,bz.z)*0.2}
 else{y=b.max.y;for(const k of others){y=Math.max(y,new THREE.Box3().setFromObject(pivots[k]).max.y)}}
 return {v:new THREE.Vector3(x,y,cc.z),inside}}
function placeOn(item,tgt,kind='arc'){const p=pivots[item],c=pivots[tgt];if(!p||!c)return;const rs=riders(item);dropRiders(p);objG.attach(p);rs.forEach(r=>objG.attach(pivots[r]));const before=p.position.clone();p.rotation.set(0,0,0);p.scale.setScalar(objOf(item).s||1);
 const sp=placeSpot(item,tgt,rs);p.position.copy(world.worldToLocal(sp.v));p.userData.in=sp.inside?tgt:null;p.userData.on=sp.inside?null:tgt;
 const d=p.position.clone().sub(before);rs.forEach(r=>pivots[r].position.add(d));tweenTo(p,before,p.position.clone(),kind);rs.forEach(r=>{const q=pivots[r];tweenTo(q,q.position.clone().sub(d),q.position.clone(),kind)})}
function lift(id){const p=pivots[id];if(!p)return;p.position.y+=0.12}
const isItem=(id,item)=>id===item||(pivots[item]&&pivots[item].userData.in===id);
const stepTarget=s=>s.a==='carry'&&holding===s.o?s.t:s.o;
let actx=null;function beep(ok){if(scn.calm&&!ok)return;try{actx=actx||new AudioContext();const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=ok?660:300;g.gain.setValueAtTime(0.0001,actx.currentTime);g.gain.exponentialRampToValueAtTime(scn.calm?0.05:0.15,actx.currentTime+0.02);g.gain.exponentialRampToValueAtTime(0.0001,actx.currentTime+(ok?0.35:0.25));o.connect(g).connect(actx.destination);o.start();o.stop(actx.currentTime+0.4);if(ok){const o2=actx.createOscillator(),g2=actx.createGain();o2.frequency.value=880;g2.gain.setValueAtTime(0.0001,actx.currentTime+0.12);g2.gain.exponentialRampToValueAtTime(scn.calm?0.04:0.12,actx.currentTime+0.14);g2.gain.exponentialRampToValueAtTime(0.0001,actx.currentTime+0.5);o2.connect(g2).connect(actx.destination);o2.start(actx.currentTime+0.12);o2.stop(actx.currentTime+0.55)}}catch(e){}}
function say(x){if(!scn.voice||!('speechSynthesis' in window))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x);u.lang=lang==='pt'?'pt-PT':'en-GB';u.rate=scn.calm?0.85:0.95;speechSynthesis.speak(u)}catch(e){}}
function setMode(m){mode=m;document.body.classList.toggle('play',m==='play');$('mEdit').classList.toggle('on',m==='edit');$('mPlay').classList.toggle('on',m==='play');grid.visible=m==='edit';
 if(m==='play'){tc.detach();selBox.visible=false;learnerCam?learnerView():playView();startTask()}else{clearHl();ring.visible=false;scanRing.visible=false;fxOff=new Set();fxSync();resetWorld();devReset();if(!learnerCam)editorCam();select(sel)}
 requestAnimationFrame(resize)}
$('mEdit').onclick=()=>setMode('edit');$('mPlay').onclick=()=>setMode('play');
function startTask(){if(document.activeElement)document.activeElement.blur();fxOff=new Set();fxSync();resetWorld();devReset();si=0;tries=0;extra=0;finished=false;t0=performance.now();resetScan();showStep()}
function resetScan(){scanList=[...new Set(scn.steps.flatMap(s=>s.a==='carry'&&s.t?[s.o,s.t]:[s.o]))].filter(id=>pivots[id]).sort((a,b)=>pivots[a].position.x-pivots[b].position.x);scanI=0;placeScan()}
function scanNext(){if(!scanList.length)return;scanI=(scanI+1)%scanList.length;placeScan()}
function placeScan(){const p=scan()&&pivots[scanList[scanI]];scanRing.visible=!!p&&mode==='play'&&!finished;if(p)ringAt(scanRing,p,1.25)}
const scan=()=>scn&&scn.scan;
function ringAt(r,p,k){const b=new THREE.Box3().setFromObject(p),c=b.getCenter(new THREE.Vector3()),z=b.getSize(new THREE.Vector3());r.position.set(c.x,b.min.y+0.01,c.z);r.scale.setScalar(Math.max(z.x,z.z)*0.62*k+0.06)}
let hl=null;function clearHl(){if(hl){hl.traverse(o=>{if(o.isMesh&&o.material.emissive)o.material.emissive.setHex(0)});hl=null}}
function showStep(){const card=$('cR');card.innerHTML='';clearHl();ring.visible=false;
 if(!scn.steps.length){$('cS').textContent='';$('cT').textContent=t('noSteps');$('cF').textContent='';$('cD').innerHTML='';return}
 if(finished){$('cS').textContent='';$('cT').textContent=t('done');$('cF').textContent=t('doneF',{m:scn.steps.length,s:Math.round((performance.now()-t0)/1000),e:extra});$('cD').innerHTML=scn.steps.map(()=>'<span class="d"></span>').join('');
  card.innerHTML=`<button class="p" id="again">${t('restart')}</button><button id="toEd">${t('back')}</button>`;$('again').onclick=startTask;$('toEd').onclick=()=>setMode('edit');scanRing.visible=false;vrPanel();return}
 const s=scn.steps[si];$('cS').textContent=t('stepOf',{n:si+1,m:scn.steps.length});$('cT').textContent=s.x;$('cF').textContent='';
 $('cD').innerHTML=scn.steps.map((_,i)=>`<span class="${i<si?'d':i===si?'a':''}"></span>`).join('');
 const p=pivots[stepTarget(s)];const lv=Math.min(2,scn.lv+(tries>=2?1:0));
 if(p&&lv>=1){ringAt(ring,p,1);ring.visible=true}
 if(p&&lv>=2){hl=p;p.traverse(o=>{if(o.isMesh&&o.material.emissive)o.material.emissive.setHex(0xf97316)})}
 placeScan();say(s.x);vrPanel()}
function good(){previewHide();beep(true);fxStop(scn.steps[si]);$('cF').textContent=t('well');si++;tries=0;holding=null;grabC=null;if(si>=scn.steps.length){finished=true;setTimeout(showStep,700)}else setTimeout(showStep,700);vrPanel(t('well'))}
function bad(){tries++;extra++;beep(false);$('cF').textContent=t('again');if(tries===2)showStep();vrPanel(t('again'))}
function pick(id){holding=id;tries=0;beep(true);const s=scn.steps[si],tg=scn.objs.find(x=>x.id===s.t);const msg=t('nowTo',{x:tg?nm(tg).toLowerCase():''});showStep();$('cF').textContent=msg;vrPanel(msg);say(msg)}
function choose(id){if(mode!=='play'||finished||!scn.steps.length||!id)return;const s=scn.steps[si],a=s.a||'touch';
 if(holding&&id===holding)return;
 if(a==='carry'){if(holding!==s.o){if(isItem(id,s.o)){if(!grabC){const q=pivots[s.o],rs=riders(s.o),b0=q.position.clone();objG.attach(q);if(q.userData.in){if(doorShut(q.userData.in))openDoor(q.userData.in);const b=new THREE.Box3().setFromObject(pivots[q.userData.in]);q.position.y=world.worldToLocal(new THREE.Vector3(0,b.max.y,0)).y;q.userData.in=null}q.userData.on=null;lift(s.o);const dd=q.position.clone().sub(b0);rs.forEach(r=>{objG.attach(pivots[r]);pivots[r].position.add(dd);const rq=pivots[r];tweenTo(rq,rq.position.clone().sub(dd),rq.position.clone(),'lift')});tweenTo(q,b0,q.position.clone(),'lift')}pick(s.o)}else bad()}else{if(id===s.t){placeOn(s.o,s.t);good()}else bad()}return}
 if(id===s.o){if(a==='open')openDoor(id);else if(a==='close')openDoor(id,false);else if(a==='touch'&&isDev(id))devSet(id,!(dev[id]&&dev[id].on));good()}else bad()}

/* ---------- VR ---------- */
const pc=document.createElement('canvas');pc.width=1024;pc.height=360;const ptx=new THREE.CanvasTexture(pc);ptx.colorSpace=THREE.SRGBColorSpace;
const panel=new THREE.Mesh(new THREE.PlaneGeometry(1.1,0.387),new THREE.MeshBasicMaterial({map:ptx,transparent:true}));panel.visible=false;scene.add(panel);
function vrPanel(fb){const g=pc.getContext('2d');g.clearRect(0,0,1024,360);g.fillStyle='rgba(255,255,255,0.95)';g.beginPath();g.roundRect(8,8,1008,344,48);g.fill();g.textAlign='center';
 g.fillStyle='#4a5570';g.font='36px "Atkinson Hyperlegible",sans-serif';g.fillText(finished?'':($('cS').textContent||''),512,72);
 g.fillStyle='#101828';g.font='bold 64px "Atkinson Hyperlegible",sans-serif';const txt=$('cT').textContent||'';g.fillText(txt.length>30?txt.slice(0,30)+'…':txt,512,170);
 g.fillStyle='#1f3a8a';g.font='40px "Atkinson Hyperlegible",sans-serif';const cs=scn.steps[si];g.fillText(fb||$('cF').textContent||(!finished&&cs&&cs.a==='carry'&&holding!==cs.o?t('grabHint'):''),512,250);
 const n=scn.steps.length;for(let i=0;i<n;i++){g.fillStyle=finished||i<si?'#22a06b':i===si?'#f97316':'#d5dbea';g.beginPath();g.arc(512+(i-(n-1)/2)*44,305,14,0,7);g.fill()}ptx.needsUpdate=true}
/* VR hands: grab with the side button OR the trigger (hold = carry, quick click = stays in the hand until the next click) */
const V1=new THREE.Vector3(),V2=new THREE.Vector3(),V3=new THREE.Vector3(),RQ=new THREE.Matrix4();
const objOf=id=>scn.objs.find(x=>x.id===id)||{};
const grabbable=id=>!!pivots[id]&&(isGrabM(objOf(id).m)||scn.steps.some(s=>s.a==='carry'&&s.o===id));
function doorShut(cid){const h=pivots[cid]&&(pivots[cid].userData.hinge||doorOf(cid));if(!h)return false;if(h.rotation.y<-0.5||anims.some(a=>a.h===h&&a.to<0))return false;return true}
function lockedIn(id){const inn=pivots[id]&&pivots[id].userData.in;if(!inn||!doorShut(inn))return null;return scn.steps.slice(si).some(s=>s.a==='open'&&s.o===inn)?inn:null}
function aimRay(c){RQ.extractRotation(c.matrixWorld);ray.ray.origin.setFromMatrixPosition(c.matrixWorld);ray.ray.direction.set(0,0,-1).applyMatrix4(RQ)}
function aimHits(c){aimRay(c);const out=[],seen=new Set();for(const h of ray.intersectObjects([objG],true)){const id=pivotOf(h.object);if(!id||id===holding||seen.has(id))continue;seen.add(id);out.push({id,d:h.distance})}return out}
const centre=id=>new THREE.Box3().setFromObject(pivots[id]).getCenter(new THREE.Vector3());
function candidate(c){if(!scn)return null;const hits=aimHits(c),first=hits[0];const st=scn.steps[si];if(first&&st&&(st.a||'touch')!=='carry'&&first.id===st.o)return null;const org=ray.ray.origin.clone(),dir=ray.ray.direction.clone();
 const ids=Object.keys(pivots).filter(id=>id!==holding&&grabbable(id)&&!lockedIn(id));
 let best=null,bd=0.25;for(const id of ids){const d=centre(id).distanceTo(org);if(d<bd){bd=d;best=id}}if(best)return best;
 if(first){if(ids.includes(first.id))return first.id;const inside=ids.find(id=>pivots[id].userData.in===first.id);if(inside)return inside}
 let ba=0.13;for(const id of ids){V1.copy(centre(id)).sub(org);const d=V1.length();if(d>7)continue;if(first&&d>first.d+0.35&&pivots[id].userData.in!==first.id)continue;const an=dir.angleTo(V1);if(an<ba){ba=an;best=id}}return best}
function buzz(c,v=0.4,ms=40){try{const g=c.userData.src&&c.userData.src.gamepad;const h=g&&g.hapticActuators&&g.hapticActuators[0];if(h&&h.pulse)h.pulse(v,ms)}catch(e){}}
let hover=[null,null];
function glow(id,on){const p=pivots[id];if(!p)return;p.traverse(o=>{if(o.isMesh&&o.material.emissive){if(on){o.material.emissive.setHex(0x22c55e);o.material.emissiveIntensity=0.45}else{o.material.emissive.setHex(hl===p?0xf97316:0);o.material.emissiveIntensity=1}}})}
function grab(c,id){const s=scn.steps[si];const inn=pivots[id].userData.in;if(inn&&doorShut(inn))openDoor(inn);
 if(s&&s.a==='carry'&&s.o!==id&&scn.steps.slice(si).some(x=>x.a==='carry'&&x.o===id)){bad();buzz(c,0.8,120);return false}
 const p=pivots[id];riders(id).forEach(r=>p.attach(pivots[r]));p.userData.in=null;p.userData.on=null;grabC=c;holding=id;c.attach(p);p.position.set(0,-0.03,-0.1);p.rotation.set(0,0,0);buzz(c,0.6,60);
 if(s&&s.a==='carry'&&s.o===id)pick(id);else{beep(true);vrPanel()}return true}
function canPlace(id,tgt){const s=scn.steps[si];if(!tgt||!pivots[tgt]||tgt===id)return false;if(s&&s.a==='carry'&&s.o===id&&tgt===s.t)return true;const m=objOf(tgt).m;return !!m&&(!isGrabM(m)||isCont(m))}
function planDrop(c,id){const p=pivots[id],s=scn.steps[si],step=s&&s.a==='carry'&&s.o===id;const rs=riders(id);
 const pos=p.getWorldPosition(new THREE.Vector3());let tgt=null;
 const near=Object.keys(pivots).filter(k=>k!==id&&!rs.includes(k)).map(k=>({k,b:new THREE.Box3().setFromObject(pivots[k])})).filter(o=>o.b.clone().expandByScalar(0.15).containsPoint(pos)).sort((x,y)=>x.b.getSize(V2).lengthSq()-y.b.getSize(V3).lengthSq())[0];
 if(step&&pivots[s.t]&&new THREE.Box3().setFromObject(pivots[s.t]).expandByScalar(0.2).containsPoint(pos))tgt=s.t;
 if(!tgt){const h=aimHits(c)[0];if(h)tgt=h.id}
 if(!tgt&&near)tgt=near.k;
 return {tgt,place:canPlace(id,tgt),ok:!!(step&&tgt===s.t),step}}
function release(c){const id=holding;if(!id)return;const p=pivots[id];const s=scn.steps[si];const pl=planDrop(c,id),step=pl.step,tgt=pl.tgt;
 holding=null;grabC=null;buzz(c,0.4,40);previewHide();
 if(pl.ok){placeOn(id,s.t,'fall');good();return}
 if(pl.place)placeOn(id,tgt,'fall');else{objG.attach(p);p.rotation.set(0,objOf(id).r||0,0);p.scale.setScalar(objOf(id).s||1);const f0=p.position.clone();dropOnSurface(id);const dz=p.position.clone().sub(f0);const rs=[...p.children].filter(ch=>ch.userData&&ch.userData.id);dropRiders(p);tweenTo(p,f0,p.position.clone(),'fall');rs.forEach(q=>tweenTo(q,q.position.clone().sub(dz),q.position.clone(),'fall'))}
 if(step){bad();showStep()}else vrPanel()}
const ctrls=[0,1].map(i=>{const c=R.xr.getController(i);const ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3(0,0,-1)]),new THREE.LineBasicMaterial({color:0xf97316}));ln.scale.z=4;c.add(ln);c.userData.ln=ln;scene.add(c);
 c.addEventListener('connected',e=>{c.userData.src=e.data});c.addEventListener('disconnected',()=>{c.userData.src=null;if(grabC===c&&holding)propHome(holding),holding=null,grabC=null});
 const press=()=>{if(scan()||mode!=='play'||finished)return;c.userData.t=performance.now();c.userData.fresh=false;
  if(holding){c.userData.dropNow=true;return}const id=candidate(c);if(id&&grab(c,id))c.userData.fresh=true};
 const unpress=()=>{if(scan()||mode!=='play')return;const quick=performance.now()-(c.userData.t||0)<350;
  if(c.userData.dropNow){c.userData.dropNow=false;if(holding){if(grabC!==c){const g=grabC;release(g||c)}else release(c)}return}
  if(holding&&grabC===c){if(c.userData.fresh&&quick)return;release(c);return}
  if(!c.userData.fresh&&!finished){const h=aimHits(c)[0];choose(h?h.id:null)}};
 c.addEventListener('selectstart',press);c.addEventListener('selectend',unpress);
 c.addEventListener('squeezestart',()=>{if(scan()){scanNext();return}press()});c.addEventListener('squeezeend',unpress);
 c.addEventListener('select',()=>{if(scan())choose(scanList[scanI])});
 return c});
function vrHover(){if(!R.xr.isPresenting)return;ctrls.forEach((c,i)=>{let id=null,len=4;if(mode==='play'&&!finished&&!scan()&&!(holding&&grabC===c)){id=candidate(c);const h=aimHits(c)[0];if(h)len=Math.max(0.2,h.d)}
  c.userData.ln.scale.z=len;c.userData.ln.material.color.setHex(id?0x22c55e:(holding?0x3b82f6:0xf97316));
  if(hover[i]!==id){if(hover[i]&&!hover.some((x,j)=>j!==i&&x===hover[i]))glow(hover[i],false);hover[i]=id;if(id){glow(id,true);buzz(c,0.25,25)}}})}
R.xr.addEventListener('sessionstart',()=>{world.position.set(-1.3*S,0,2.55*S);sun.position.set(6,10,6);R.shadowMap.enabled=false;panel.position.set(0,1.75,-1.15);panel.visible=true;if(mode!=='play')setMode('play');else showStep()});
R.xr.addEventListener('sessionend',()=>{world.position.set(0,0,0);R.shadowMap.enabled=true;panel.visible=false;resize()});
$('bVR').onclick=()=>{if(!window.isSecureContext){toast(t('noHTTPS'));return}if(!navigator.xr){toast(t('noVR'));return}navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','bounded-floor']}).then(async s=>{R.xr.setReferenceSpaceType('local-floor');try{await R.xr.setSession(s)}catch(e){R.xr.setReferenceSpaceType('local');await R.xr.setSession(s)}}).catch(e=>{console.error(e);toast(t('vrBlocked')+' ('+(e&&e.name||'erro')+')')})};
function toast(x){if(mode==='play'){$('cF').textContent=x}else{openDlg();$('dMsg').textContent=x}}

/* ---------- file dialog ---------- */
async function fullScn(){const c=JSON.parse(JSON.stringify(scn));for(const e of c.lib||[]){const d=await modelData(e.id);if(d)e.b64=b64e(d.buf)}return c}
async function openDlg(){$('dlgTxt').value=JSON.stringify(await fullScn(),null,1);$('dMsg').textContent='';$('dlg').classList.add('open');$('dClose').focus()}
$('bMenu').onclick=openDlg;$('dClose').onclick=()=>$('dlg').classList.remove('open');
$('dlg').addEventListener('keydown',e=>{if(e.key==='Escape')$('dlg').classList.remove('open')});
$('dCopy').onclick=async()=>{try{await navigator.clipboard.writeText($('dlgTxt').value);$('dMsg').textContent=t('copied')}catch(e){$('dlgTxt').select()}};
$('dSave').onclick=()=>{try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([$('dlgTxt').value],{type:'application/json'}));a.download=(scn.name||'rehearse').replace(/[^\w\- ]+/g,'').trim()+'.json';document.body.appendChild(a);a.click();a.remove();$('dMsg').textContent=t('dl')}catch(e){$('dMsg').textContent=t('dl')}};
async function useText(x){try{const s=JSON.parse(x);if(s.v!==1||!Array.isArray(s.objs)||!Array.isArray(s.steps))throw 0;for(const e of s.lib||[]){if(e.b64){const d={kind:e.kind,buf:b64d(e.b64)};memM[e.id]=d;await idb.put(e.id,d);delete e.b64;delete cache[e.id];delete thumbs[e.id]}}await loadScn(s);renderLib();$('dMsg').textContent=t('applied')}catch(e){$('dMsg').textContent=t('bad')}}
$('dApply').onclick=()=>useText($('dlgTxt').value);
$('dFile').addEventListener('change',async e=>{const f=e.target.files[0];if(f)useText(await f.text());e.target.value=''});
$('dReset').onclick=async()=>{const S0=SITS.find(x=>x.id===scn.sid)||SITS[0];const keep=scn.lib;const ns=S0.make();if(keep)ns.lib=keep;await loadScn(ns);renderLib();$('dlgTxt').value=JSON.stringify(scn,null,1);$('dMsg').textContent=t('applied')};



/* ---------- situations dialog ---------- */
function openSit(){const P=lang==='pt';const list=[...SITS];let cu=null;try{cu=localStorage.getItem(SKEY('custom'))}catch(e){}
 const card=(id,n,d,k)=>`<button class="sc${scn.sid===id?' on':''}" data-sid="${id}" type="button"><b>${n}</b><span>${d}</span><em>${k}</em></button>`;
 $('sitList').innerHTML=list.map(x=>{const m=x.make();return card(x.id,P?x.n[0]:x.n[1],P?x.d[0]:x.d[1],t('sitSteps',{n:m.steps.length})+(scn.sid===x.id?' · '+t('sitNow'):''))}).join('')+(cu||scn.sid==='custom'?card('custom',t('sitCustom'),t('sitCustomD'),scn.sid==='custom'?t('sitNow'):''):'');
 $('sit').classList.add('open');const f=$('sitList').querySelector('.sc.on')||$('sitList').querySelector('.sc');if(f)f.focus()}
async function switchSit(sid){if(sid===scn.sid){$('sit').classList.remove('open');return}save();const keep=scn.lib||[];const ns=sitScn(sid);const ids=new Set((ns.lib||[]).map(e=>e.id));ns.lib=[...(ns.lib||[]),...keep.filter(e=>!ids.has(e.id))];
 $('sit').classList.remove('open');await loadScn(ns);renderLib();if(mode==='play')startTask();else editorCam()}
$('bSit').onclick=openSit;$('sClose').onclick=()=>$('sit').classList.remove('open');
$('sit').addEventListener('keydown',e=>{if(e.key==='Escape')$('sit').classList.remove('open')});
$('sitList').addEventListener('click',e=>{const b=e.target.closest('.sc');if(b)switchSit(b.dataset.sid)});

/* ---------- import dialog ---------- */
let impBuf=null,impKind=null;const MAXMB=20;
function openImp(){impBuf=null;impKind=null;$('iFile').value='';$('iName').value='';$('iH').value=20;$('iCol').value='#d0d6e2';$('iUp').checked=false;$('iGrab').checked=true;$('iCont').checked=false;$('iMsg').textContent='';$('imp').classList.add('open');$('iFile').focus()}
$('iClose').onclick=()=>$('imp').classList.remove('open');
$('imp').addEventListener('keydown',e=>{if(e.key==='Escape')$('imp').classList.remove('open')});
$('iFile').addEventListener('change',async e=>{const f=e.target.files[0];$('iMsg').textContent='';impBuf=null;if(!f)return;const ext=(f.name.split('.').pop()||'').toLowerCase();impKind=ext==='stl'?'stl':ext==='obj'?'obj':(ext==='glb'||ext==='gltf')?'glb':null;if(!impKind){$('iMsg').textContent=t('impErr');return}
 if(f.size>MAXMB*1048576){$('iMsg').textContent=t('impBig',{x:MAXMB});return}impBuf=await f.arrayBuffer();if(!$('iName').value)$('iName').value=f.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').slice(0,40);$('iUp').checked=impKind==='stl'});
$('iOk').onclick=async()=>{if(!impBuf){$('iMsg').textContent=t('impNoFile');return}const e={id:'c_'+Date.now().toString(36),name:($('iName').value||'Objeto').trim().slice(0,40),kind:impKind,h:Math.max(1,Math.min(400,+$('iH').value||20)),col:$('iCol').value,up:$('iUp').checked,grab:$('iGrab').checked,cont:$('iCont').checked};
 try{const {tri}=await parse3D(e.kind,impBuf,e.col);if(!tri)throw 0;if(tri>150000){$('iMsg').textContent=t('impTri',{x:tri.toLocaleString()});return}}catch(err){console.error(err);$('iMsg').textContent=t('impErr');return}
 const d={kind:e.kind,buf:impBuf};memM[e.id]=d;await idb.put(e.id,d);scn.lib=scn.lib||[];scn.lib.push(e);save();$('imp').classList.remove('open');pack=CUST;renderTabs();await renderLib();placeNew(e.id,1)};
function delLib(id){if(scn.objs.some(o=>o.m===id)){alertLib(t('inUse'));return}scn.lib=(scn.lib||[]).filter(e=>e.id!==id);delete memM[id];delete cache[id];delete thumbs[id];idb.del(id);save();renderLib()}
function alertLib(x){$('libCount').textContent=x;setTimeout(renderLib,2500)}
/* ---------- loop & start ---------- */
const clock=new THREE.Clock();
let lastK=0;R.setAnimationLoop(()=>{const k=clock.getElapsedTime(),dt=Math.min(0.05,k-lastK);lastK=k;twTick(dt);devTick(k);for(let i=anims.length-1;i>=0;i--){const a=anims[i];a.t=Math.min(1,a.t+0.04);const e=1-Math.pow(1-a.t,3);a.h.rotation.y=a.from+(a.to-a.from)*e;if(a.t>=1)anims.splice(i,1)}if(ring.visible)ring.material.opacity=scn&&scn.calm?0.8:0.55+0.4*Math.sin(k*3);if(scanRing.visible)scanRing.material.opacity=0.9;
 if(hl&&!(scn&&scn.calm)){const v=0.25+0.2*Math.sin(k*3);if(!hover.includes(hl.userData.id))hl.traverse(o=>{if(o.isMesh&&o.material.emissive)o.material.emissiveIntensity=v})}
 fxTick(k);vrHover();preview();if(!R.xr.isPresenting)orbit.update();R.render(scene,cam)});
window.REHEARSE={dragTest:(id,x,y,z,on=true)=>{select(id);if(x!=null)pivots[id].position.set(x,y,z);dragPv=on;if(!on)previewHide()},pv:()=>{let e=null;try{preview()}catch(x){e=String(x)}const c=ctrls[0];return {e,h:holding,gc:!!grabC,g:ghostG.visible,box:tgtBox.visible,line:dropLine.visible,plan:grabC?planDrop(grabC,holding):null,hand:holding?pivots[holding].getWorldPosition(new THREE.Vector3()).toArray():null}},vrHold:(id,x,y,z,pt)=>{const c=ctrls[0];c.position.set(x,y,z);c.rotation.set(pt??-0.5,0,0);c.updateMatrix();c.updateMatrixWorld(true);return grab(c,id)},vrMove:(x,y,z,pt)=>{const c=ctrls[0];c.position.set(x,y,z);c.rotation.set(pt??-0.5,0,0);c.updateMatrix();c.updateMatrixWorld(true)},vrRelease:()=>release(ctrls[0]),devOn:id=>devSet(id,true),devInfo:id=>{const d=dev[id];if(!d)return null;const out={on:d.on,k:d.k,size:pivots[id].userData.size.toArray()};if(d.parts.s){out.s=d.parts.s.position.toArray();out.len=d.parts.s.geometry.parameters.height}out.top=topVertex(pivots[id]).toArray();return out},cam:(x,y,z,a,b,c)=>{cam.position.set(x,y,z);orbit.target.set(a,b,c);orbit.update()},look:id=>{const p=pivots[id];if(!p)return;const b=new THREE.Box3().setFromObject(p),c=b.getCenter(new THREE.Vector3()),z=b.getSize(new THREE.Vector3()).length();orbit.target.copy(c);cam.position.copy(c).add(new THREE.Vector3(0.25,0.35,1).multiplyScalar(Math.max(z,0.5)*1.6));orbit.update()},vr:{ctrls,candidate,aimHits,THREE,get mode(){return mode},get piv(){return pivots}},get scn(){return scn},world,sit:id=>switchSit(id),fx:()=>Object.keys(fxG),choose:id=>choose(id),state:()=>({si,holding,finished}),drop:(id,x,y,z)=>{pivots[id].position.set(x,y,z);pivots[id].updateMatrixWorld(true);dropOnSurface(id);return +pivots[id].position.y.toFixed(3)},pos:id=>{const p=pivots[id];if(!p)return null;const b=new THREE.Box3().setFromObject(p),c=b.getCenter(new THREE.Vector3()).project(cam),r=cv.getBoundingClientRect();return [r.left+(c.x+1)/2*r.width,r.top+(1-c.y)/2*r.height]}};
(async()=>{try{applyText();editorCam();resize();await buildRoom();await loadScn(loadSaved()||defaultScn());$('loading').remove();renderLib()}catch(e){const l=$('loading');if(l)l.textContent=(lang==='pt'?'Não foi possível carregar a cena: ':'Could not load the scene: ')+(e&&e.message||e)}})();
}
