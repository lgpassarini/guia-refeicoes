// Para mudar o cardápio, edite REFEICOES e RECEITAS.
const REFEICOES = [
  { id: 'cafe', nome: 'Café da manhã', aba: 'Café', ini: 360, fim: 690, cor: '#ffc23d' },
  { id: 'almoco', nome: 'Almoço', aba: 'Almoço', ini: 690, fim: 900, cor: '#e8472b' },
  { id: 'lanche', nome: 'Lanche da tarde', aba: 'Lanche', ini: 900, fim: 1140, cor: '#8fd0c4' },
  { id: 'janta', nome: 'Janta', aba: 'Janta', ini: 1140, fim: 1440, cor: '#3b2350' }
];
const V = 'à vontade';
const RECEITAS = [
  { ref: ['cafe'], nome: 'Ovos, pão e banana', kcal: 430, prot: 25, min: 10, emoji: '🍳',
    ing: [['Ovos', '3'], ['Pão integral', '2 fatias'], ['Banana', '1'], ['Café sem açúcar', V]],
    como: ['Faça os ovos mexidos ou cozidos, com pouco ou nenhum óleo.', 'Toste o pão e sirva com a banana.'] },
  { ref: ['lanche'], nome: 'Iogurte, whey e aveia', kcal: 420, prot: 36, min: 3, emoji: '🥣',
    ing: [['Iogurte natural', '170 g'], ['Whey', '30 g'], ['Aveia', '30 g'], ['Fruta', '1']],
    como: ['Misture o whey no iogurte até sumirem os grumos.', 'Junte a aveia e a fruta picada.', 'Em dia de treino, coma cerca de 1 hora antes.'] },
  { nome: 'Frango grelhado com arroz', kcal: 560, prot: 53, min: 20, emoji: '🍗',
    ing: [['Frango', '150 g'], ['Arroz', '170 g'], ['Legumes', V], ['Azeite', '1 colher de chá']],
    como: ['Tempere o frango com sal, alho e limão.', 'Grelhe em frigideira quente, 5 a 7 minutos de cada lado, até não ter parte rosada.', 'Refogue ou asse os legumes e finalize com o azeite.'] },
  { nome: 'Carne moída com arroz', kcal: 545, prot: 46, min: 15, emoji: '🍛',
    ing: [['Carne moída magra', '140 g'], ['Arroz', '150 g'], ['Legumes', V]],
    como: ['Doure a carne em panela bem quente, sem mexer demais.', 'Escorra a gordura e junte alho, cebola e sal.', 'Misture os legumes na carne ou sirva ao lado.'] },
  { nome: 'Hambúrguer no pão', kcal: 655, prot: 63, min: 20, emoji: '🍔',
    ing: [['Hambúrguer de carne magra', '180 g'], ['Pão de hambúrguer', '1'], ['Muçarela', '30 g'], ['Salada', V]],
    como: ['Molde com cerca de 260 g de carne crua, que rende uns 180 g pronto. Tempere com sal e pimenta.', 'Airfryer a 180 °C por 14 a 18 minutos, virando na metade. Se estiver congelado, deixe mais alguns minutos.', 'O centro não pode ficar rosado.', 'Ponha a muçarela no último minuto e monte com a salada.'] },
  { nome: 'Pão francês com frango', kcal: 575, prot: 46, min: 10, emoji: '🥖',
    ing: [['Pão francês', '2'], ['Frango desfiado', '100 g'], ['Muçarela', '30 g'], ['Salada', V]],
    como: ['Recheie o pão com o frango já pronto e a muçarela.', 'Airfryer a 180 °C por 3 a 4 minutos, até derreter.', 'Ponha a salada depois de tirar.'] },
  { nome: 'Purê de batata com frango', kcal: 545, prot: 54, min: 30, emoji: '🥔',
    ing: [['Batata amassada', '250 g'], ['Leite', '2 colheres de sopa'], ['Manteiga', '1 colher de chá'], ['Frango', '150 g'], ['Legumes', V]],
    como: ['Cozinhe a batata na pressão por uns 8 minutos.', 'Amasse ainda quente com o leite, a manteiga e sal.', 'Sirva com o frango grelhado ou desfiado.'] },
  { nome: 'Purê de batata com carne moída', kcal: 575, prot: 44, min: 30, emoji: '🥩',
    ing: [['Batata amassada', '250 g'], ['Leite', '2 colheres de sopa'], ['Manteiga', '1 colher de chá'], ['Carne moída magra', '130 g'], ['Legumes', V]],
    como: ['Cozinhe a batata na pressão por uns 8 minutos.', 'Amasse ainda quente com o leite, a manteiga e sal.', 'Doure a carne, escorra a gordura e sirva por cima.'] },
  { nome: 'Arroz, feijão e frango', kcal: 555, prot: 56, min: 10, emoji: '🍚',
    ing: [['Frango', '150 g'], ['Arroz', '120 g'], ['Feijão', '100 g'], ['Salada', V], ['Azeite', '1 colher de chá']],
    como: ['Use arroz, feijão e frango já prontos.', 'Aqueça tudo até sair vapor e monte a salada ao lado.'] },
  { nome: 'Frango com batata na airfryer', kcal: 555, prot: 53, min: 30, emoji: '🍟',
    ing: [['Frango', '150 g'], ['Batata', '300 g'], ['Salada', V], ['Azeite', '1 colher de chá']],
    como: ['Corte a batata em cubos e misture com o azeite e sal.', 'Airfryer a 200 °C por 20 a 25 minutos, mexendo na metade.', 'Grelhe o frango enquanto a batata assa.'] },
  { nome: 'Galinhada na pressão', kcal: 545, prot: 50, min: 25, emoji: '🥘',
    ing: [['Arroz', '170 g'], ['Frango em cubos', '140 g'], ['Legumes', V], ['Azeite', '1 colher de chá']],
    como: ['Refogue alho, cebola e o frango em cubos no azeite.', 'Junte o arroz, os legumes e 1 xícara e meia de água para cada xícara de arroz cru.', 'Cozinhe 5 minutos depois de pegar pressão e espere sair sozinha.', 'Faça para vários dias e pese a sua porção depois de pronta.'] },
  { nome: 'Macarrão com carne moída', kcal: 540, prot: 41, min: 20, emoji: '🍝',
    ing: [['Macarrão', '180 g'], ['Carne moída magra', '110 g'], ['Molho de tomate', '80 g'], ['Salada', V]],
    como: ['Cozinhe o macarrão e escorra.', 'Doure a carne, escorra a gordura e junte o molho.', 'Misture tudo e sirva com a salada.'] },
  { nome: 'Omelete rápida', kcal: 490, prot: 31, min: 5, emoji: '🥚',
    ing: [['Ovos', '3'], ['Ricota', '50 g'], ['Pão integral', '2 fatias'], ['Fruta', '1'], ['Salada', V]],
    como: ['Bata os ovos com sal e despeje na frigideira antiaderente.', 'Ponha a ricota, dobre e sirva com o pão.', 'Para quando você chegar sem energia ou faltar ingrediente.'] }
];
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

let atual = refeicaoDaHora(agora()), vista = atual;

function pinta() {
  const m = agora(), unica = vista.id === 'cafe' || vista.id === 'lanche';
  document.body.dataset.r = vista.id;
  document.querySelector('meta[name=theme-color]').content = vista.cor;
  $('quando').textContent = vista !== atual ? 'Outra refeição' : m < vista.ini ? 'Próxima refeição' : 'Agora';
  $('titulo').textContent = vista.nome;
  $('resumo').textContent = (vista.fim === 1440 ? `A partir das ${hora(vista.ini)}` : `Das ${hora(vista.ini)} às ${hora(vista.fim)}`) + '. Toque para ver a receita.';
  $('abas').innerHTML = REFEICOES.map(r => `<button data-id="${r.id}" aria-pressed="${r === vista}">${r.aba}<small>${r === atual && m >= r.ini ? 'agora' : hora(r.ini)}</small></button>`).join('');
  $('receitas').innerHTML = RECEITAS.map((r, i) => (unica ? r.ref?.includes(vista.id) : !r.ref)
    ? `<button data-i="${i}"><span aria-hidden="true">${r.emoji}</span>${r.nome}</button>` : '').join('');
}
function abre(r) {
  $('detalhe').innerHTML = `<h2>${r.emoji} ${r.nome}</h2>
    <p class="dados">${r.kcal} kcal, ${r.prot} g de proteína, ${r.min} min</p>
    <ul class="ing">${r.ing.map(([n, q]) => `<li><span>${n}</span><b>${q}</b></li>`).join('')}</ul>
    <h3>Como fazer</h3><ol>${r.como.map(c => `<li>${c}</li>`).join('')}</ol>`;
  $('receita').showModal();
  $('receita').scrollTop = 0;
}
$('abas').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  vista = REFEICOES.find(r => r.id === b.dataset.id); pinta(); scrollTo(0, 0);
};
$('receitas').onclick = e => {
  const b = e.target.closest('button'); if (b) abre(RECEITAS[b.dataset.i]);
};
$('fechar').onclick = () => $('receita').close();
$('receita').onclick = e => { if (e.target === $('receita')) $('receita').close(); };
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
