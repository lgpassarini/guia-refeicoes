// Para mudar o cardápio, edite REFEICOES e RECEITAS.
const REFEICOES = [
  { id: 'cafe', nome: 'Café da manhã', aba: 'Café', ini: 360, fim: 690, cor: '#ffc23d' },
  { id: 'almoco', nome: 'Almoço', aba: 'Almoço', ini: 690, fim: 900, cor: '#e8472b' },
  { id: 'lanche', nome: 'Lanche da tarde', aba: 'Lanche', ini: 900, fim: 1140, cor: '#8fd0c4' },
  { id: 'janta', nome: 'Janta', aba: 'Janta', ini: 1140, fim: 1440, cor: '#3b2350' }
];
const V = 'à vontade';
const RECEITAS = [
  { ref: ['cafe'], nome: 'Ovos, pão e banana', kcal: 430, prot: 25, min: 10, arte: ['ovo', 'pao', 'banana'],
    ing: [['Ovos', '3'], ['Pão integral', '2 fatias'], ['Banana', '1'], ['Café sem açúcar', V]],
    como: ['Faça os ovos mexidos ou cozidos, com pouco ou nenhum óleo.', 'Toste o pão e sirva com a banana.'] },
  { ref: ['lanche'], nome: 'Iogurte, whey e aveia', kcal: 420, prot: 36, min: 3, arte: ['tigela'],
    ing: [['Iogurte natural', '170 g'], ['Whey', '30 g'], ['Aveia', '30 g'], ['Fruta', '1']],
    como: ['Misture o whey no iogurte até sumirem os grumos.', 'Junte a aveia e a fruta picada.', 'Em dia de treino, coma cerca de 1 hora antes.'] },
  { nome: 'Frango grelhado com arroz', kcal: 560, prot: 53, min: 20, tipo: 'frango', arte: ['arroz', 'frango', 'legumes'],
    ing: [['Frango', '150 g'], ['Arroz', '170 g'], ['Legumes', V], ['Azeite', '1 colher de chá']],
    como: ['Tempere o frango com sal, alho e limão.', 'Grelhe em frigideira quente, 5 a 7 minutos de cada lado, até não ter parte rosada.', 'Refogue ou asse os legumes e finalize com o azeite.'] },
  { nome: 'Carne moída com arroz', kcal: 545, prot: 46, min: 15, tipo: 'carne', arte: ['arroz', 'carne', 'legumes'],
    ing: [['Carne moída magra', '140 g'], ['Arroz', '150 g'], ['Legumes', V]],
    como: ['Doure a carne em panela bem quente, sem mexer demais.', 'Escorra a gordura e junte alho, cebola e sal.', 'Misture os legumes na carne ou sirva ao lado.'] },
  { nome: 'Hambúrguer no pão', kcal: 655, prot: 63, min: 20, tipo: 'carne', arte: ['burger'],
    ing: [['Hambúrguer de carne magra', '180 g'], ['Pão de hambúrguer', '1'], ['Muçarela', '30 g'], ['Salada', V]],
    como: ['Molde com cerca de 260 g de carne crua, que rende uns 180 g pronto. Tempere com sal e pimenta.', 'Airfryer a 180 °C por 14 a 18 minutos, virando na metade. Se estiver congelado, deixe mais alguns minutos.', 'O centro não pode ficar rosado.', 'Ponha a muçarela no último minuto e monte com a salada.'] },
  { nome: 'Pão francês com frango', kcal: 575, prot: 46, min: 10, rapido: 1, tipo: 'frango', arte: ['sanduiche'],
    ing: [['Pão francês', '2'], ['Frango desfiado', '100 g'], ['Muçarela', '30 g'], ['Salada', V]],
    como: ['Recheie o pão com o frango já pronto e a muçarela.', 'Airfryer a 180 °C por 3 a 4 minutos, até derreter.', 'Ponha a salada depois de tirar.'] },
  { nome: 'Purê de batata com frango', kcal: 545, prot: 54, min: 30, tipo: 'frango', arte: ['pure', 'frango', 'legumes'],
    ing: [['Batata amassada', '250 g'], ['Leite', '2 colheres de sopa'], ['Manteiga', '1 colher de chá'], ['Frango', '150 g'], ['Legumes', V]],
    como: ['Cozinhe a batata na pressão por uns 8 minutos.', 'Amasse ainda quente com o leite, a manteiga e sal.', 'Sirva com o frango grelhado ou desfiado.'] },
  { nome: 'Purê de batata com carne moída', kcal: 575, prot: 44, min: 30, tipo: 'carne', arte: ['pure', 'carne', 'legumes'],
    ing: [['Batata amassada', '250 g'], ['Leite', '2 colheres de sopa'], ['Manteiga', '1 colher de chá'], ['Carne moída magra', '130 g'], ['Legumes', V]],
    como: ['Cozinhe a batata na pressão por uns 8 minutos.', 'Amasse ainda quente com o leite, a manteiga e sal.', 'Doure a carne, escorra a gordura e sirva por cima.'] },
  { nome: 'Arroz, feijão e frango', kcal: 555, prot: 56, min: 10, rapido: 1, tipo: 'frango', arte: ['arroz', 'frango', 'feijao'],
    ing: [['Frango', '150 g'], ['Arroz', '120 g'], ['Feijão', '100 g'], ['Salada', V], ['Azeite', '1 colher de chá']],
    como: ['Use arroz, feijão e frango já prontos.', 'Aqueça tudo até sair vapor e monte a salada ao lado.'] },
  { nome: 'Frango com batata na airfryer', kcal: 555, prot: 53, min: 30, tipo: 'frango', arte: ['batata', 'frango', 'legumes'],
    ing: [['Frango', '150 g'], ['Batata', '300 g'], ['Salada', V], ['Azeite', '1 colher de chá']],
    como: ['Corte a batata em cubos e misture com o azeite e sal.', 'Airfryer a 200 °C por 20 a 25 minutos, mexendo na metade.', 'Grelhe o frango enquanto a batata assa.'] },
  { nome: 'Galinhada na pressão', kcal: 545, prot: 50, min: 25, tipo: 'frango', arte: ['arroz', 'frango', 'legumes'],
    ing: [['Arroz', '170 g'], ['Frango em cubos', '140 g'], ['Legumes', V], ['Azeite', '1 colher de chá']],
    como: ['Refogue alho, cebola e o frango em cubos no azeite.', 'Junte o arroz, os legumes e 1 xícara e meia de água para cada xícara de arroz cru.', 'Cozinhe 5 minutos depois de pegar pressão e espere sair sozinha.', 'Faça para vários dias e pese a sua porção depois de pronta.'] },
  { nome: 'Macarrão com carne moída', kcal: 540, prot: 41, min: 20, tipo: 'carne', arte: ['macarrao', 'carne'],
    ing: [['Macarrão', '180 g'], ['Carne moída magra', '110 g'], ['Molho de tomate', '80 g'], ['Salada', V]],
    como: ['Cozinhe o macarrão e escorra.', 'Doure a carne, escorra a gordura e junte o molho.', 'Misture tudo e sirva com a salada.'] },
  { nome: 'Omelete rápida', kcal: 490, prot: 31, min: 5, rapido: 1, arte: ['ovo', 'pao', 'legumes'],
    ing: [['Ovos', '3'], ['Ricota', '50 g'], ['Pão integral', '2 fatias'], ['Fruta', '1'], ['Salada', V]],
    como: ['Bata os ovos com sal e despeje na frigideira antiaderente.', 'Ponha a ricota, dobre e sirva com o pão.', 'Para quando você chegar sem energia ou faltar ingrediente.'] }
];
const FILTROS = [['todas', 'Todas'], ['frango', 'Frango'], ['carne', 'Carne'], ['rapido', 'Até 10 min']];

// Desenhos, centrados em 0,0
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const el = (x, y, rx, ry, c, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`;
const espalha = i => [Math.cos(i * 2.4) * Math.sqrt(i) * 5.2, Math.sin(i * 2.4) * Math.sqrt(i) * 4.2];
const ARTE = {
  arroz: el(0, 3, 31, 24, '#ddd3bd') + el(0, 0, 31, 23, '#fffaf0') + rep(26, i => { const [x, y] = espalha(i); return el(x, y, 3.6, 1.5, '#e6dcc6', i * 50); }),
  feijao: el(0, 0, 30, 23, '#4a2116') + rep(24, i => { const [x, y] = espalha(i); return el(x, y, 4.4, 2.9, i % 3 ? '#7a3a26' : '#94503a', i * 40); }),
  frango: '<path d="M-32 6C-34-14-12-24 8-20S36-2 30 11 6 23-8 20-30 20-32 6Z" fill="#b8742c"/><path d="M-31 2C-32-15-12-25 8-22S34-5 28 7 6 18-8 15-30 15-31 2Z" fill="#edb55f"/><path d="M-18-9-8 12M-4-16 7 12M11-17 21 7" stroke="#8d5118" stroke-width="4" stroke-linecap="round"/>',
  carne: el(0, 2, 31, 22, '#54291a') + rep(32, i => { const [x, y] = espalha(i); return el(x, y, 5, 3.6, ['#7d4128', '#96553a', '#693320'][i % 3], i * 35); }),
  legumes: '<path d="M-12 18-9 0M-12 18-20 4" stroke="#8dbb58" stroke-width="7" stroke-linecap="round"/>' + el(-20, -3, 11, 10, '#3f8a3a') + el(-6, -9, 12, 11, '#4c9d43') + el(-9, -13, 5, 4, '#76bd62') + el(15, -8, 9, 9, '#f08a24') + el(15, -8, 4, 4, '#ffb25c') + el(22, 8, 9, 9, '#e0761a') + el(22, 8, 4, 4, '#ffa64a') + el(5, 13, 8, 8, '#d8342a') + el(3, 10, 3, 2, '#f58075'),
  batata: rep(9, i => `<rect x="${(i % 3) * 19 - 28}" y="${(i / 3 | 0) * 16 - 24}" width="17" height="14" rx="4" fill="${i % 2 ? '#f3c04d' : '#e2a332'}" transform="rotate(${i * 23 - 60} ${(i % 3) * 19 - 19} ${(i / 3 | 0) * 16 - 17})"/>`),
  pure: el(0, 3, 32, 24, '#d9ac45') + el(0, 0, 32, 23, '#f8dd8c') + '<path d="M-20 4C-14-14 14-15 18 0S-4 13-6 3 6-5 7 1" fill="none" stroke="#dfb553" stroke-width="4" stroke-linecap="round"/>',
  macarrao: el(0, 0, 38, 28, '#dfa93b') + rep(9, i => `<path d="M${-34 + i * 2} ${-16 + i * 4}q17-15 34 0t${32 - i * 2} 0" fill="none" stroke="${i % 2 ? '#ffe092' : '#f4c65b'}" stroke-width="4" stroke-linecap="round"/>`),
  ovo: '<path d="M-31 3C-34-16-12-25 4-21S34-10 30 6 10 22-6 20-29 18-31 3Z" fill="#fff"/>' + el(0, -1, 12, 11, '#f7a81b') + el(-4, -5, 4, 3, '#ffd673'),
  pao: '<path d="M-25-12C-30-26 30-26 25-12L23 20H-23Z" fill="#a5642b"/><path d="M-20-10C-24-20 24-20 20-10L18 15H-18Z" fill="#edc88d"/>' + rep(7, i => el(i * 5 - 15, i % 3 * 8 - 5, 1.6, 1.6, '#b98144')),
  banana: '<path d="M-28-10C-18 14 12 18 30-6L26-12C10 4-10 2-22-14Z" fill="#ffd22e"/><path d="M-26-7C-14 10 10 12 28-8" fill="none" stroke="#d9a106" stroke-width="2.5"/><path d="M-28-10-22-14-24-19-29-17Z" fill="#6b4a17"/>',
  tigela: '<path d="M-66-14H66C64 34 34 50 0 50S-64 34-66-14Z" fill="#e8472b"/><path d="M20 49C46 43 64 22 66-14H48C46 20 36 38 20 49Z" fill="#b93018"/>' + el(0, -14, 66, 21, '#fffaf0') + el(0, -12, 57, 16, '#f4e9d4') + rep(20, i => el(-34 + (i * 13) % 34, -20 + (i * 7) % 17, 4, 2, '#cb9a55', i * 40)) + rep(4, i => el(10 + i * 11, -13 + (i % 2) * 6, 9, 6, '#ffe37a') + el(10 + i * 11, -13 + (i % 2) * 6, 3, 2, '#d5ac35')),
  burger: '<path d="M-60 34H60C60 52 46 56 0 56S-60 52-60 34Z" fill="#c67a2c"/><rect x="-65" y="14" width="130" height="24" rx="12" fill="#5b2c1b"/><rect x="-60" y="16" width="112" height="6" rx="3" fill="#7f452c"/><path d="M-64 8H64L42 18 26 30 10 18H-64Z" fill="#ffc531"/><path d="M-68 4q8.500 13 17 0t17 0 17 0 17 0 17 0 17 0 17 0 17 0V-4H-68Z" fill="#69b23e"/><rect x="-58" y="-11" width="116" height="10" rx="5" fill="#dd3b2b"/><path d="M-63-10C-63-46-34-60 0-60S63-46 63-10Z" fill="#df9438"/><path d="M-50-24C-44-44-24-52-2-52" fill="none" stroke="#f3bd6d" stroke-width="7" stroke-linecap="round"/>' + rep(8, i => el(-22 + i * 10, -40 + (i % 3) * 9, 3.6, 2, '#fff0cc', i * 30)),
  sanduiche: '<path d="M-82 22C-82 46-50 50 0 50S82 46 82 22Z" fill="#c07a2f"/><path d="M-84 18q10.500 14 21 0t21 0 21 0 21 0 21 0 21 0 21 0 21 0V8H-84Z" fill="#69b23e"/>' + rep(17, i => el(-72 + i * 9, 5 + (i % 2) * 5, 9, 4, i % 3 ? '#f2d3a0' : '#dfb272', i * 33)) + '<path d="M-78-4H78L56 4 40 14 24 4H-78Z" fill="#ffd558"/><path d="M-84-2C-86-38-46-48 0-48S86-38 84-2Z" fill="#de9a45"/><path d="M-50-20-30-38M-14-20 6-40M22-20 42-37" stroke="#f8d9a0" stroke-width="8" stroke-linecap="round"/>'
};
function desenho(arte) {
  if (['tigela', 'burger', 'sanduiche'].includes(arte[0]))
    return `<svg viewBox="-150 -80 300 160" aria-hidden="true">${el(0, 57, 88, 9, 'rgba(0,0,0,.16)')}${ARTE[arte[0]]}</svg>`;
  const pos = arte.length === 2 ? [[0, 4, 1.35], [0, -6, .9]] : [[-36, -20, 1.05], [36, -18, 1.05], [0, 33, 1.05]];
  return `<svg viewBox="-150 -80 300 160" aria-hidden="true">${el(4, 9, 104, 76, 'rgba(0,0,0,.14)')}${el(0, 0, 104, 76, '#fff')}${el(0, 1, 82, 60, '#eee9e2')}${el(0, 3, 81, 58, '#faf8f5')}
    ${arte.map((a, i) => `<g transform="translate(${pos[i][0]} ${pos[i][1]}) scale(${pos[i][2]})">${ARTE[a]}</g>`).join('')}</svg>`;
}

const $ = id => document.getElementById(id);
const hora = m => `${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
// ?hora=12:30 simula um horário
function agora() {
  const t = /^(\d{1,2}):(\d{2})$/.exec(new URLSearchParams(location.search).get('hora') || '');
  const d = new Date();
  return t ? +t[1] * 60 + +t[2] : d.getHours() * 60 + d.getMinutes();
}
// Da meia-noite às 06:00 já mostra o café, que é a próxima refeição.
const refeicaoDaHora = m => REFEICOES.find(r => m >= r.ini && m < r.fim) || REFEICOES[0];

let atual = refeicaoDaHora(agora()), vista = atual, filtro = 'todas';

function pinta() {
  const m = agora(), unica = vista.id === 'cafe' || vista.id === 'lanche';
  document.body.dataset.r = vista.id;
  document.querySelector('meta[name=theme-color]').content = vista.cor;
  $('quando').textContent = vista !== atual ? 'Outra refeição' : m < vista.ini ? 'Próxima refeição' : 'Agora';
  $('titulo').textContent = vista.nome;
  $('resumo').textContent = (vista.fim === 1440 ? `A partir das ${hora(vista.ini)}` : `Das ${hora(vista.ini)} às ${hora(vista.fim)}`) + (unica ? '' : '. Escolha uma receita.');
  $('abas').innerHTML = REFEICOES.map(r => `<button data-id="${r.id}" aria-pressed="${r === vista}">${r.aba}<small>${r === atual && m >= r.ini ? 'agora' : hora(r.ini)}</small></button>`).join('');
  $('filtros').hidden = unica;
  $('filtros').innerHTML = FILTROS.map(([id, n]) => `<button data-id="${id}" aria-pressed="${id === filtro}">${n}</button>`).join('');
  const lista = RECEITAS.filter(r => unica ? r.ref?.includes(vista.id) : !r.ref && (filtro === 'todas' || (filtro === 'rapido' ? r.rapido : r.tipo === filtro)));
  $('receitas').className = unica ? 'unica' : '';
  $('receitas').innerHTML = lista.map(r => `<article>${desenho(r.arte)}<div class="txt"><h2>${r.nome}</h2>
    <p class="dados">${r.kcal} kcal, ${r.prot} g de proteína, ${r.min} min</p>
    <ul class="ing">${r.ing.map(([n, q]) => `<li><span>${n}</span><b>${q}</b></li>`).join('')}</ul>
    <details${unica ? ' open' : ''}><summary>Como fazer</summary><ol>${r.como.map(c => `<li>${c}</li>`).join('')}</ol></details></div></article>`).join('');
}
$('abas').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  vista = REFEICOES.find(r => r.id === b.dataset.id); pinta(); scrollTo(0, 0);
};
$('filtros').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  filtro = b.dataset.id; pinta();
};
// Troca sozinho quando muda o horário, inclusive ao reabrir o app.
function confere() {
  const nova = refeicaoDaHora(agora());
  if (nova !== atual) { atual = vista = nova; pinta(); }
}
setInterval(confere, 30000);
let saiu = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { saiu = Date.now(); return; }
  confere();
  if (Date.now() - saiu > 600000 && vista !== atual) { vista = atual; pinta(); }
});

let convite;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); convite = e; $('instalar').hidden = false; });
addEventListener('appinstalled', () => { $('instalar').hidden = true; });
$('instalar').onclick = () => { convite?.prompt(); $('instalar').hidden = true; };

pinta();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
