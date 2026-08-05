/* =========================================================
   JUJUTSUDLE — adivinhe o feiticeiro
   Quatro modos: Clássico, Jutsu, Falas, Olho.
   Dados de ficha e nomes de técnica são factuais da obra.
   As falas foram escritas para este jogo (não são diálogo transcrito).
   ========================================================= */

/* ---------- arcos, em ordem cronológica de publicação ---------- */
const ARCOS = [
  "Jujutsu Kaisen 0",
  "Vaso de Sukuna",
  "Maldição do Ventre",
  "Intercâmbio com Kyoto",
  "Pinturas da Morte",
  "Inventário Oculto",
  "Incidente de Shibuya",
  "Jogo de Extermínio"
];

/* ---------- elenco ----------
   afil: pode ter mais de uma (gera amarelo de coincidência parcial)
   grau / natureza / ano: campos da ficha
   estreia: índice em ARCOS
   jutsu: técnica real da obra + descrição própria
   fala: linha original escrita para o jogo + destinatário + arco
   olho: parâmetros do desenho vetorial (arte gerada por código)
*/
const ELENCO = [
  {
    nome: "Yuji Itadori", genero: "Masculino", afil: ["Escola de Tóquio"],
    grau: "Grau 1", natureza: "Humano", ano: "1º ano", estreia: 1,
    jutsu: { nome: "Punho Divergente", jp: "逕庭拳", efeito: "Sem técnica herdada: soca com energia amaldiçoada atrasada, que estoura um instante depois do impacto." },
    fala: { linha: "Não dá pra salvar todo mundo. Dá pra salvar quem está na minha frente.", para: "Megumi Fushiguro", arco: 1 },
    olho: { iris: "#7C4A3A", sclera: "#F2EFEA", pupila: "redonda", lid: 1.0, marcas: [] }
  },
  {
    nome: "Megumi Fushiguro", genero: "Masculino", afil: ["Escola de Tóquio", "Clã Zenin"],
    grau: "Grau 2", natureza: "Humano", ano: "1º ano", estreia: 1,
    jutsu: { nome: "Técnica das Dez Sombras", jp: "十種影法術", efeito: "Invoca shikigami a partir da própria sombra: cães divinos, sapo, corvo, elefante, e o incontrolável Nue." },
    fala: { linha: "Eu não sou bom moço. Eu só escolho quem vale a pena salvar.", para: "Yuji Itadori", arco: 1 },
    olho: { iris: "#1F3D33", sclera: "#EFF1EF", pupila: "redonda", lid: 0.82, marcas: [] }
  },
  {
    nome: "Nobara Kugisaki", genero: "Feminino", afil: ["Escola de Tóquio"],
    grau: "Grau 3", natureza: "Humano", ano: "1º ano", estreia: 1,
    jutsu: { nome: "Técnica do Boneco de Palha", jp: "芻霊呪法", efeito: "Martelo e pregos amaldiçoados: acerta o boneco e o dano viaja até a vítima. Remate: Ressonância." },
    fala: { linha: "Eu gosto de mim. Bem-vestida, bem-arrumada e batendo forte.", para: "Yuji Itadori", arco: 3 },
    olho: { iris: "#B4622C", sclera: "#F4F0EA", pupila: "redonda", lid: 1.05, marcas: [] }
  },
  {
    nome: "Satoru Gojo", genero: "Masculino", afil: ["Escola de Tóquio", "Clã Gojo"],
    grau: "Especial", natureza: "Humano", ano: "Professor", estreia: 1,
    jutsu: { nome: "Ilimitado", jp: "無下限呪術", efeito: "Manipula o infinito no espaço entre ele e o resto: Azul atrai, Vermelho repele, Roxo apaga. Expansão: Vazio Infinito." },
    fala: { linha: "Fica tranquilo. Enquanto eu estiver aqui, não tem com o que se preocupar.", para: "Yuji Itadori", arco: 1 },
    olho: { iris: "#54B7E8", sclera: "#FBFCFE", pupila: "redonda", lid: 1.0, marcas: ["brilho"] }
  },
  {
    nome: "Suguru Geto", genero: "Masculino", afil: ["Feiticeiros das Trevas", "Escola de Tóquio"],
    grau: "Especial", natureza: "Humano", ano: "Ex-aluno", estreia: 0,
    jutsu: { nome: "Manipulação de Espíritos Amaldiçoados", jp: "呪霊操術", efeito: "Absorve maldições derrotadas e as invoca depois como exército particular." },
    fala: { linha: "Um mundo só de feiticeiros. É simples assim, Satoru.", para: "Satoru Gojo", arco: 5 },
    olho: { iris: "#241D2B", sclera: "#F0EEF2", pupila: "redonda", lid: 0.8, marcas: [] }
  },
  {
    nome: "Maki Zenin", genero: "Feminino", afil: ["Escola de Tóquio", "Clã Zenin"],
    grau: "Grau 4", natureza: "Humano", ano: "2º ano", estreia: 1,
    jutsu: { nome: "Restrição Celestial (parcial)", jp: "天与呪縛", efeito: "Nasceu praticamente sem energia amaldiçoada e trocou isso por físico bruto. Luta com armamento amaldiçoado." },
    fala: { linha: "O clã me chamou de lixo. Ótimo. Lixo não tem nada a perder.", para: "Mai Zenin", arco: 3 },
    olho: { iris: "#3E5C42", sclera: "#F1F2EF", pupila: "redonda", lid: 0.9, marcas: ["oculos"] }
  },
  {
    nome: "Toge Inumaki", genero: "Masculino", afil: ["Escola de Tóquio"],
    grau: "Semi-especial", natureza: "Humano", ano: "2º ano", estreia: 1,
    jutsu: { nome: "Fala Amaldiçoada", jp: "呪言", efeito: "A palavra vira ordem: quem ouve obedece. Por isso ele conversa só com nomes de recheio de onigiri." },
    fala: { linha: "Salmão. Bonito ralado. Ova de bacalhau.", para: "Panda", arco: 3 },
    olho: { iris: "#6E3B57", sclera: "#F3EFF1", pupila: "redonda", lid: 0.86, marcas: ["gola"] }
  },
  {
    nome: "Panda", genero: "Masculino", afil: ["Escola de Tóquio"],
    grau: "Semi-especial", natureza: "Corpo Amaldiçoado", ano: "2º ano", estreia: 1,
    jutsu: { nome: "Corpo Amaldiçoado Mutante", jp: "突然変異呪骸", efeito: "Cadáver amaldiçoado com três núcleos: troca de núcleo para mudar de forma, do Gorila ao Irmão Mais Velho." },
    fala: { linha: "Sou um cadáver amaldiçoado. E não, eu não sou um panda.", para: "Yuji Itadori", arco: 1 },
    olho: { iris: "#161616", sclera: "#F6F4EF", pupila: "redonda", lid: 1.15, marcas: ["mancha"] }
  },
  {
    nome: "Yuta Okkotsu", genero: "Masculino", afil: ["Escola de Tóquio"],
    grau: "Especial", natureza: "Humano", ano: "2º ano", estreia: 0,
    jutsu: { nome: "Cópia", jp: "模倣", efeito: "Copia a técnica de quem enfrenta, com reserva de energia fora da curva. Ligado à maldição de Rika Orimoto." },
    fala: { linha: "Rika, me empresta sua força mais uma vez.", para: "Rika Orimoto", arco: 0 },
    olho: { iris: "#2B3A4E", sclera: "#F0F2F5", pupila: "redonda", lid: 0.95, marcas: [] }
  },
  {
    nome: "Kento Nanami", genero: "Masculino", afil: ["Escola de Tóquio"],
    grau: "Grau 1", natureza: "Humano", ano: "Ex-aluno", estreia: 2,
    jutsu: { nome: "Técnica da Proporção", jp: "十劃呪法", efeito: "Marca o ponto sete-para-três de qualquer coisa e transforma aquele ponto em fraqueza garantida." },
    fala: { linha: "Trabalho é trabalho. Termina o expediente e vamos comer pão.", para: "Yuji Itadori", arco: 2 },
    olho: { iris: "#8A6A2F", sclera: "#F2F1EC", pupila: "redonda", lid: 0.78, marcas: ["oculos"] }
  },
  {
    nome: "Ryomen Sukuna", genero: "Masculino", afil: ["Independente"],
    grau: "Especial", natureza: "Maldição", ano: "—", estreia: 1,
    jutsu: { nome: "Desmantelar e Cortar", jp: "解・捌", efeito: "Cortes à distância ajustados à energia do alvo. Expansão: Santuário Malevolente, um domínio sem barreira." },
    fala: { linha: "Fica quieto e assiste. O trono é meu.", para: "Yuji Itadori", arco: 1 },
    olho: { iris: "#B0202C", sclera: "#F5EDEA", pupila: "fenda", lid: 1.0, marcas: ["tatuagem", "segundo-olho"] }
  },
  {
    nome: "Mahito", genero: "Masculino", afil: ["Facção das Maldições"],
    grau: "Especial", natureza: "Maldição", ano: "—", estreia: 2,
    jutsu: { nome: "Transfiguração Ociosa", jp: "無為転変", efeito: "Toca a alma e remodela o corpo em volta dela. Expansão: Corpo Autoencarnado da Perfeição." },
    fala: { linha: "O corpo é só a forma que a alma resolveu tomar.", para: "Yuji Itadori", arco: 2 },
    olho: { iris: "#7E8CA0", sclera: "#EDEFF3", pupila: "redonda", lid: 1.1, marcas: ["costura"] }
  },
  {
    nome: "Jogo", genero: "Masculino", afil: ["Facção das Maldições"],
    grau: "Especial", natureza: "Maldição", ano: "—", estreia: 2,
    jutsu: { nome: "Chamas Amaldiçoadas", jp: "呪炎", efeito: "Magma, brasa e explosão. Expansão: Vulcão da Ruína Coincidente." },
    fala: { linha: "Este planeta enjoou de vocês. Eu só vim confirmar.", para: "Satoru Gojo", arco: 2 },
    olho: { iris: "#C4581E", sclera: "#F0E7DC", pupila: "redonda", lid: 1.25, marcas: ["costura", "chifre"] }
  },
  {
    nome: "Hanami", genero: "Indefinido", afil: ["Facção das Maldições"],
    grau: "Especial", natureza: "Maldição", ano: "—", estreia: 3,
    jutsu: { nome: "Manipulação de Plantas", jp: "植物操作", efeito: "Faz brotar raízes, esporos e sementes que drenam energia amaldiçoada de quem toca." },
    fala: { linha: "A floresta não negocia com quem a queima.", para: "Aoi Todo", arco: 3 },
    olho: { iris: "#4E7A33", sclera: "#E9EFE2", pupila: "redonda", lid: 1.2, marcas: ["galho"] }
  },
  {
    nome: "Choso", genero: "Masculino", afil: ["Facção das Maldições"],
    grau: "Especial", natureza: "Corpo Amaldiçoado", ano: "—", estreia: 4,
    jutsu: { nome: "Manipulação de Sangue", jp: "血の操作", efeito: "Molda o próprio sangue em lâminas e projéteis. Ápice: Fluxo Convergente." },
    fala: { linha: "Ele é meu irmão mais novo. Isso basta pra mim.", para: "Yuji Itadori", arco: 6 },
    olho: { iris: "#4A2733", sclera: "#F1E9EC", pupila: "redonda", lid: 0.88, marcas: ["marca-nasal"] }
  },
  {
    nome: "Kenjaku", genero: "Masculino", afil: ["Feiticeiros das Trevas"],
    grau: "Especial", natureza: "Humano", ano: "—", estreia: 6,
    jutsu: { nome: "Troca de Corpos", jp: "肉体乗っ取り", efeito: "Transplanta o próprio cérebro em outro corpo e herda a técnica dele. Mil anos de coleção." },
    fala: { linha: "Já usei mais corpos do que você conheceu pessoas.", para: "Satoru Gojo", arco: 6 },
    olho: { iris: "#2E2436", sclera: "#EFEDF1", pupila: "redonda", lid: 0.9, marcas: ["costura-testa"] }
  },
  {
    nome: "Toji Fushiguro", genero: "Masculino", afil: ["Feiticeiros das Trevas", "Clã Zenin"],
    grau: "Não classificado", natureza: "Humano", ano: "—", estreia: 5,
    jutsu: { nome: "Restrição Celestial", jp: "天与呪縛", efeito: "Zero energia amaldiçoada em troca de um corpo absurdo. Carrega armas no Inventário, incluindo a Lança Invertida do Céu." },
    fala: { linha: "Não preciso de energia amaldiçoada pra te matar.", para: "Satoru Gojo", arco: 5 },
    olho: { iris: "#2C3B34", sclera: "#EFF1EE", pupila: "redonda", lid: 0.72, marcas: ["cicatriz"] }
  },
  {
    nome: "Aoi Todo", genero: "Masculino", afil: ["Escola de Kyoto"],
    grau: "Grau 1", natureza: "Humano", ano: "3º ano", estreia: 3,
    jutsu: { nome: "Boogie Woogie", jp: "不義遊戯", efeito: "Bate palma e troca de lugar dois alvos com energia amaldiçoada dentro do alcance." },
    fala: { linha: "Antes de lutar, me responde: qual é o seu tipo de mulher?", para: "Yuji Itadori", arco: 3 },
    olho: { iris: "#3B2E2A", sclera: "#F2EEEA", pupila: "redonda", lid: 1.1, marcas: [] }
  },
  {
    nome: "Kasumi Miwa", genero: "Feminino", afil: ["Escola de Kyoto"],
    grau: "Grau 3", natureza: "Humano", ano: "2º ano", estreia: 3,
    jutsu: { nome: "Estilo Nova Sombra: Simples Domínio", jp: "新陰流 簡易領域", efeito: "Não tem técnica inata: usa esgrima e um círculo defensivo que corta o que entra no raio da lâmina." },
    fala: { linha: "Eu só queria um emprego estável, sinceramente.", para: "Kasumi Miwa", arco: 3 },
    olho: { iris: "#3F5A82", sclera: "#F0F3F7", pupila: "redonda", lid: 1.05, marcas: [] }
  },
  {
    nome: "Momo Nishimiya", genero: "Feminino", afil: ["Escola de Kyoto"],
    grau: "Grau 2", natureza: "Humano", ano: "3º ano", estreia: 3,
    jutsu: { nome: "Vassoura Amaldiçoada", jp: "呪具・箒", efeito: "Voa numa vassoura amaldiçoada e usa correntes de vento para cortar e reconhecer o terreno." },
    fala: { linha: "Vocês nunca levam as feiticeiras a sério. Nunca.", para: "Nobara Kugisaki", arco: 3 },
    olho: { iris: "#C08A2E", sclera: "#F6F1E6", pupila: "redonda", lid: 1.12, marcas: [] }
  },
  {
    nome: "Noritoshi Kamo", genero: "Masculino", afil: ["Escola de Kyoto", "Clã Kamo"],
    grau: "Semi-especial", natureza: "Humano", ano: "3º ano", estreia: 3,
    jutsu: { nome: "Manipulação de Sangue", jp: "赤血操術", efeito: "Técnica de sangue do clã Kamo: controla o próprio fluxo sanguíneo e o dispara como projétil." },
    fala: { linha: "O sangue do clã não me deixa errar duas vezes.", para: "Aoi Todo", arco: 3 },
    olho: { iris: "#5D2A31", sclera: "#F2ECEC", pupila: "redonda", lid: 0.85, marcas: [] }
  },
  {
    nome: "Mai Zenin", genero: "Feminino", afil: ["Escola de Kyoto", "Clã Zenin"],
    grau: "Grau 3", natureza: "Humano", ano: "2º ano", estreia: 3,
    jutsu: { nome: "Construção", jp: "構築術式", efeito: "Cria matéria do zero gastando muita energia amaldiçoada. Na prática: munição para o revólver." },
    fala: { linha: "Você foi embora e me deixou sozinha com eles, irmã.", para: "Maki Zenin", arco: 3 },
    olho: { iris: "#4B5F49", sclera: "#F1F2EE", pupila: "redonda", lid: 0.92, marcas: [] }
  },
  {
    nome: "Kokichi Muta", genero: "Masculino", afil: ["Escola de Kyoto"],
    grau: "Semi-especial", natureza: "Humano", ano: "2º ano", estreia: 3,
    jutsu: { nome: "Manipulação de Fantoches", jp: "傀儡操術", efeito: "Opera o boneco Mechamaru à distância, sem sair do quarto — o corpo real nunca esteve em campo." },
    fala: { linha: "Meu corpo nunca saiu daquele quarto. Nem um dia.", para: "Mahito", arco: 3 },
    olho: { iris: "#5A6673", sclera: "#EDEFF2", pupila: "redonda", lid: 0.75, marcas: ["bandagem"] }
  },
  {
    nome: "Utahime Iori", genero: "Feminino", afil: ["Escola de Kyoto"],
    grau: "Semi-especial", natureza: "Humano", ano: "Professora", estreia: 3,
    fala: { linha: "Gojo, juro que um dia eu te acerto.", para: "Satoru Gojo", arco: 3 },
    olho: { iris: "#3A2A3E", sclera: "#F1EEF2", pupila: "redonda", lid: 0.95, marcas: ["cicatriz"] }
  },
  {
    nome: "Shoko Ieiri", genero: "Feminino", afil: ["Escola de Tóquio"],
    grau: "Grau 1", natureza: "Humano", ano: "Médica", estreia: 1,
    jutsu: { nome: "Técnica Amaldiçoada Reversa", jp: "反転術式", efeito: "Inverte a energia amaldiçoada para curar — e consegue curar outras pessoas, o que quase ninguém faz." },
    fala: { linha: "Eu costuro vocês de volta. Lutar é problema seu.", para: "Satoru Gojo", arco: 5 },
    olho: { iris: "#4A3B33", sclera: "#F2EFEB", pupila: "redonda", lid: 0.7, marcas: ["olheira"] }
  },
  {
    nome: "Masamichi Yaga", genero: "Masculino", afil: ["Escola de Tóquio"],
    grau: "Grau 1", natureza: "Humano", ano: "Diretor", estreia: 1,
    jutsu: { nome: "Cadáveres Amaldiçoados", jp: "呪骸操術", efeito: "Constrói bonecos amaldiçoados e dá alma a eles. Panda é obra sua." },
    fala: { linha: "O boneco só ganha alma se quem costura tiver uma.", para: "Masamichi Yaga", arco: 1 },
    olho: { iris: "#241F1C", sclera: "#EFEDEA", pupila: "redonda", lid: 0.68, marcas: ["oculos"] }
  },
  {
    nome: "Mei Mei", genero: "Feminino", afil: ["Independente", "Escola de Tóquio"],
    grau: "Grau 1", natureza: "Humano", ano: "Ex-aluna", estreia: 3,
    jutsu: { nome: "Manipulação de Corvos", jp: "黒鳥操術", efeito: "Comanda um bando de corvos para vigiar, atacar e explodir. Cobra caro por cada serviço." },
    fala: { linha: "Meu preço é alto, e ainda assim eu sou barata.", para: "Yuji Itadori", arco: 3 },
    olho: { iris: "#6B6F79", sclera: "#F1F2F5", pupila: "redonda", lid: 0.82, marcas: [] }
  },
  {
    nome: "Yuki Tsukumo", genero: "Feminino", afil: ["Independente"],
    grau: "Especial", natureza: "Humano", ano: "—", estreia: 5,
    jutsu: { nome: "Estrela Ardente", jp: "星の怒り", efeito: "Adiciona massa virtual a si mesma e ao shikigami Garuda: o golpe pesa muito mais do que deveria." },
    fala: { linha: "Quer mudar o mundo comigo, ou só reclamar dele?", para: "Suguru Geto", arco: 5 },
    olho: { iris: "#C9A227", sclera: "#F6F2E7", pupila: "redonda", lid: 1.08, marcas: [] }
  },
  {
    nome: "Kinji Hakari", genero: "Masculino", afil: ["Escola de Tóquio"],
    grau: "Grau 1", natureza: "Humano", ano: "3º ano", estreia: 7,
    jutsu: { nome: "Aposta Ociosa da Morte", jp: "坐殺博徒", efeito: "Expansão de domínio em forma de pachinko: se der jackpot, ganha regeneração e energia infinitas por alguns minutos." },
    fala: { linha: "A vida é pachinko. Eu só preciso acertar uma vez.", para: "Kirara Hoshi", arco: 7 },
    olho: { iris: "#2A2A2E", sclera: "#F0F0F2", pupila: "redonda", lid: 1.15, marcas: [] }
  },
  {
    nome: "Uraume", genero: "Indefinido", afil: ["Independente"],
    grau: "Especial", natureza: "Humano", ano: "—", estreia: 6,
    jutsu: { nome: "Formação de Gelo", jp: "氷凝呪法", efeito: "Congela o ambiente e ergue estruturas de gelo. Serve Sukuna há mais de mil anos." },
    fala: { linha: "Aguarde mais um pouco. O trono está sendo preparado.", para: "Ryomen Sukuna", arco: 6 },
    olho: { iris: "#7FB8C9", sclera: "#EEF5F7", pupila: "redonda", lid: 0.8, marcas: ["marca-facial"] }
  },
  {
    nome: "Takuma Ino", genero: "Masculino", afil: ["Escola de Tóquio"],
    grau: "Grau 2", natureza: "Humano", ano: "Ex-aluno", estreia: 6,
    jutsu: { nome: "Selo das Feras Auspiciosas", jp: "瑞獣顕現", efeito: "Invoca feras auspiciosas para atacar e proteger, seguindo o manual que Nanami deixou." },
    fala: { linha: "O Nanami-san me ensinou a não morrer por bravata.", para: "Yuji Itadori", arco: 6 },
    olho: { iris: "#3D4A5C", sclera: "#EFF1F4", pupila: "redonda", lid: 0.88, marcas: [] }
  },
  {
    nome: "Hajime Kashimo", genero: "Masculino", afil: ["Independente"],
    grau: "Especial", natureza: "Humano", ano: "—", estreia: 7,
    jutsu: { nome: "Manipulação de Eletricidade", jp: "雷", efeito: "Vira eletricidade em combate. Entrou no Jogo de Extermínio só para achar uma luta de verdade." },
    fala: { linha: "Quatrocentos anos procurando alguém que valha a luta.", para: "Kinji Hakari", arco: 7 },
    olho: { iris: "#D9A520", sclera: "#F7F2E4", pupila: "redonda", lid: 1.0, marcas: [] }
  }
];

/* ---------- utilitários ---------- */

const norm = s => s.toLowerCase()
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9 ]/g, "").trim();

const NOMES = ELENCO.map(c => c.nome);

function seedFromDay(offset) {
  const d = new Date();
  const dias = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  let x = (dias * 2654435761 + offset * 40503) >>> 0;
  x ^= x >>> 15; x = Math.imul(x, 2246822519); x ^= x >>> 13;
  return x >>> 0;
}

function pickDaily(pool, offset) {
  return pool[seedFromDay(offset) % pool.length];
}

/* ---------- desenho do olho (arte vetorial gerada por código) ---------- */

function eyeSVG(cfg, blur) {
  const lid = cfg.lid || 1;
  const up = 40 * lid, dn = 26 * lid;
  const marcas = cfg.marcas || [];

  const lidPath =
    `M26 84 C 76 ${84 - up}, 224 ${84 - up}, 276 76 ` +
    `C 224 ${76 + dn}, 76 ${84 + dn}, 26 84 Z`;

  const pupila = cfg.pupila === "fenda"
    ? `<ellipse cx="150" cy="80" rx="6" ry="27" fill="#080808"/>`
    : `<circle cx="150" cy="80" r="14" fill="#0A0A0C"/>`;

  const fundo = [], frente = [];

  if (marcas.includes("mancha"))
    fundo.push(`<ellipse cx="150" cy="80" rx="112" ry="70" fill="#131316"/>`);
  if (marcas.includes("gola"))
    fundo.push(`<path d="M14 146 h272" stroke="#2E3644" stroke-width="30"/>`);
  if (marcas.includes("brilho"))
    frente.push(`<circle cx="150" cy="80" r="54" fill="none" stroke="${cfg.iris}" stroke-width="1.5" opacity=".5"/>
                 <circle cx="150" cy="80" r="72" fill="none" stroke="${cfg.iris}" stroke-width="1" opacity=".28"/>`);
  if (marcas.includes("tatuagem"))
    frente.push(`<path d="M76 30 h152" stroke="#0F0F12" stroke-width="7" stroke-linecap="round"/>
                 <path d="M96 16 h112" stroke="#0F0F12" stroke-width="5" stroke-linecap="round" opacity=".8"/>`);
  if (marcas.includes("segundo-olho"))
    frente.push(`<path d="M112 138 C 132 124, 168 124, 188 138 C 168 150, 132 150, 112 138 Z" fill="${cfg.sclera}"/>
                 <circle cx="150" cy="138" r="10" fill="${cfg.iris}"/>
                 <ellipse cx="150" cy="138" rx="3" ry="7" fill="#080808"/>`);
  if (marcas.includes("costura"))
    frente.push(`<path d="M58 122 q92 24 184 0" stroke="#2B2B33" stroke-width="2.5" fill="none"/>
                 <path d="M92 117 v16 M126 125 v16 M160 126 v16 M194 118 v16" stroke="#2B2B33" stroke-width="2.5"/>`);
  if (marcas.includes("costura-testa"))
    frente.push(`<path d="M62 24 q88 -14 176 0" stroke="#2B2B33" stroke-width="3" fill="none"/>
                 <path d="M98 16 v16 M150 12 v16 M202 16 v16" stroke="#2B2B33" stroke-width="2.5"/>`);
  if (marcas.includes("cicatriz"))
    frente.push(`<path d="M204 22 l20 42" stroke="#8C6A66" stroke-width="4" stroke-linecap="round" opacity=".85"/>`);
  if (marcas.includes("marca-nasal"))
    frente.push(`<path d="M130 136 q20 12 40 0" stroke="#5A2F3B" stroke-width="7" fill="none" stroke-linecap="round"/>`);
  if (marcas.includes("marca-facial"))
    frente.push(`<path d="M196 106 q16 16 8 34" stroke="#B85A6E" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>`);
  if (marcas.includes("oculos"))
    frente.push(`<rect x="36" y="46" width="228" height="70" rx="6" fill="none" stroke="#31353D" stroke-width="4.5" opacity=".92"/>
                 <path d="M264 60 h32" stroke="#31353D" stroke-width="4.5" stroke-linecap="round"/>`);
  if (marcas.includes("bandagem"))
    frente.push(`<path d="M34 40 h232 M34 58 h232 M34 104 h232" stroke="#DCD8CE" stroke-width="10" opacity=".93" stroke-linecap="round"/>`);
  if (marcas.includes("galho"))
    frente.push(`<path d="M46 122 q42 -20 62 4 M254 38 q-36 -18 -62 6" stroke="#4E7A33" stroke-width="4.5" fill="none" stroke-linecap="round"/>`);
  if (marcas.includes("olheira"))
    frente.push(`<path d="M82 116 q68 20 136 0" stroke="#6A5C63" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/>`);
  if (marcas.includes("chifre"))
    frente.push(`<path d="M150 30 l14 -26 l14 26 Z" fill="#8E3B12" opacity=".9"/>`);

  return `<svg viewBox="0 0 300 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Olho registrado, imagem fora de foco">
    <defs>
      <clipPath id="lidClip"><path d="${lidPath}"/></clipPath>
      <radialGradient id="irisGrad">
        <stop offset="0%" stop-color="${cfg.iris}" stop-opacity="1"/>
        <stop offset="60%" stop-color="${cfg.iris}" stop-opacity=".85"/>
        <stop offset="100%" stop-color="#0C0C10" stop-opacity=".92"/>
      </radialGradient>
      <filter id="soften" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="${blur}"/>
      </filter>
    </defs>
    <g filter="url(#soften)">
      ${fundo.join("\n")}
      <g clip-path="url(#lidClip)">
        <rect x="0" y="0" width="300" height="160" fill="${cfg.sclera}"/>
        <circle cx="150" cy="80" r="34" fill="url(#irisGrad)"/>
        <g opacity=".45" stroke="${cfg.sclera}" stroke-width="1">
          <path d="M150 50 v10 M150 100 v10 M120 80 h10 M170 80 h10 M128 58 l8 8 M164 94 l8 8"/>
        </g>
        ${pupila}
        <circle cx="139" cy="68" r="6" fill="#FFFFFF" opacity=".9"/>
        <path d="${lidPath}" fill="none" stroke="#0C1220" stroke-width="16" opacity=".22"/>
      </g>
      <path d="M26 84 C 76 ${84 - up}, 224 ${84 - up}, 276 76" fill="none" stroke="#101018" stroke-width="8" stroke-linecap="round"/>
      <path d="M26 84 C 76 ${84 + dn}, 224 ${84 + dn}, 276 76" fill="none" stroke="#101018" stroke-width="4" stroke-linecap="round"/>
      ${frente.join("\n")}
    </g>
  </svg>`;
}

/* ---------- comparação da ficha (modo clássico) ---------- */

function compararFicha(palpite, alvo) {
  const cmp = (a, b) => a === b ? "hit" : "miss";
  const afilA = palpite.afil, afilB = alvo.afil;
  const inter = afilA.filter(x => afilB.includes(x)).length;
  const afilEstado = inter === 0 ? "miss"
    : (afilA.length === afilB.length && inter === afilA.length) ? "hit" : "near";

  let estreiaSeta = "";
  if (palpite.estreia < alvo.estreia) estreiaSeta = "↑";
  else if (palpite.estreia > alvo.estreia) estreiaSeta = "↓";

  return [
    { texto: palpite.genero, estado: cmp(palpite.genero, alvo.genero) },
    { texto: palpite.afil.join(" · "), estado: afilEstado },
    { texto: palpite.grau, estado: cmp(palpite.grau, alvo.grau) },
    { texto: palpite.natureza, estado: cmp(palpite.natureza, alvo.natureza) },
    { texto: palpite.ano, estado: cmp(palpite.ano, alvo.ano) },
    { texto: ARCOS[palpite.estreia], estado: cmp(palpite.estreia, alvo.estreia), seta: estreiaSeta }
  ];
}

/* ---------- autocomplete ---------- */

function montarCombo(painel, jogo) {
  const combo = painel.querySelector(".combo");
  combo.innerHTML = `
    <input type="text" class="guess-input" autocomplete="off" spellcheck="false"
           placeholder="Digite o nome do feiticeiro…"
           role="combobox" aria-expanded="false" aria-autocomplete="list">
    <button type="button" class="guess-btn">Registrar</button>
    <ul class="suggestions" role="listbox" aria-label="Sugestões" hidden></ul>`;

  const input = combo.querySelector(".guess-input");
  const botao = combo.querySelector(".guess-btn");
  const lista = combo.querySelector(".suggestions");
  let ativo = -1, atuais = [];

  function fechar() {
    lista.hidden = true;
    input.setAttribute("aria-expanded", "false");
    ativo = -1;
  }

  function abrir(termo) {
    const t = norm(termo);
    atuais = jogo.pool
      .filter(c => !t || norm(c.nome).includes(t))
      .slice(0, 40);

    if (!atuais.length) { fechar(); return; }

    lista.innerHTML = atuais.map((c, i) => {
      const usado = jogo.tentativas.includes(c.nome);
      return `<li role="option" data-i="${i}" data-used="${usado}" aria-selected="false">
                <span>${c.nome}</span>
                <span class="sug-tag">${usado ? "já tentado" : c.afil[0]}</span>
              </li>`;
    }).join("");

    lista.hidden = false;
    input.setAttribute("aria-expanded", "true");
    ativo = -1;
  }

  function destacar(i) {
    [...lista.children].forEach((li, idx) => li.setAttribute("aria-selected", idx === i));
    if (i >= 0 && lista.children[i]) lista.children[i].scrollIntoView({ block: "nearest" });
  }

  function enviar(nome) {
    const escolhido = nome || input.value;
    const alvo = jogo.pool.find(c => norm(c.nome) === norm(escolhido));
    if (!alvo) { jogo.aviso("Nome não consta no arquivo. Use a lista de sugestões."); return; }
    if (jogo.tentativas.includes(alvo.nome)) { jogo.aviso("Esse nome já foi registrado nesta rodada."); return; }
    input.value = "";
    fechar();
    jogo.registrar(alvo);
  }

  input.addEventListener("focus", () => abrir(input.value));
  input.addEventListener("input", () => abrir(input.value));

  input.addEventListener("keydown", e => {
    if (lista.hidden && e.key === "ArrowDown") { abrir(input.value); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); ativo = Math.min(ativo + 1, atuais.length - 1); destacar(ativo); }
    else if (e.key === "ArrowUp") { e.preventDefault(); ativo = Math.max(ativo - 1, 0); destacar(ativo); }
    else if (e.key === "Enter") { e.preventDefault(); enviar(ativo >= 0 ? atuais[ativo].nome : null); }
    else if (e.key === "Escape") fechar();
  });

  lista.addEventListener("mousedown", e => {
    const li = e.target.closest("li");
    if (li) { e.preventDefault(); enviar(atuais[+li.dataset.i].nome); }
  });

  botao.addEventListener("click", () => enviar());
  document.addEventListener("click", e => { if (!combo.contains(e.target)) fechar(); });

  return { input, botao };
}

/* ---------- fábrica de modos ---------- */

function criarJogo(modo, cfg) {
  const painel = document.querySelector(`[data-panel="${modo}"]`);
  const notice = painel.querySelector(".notice");
  const logBloco = painel.querySelector(".log-block");
  const log = painel.querySelector(".log");
  const scoring = painel.querySelector(".scoring");
  const abaBtn = document.querySelector(`.mode-btn[data-mode="${modo}"]`);

  const jogo = {
    modo,
    pool: cfg.pool,
    alvo: null,
    tentativas: [],
    dicas: [],
    estrelas: 5,
    resolvido: false,
    aviso(texto, tom) {
      notice.textContent = texto;
      notice.dataset.tone = tom || "erro";
    }
  };

  if (cfg.dicas) {
    scoring.innerHTML = `
      <div class="stars-block">
        <span class="field-label">Avaliação</span>
        <div class="stars" role="img" aria-label="5 de 5 estrelas">★★★★★</div>
      </div>
      <div class="hints">
        <span class="field-label">Liberar informação restrita <small>(custa 1 estrela)</small></span>
        <div class="hint-row">
          ${cfg.dicas.map((d, i) => `<button type="button" class="hint-btn" data-hint="${i}">${d.rotulo}</button>`).join("")}
        </div>
        <dl class="hint-list"></dl>
      </div>`;
  }

  const stars = scoring ? scoring.querySelector(".stars") : null;
  const hintList = scoring ? scoring.querySelector(".hint-list") : null;
  const { input, botao } = montarCombo(painel, jogo);

  function pintarEstrelas() {
    if (!stars) return;
    const cheias = "★".repeat(jogo.estrelas);
    const vazias = "★".repeat(5 - jogo.estrelas);
    stars.innerHTML = cheias + (vazias ? `<span class="spent">${vazias}</span>` : "");
    stars.setAttribute("aria-label", `${jogo.estrelas} de 5 estrelas`);
  }

  function gastarEstrela() {
    jogo.estrelas = Math.max(1, jogo.estrelas - 1);
    pintarEstrelas();
  }

  if (scoring && cfg.dicas) {
    scoring.querySelectorAll(".hint-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (jogo.resolvido) return;
        const i = +btn.dataset.hint;
        const dica = cfg.dicas[i];
        btn.disabled = true;
        gastarEstrela();
        const bloco = document.createElement("div");
        bloco.innerHTML = `<dt>${dica.rotulo}</dt><dd>${dica.valor(jogo.alvo)}</dd>`;
        hintList.appendChild(bloco);
        jogo.dicas.push(dica.rotulo);
      });
    });
  }

  function mostrarResultado() {
    let res = painel.querySelector(".result");
    if (!res) {
      res = document.createElement("section");
      res.className = "result";
      painel.appendChild(res);
    }
    const n = jogo.tentativas.length;
    res.innerHTML = `
      <p class="result-line">Identificado: <b>${jogo.alvo.nome}</b> — ${n} ${n === 1 ? "tentativa" : "tentativas"}, ${jogo.dicas.length} dica(s), ${jogo.estrelas} de 5 estrelas.</p>
      <div class="result-actions">
        <button type="button" class="ghost-btn js-copy">Copiar resultado</button>
        <button type="button" class="ghost-btn js-again">Sortear outro</button>
      </div>`;

    res.querySelector(".js-copy").addEventListener("click", () => {
      const texto = `Jujutsudle · ${cfg.titulo}\n${"★".repeat(jogo.estrelas)}${"☆".repeat(5 - jogo.estrelas)} — ${n} tentativa(s)`;
      navigator.clipboard?.writeText(texto)
        .then(() => jogo.aviso("Resultado copiado.", "ok"))
        .catch(() => jogo.aviso("Não foi possível copiar aqui. Copie manualmente."));
    });

    res.querySelector(".js-again").addEventListener("click", () => reiniciar(true));
  }

  function reiniciar(aleatorio) {
    jogo.tentativas = [];
    jogo.dicas = [];
    jogo.estrelas = 5;
    jogo.resolvido = false;
    jogo.alvo = aleatorio
      ? jogo.pool[Math.floor(Math.random() * jogo.pool.length)]
      : pickDaily(jogo.pool, cfg.offset);

    if (log) log.innerHTML = "";
    if (logBloco) logBloco.hidden = true;
    if (hintList) hintList.innerHTML = "";
    scoring?.querySelectorAll(".hint-btn").forEach(b => b.disabled = false);
    painel.querySelector(".result")?.remove();
    const grade = painel.querySelector(".grid-block");
    if (grade) { grade.hidden = true; painel.querySelector(".grid-rows").innerHTML = ""; }
    abaBtn.classList.remove("is-solved");
    input.disabled = false;
    botao.disabled = false;
    notice.textContent = "";
    pintarEstrelas();
    cfg.render(jogo, painel);
  }

  jogo.registrar = function (escolhido) {
    if (jogo.resolvido) return;
    jogo.tentativas.push(escolhido.nome);
    notice.textContent = "";

    const acertou = escolhido.nome === jogo.alvo.nome;

    if (cfg.linha) {
      cfg.linha(jogo, painel, escolhido, acertou);
    } else {
      logBloco.hidden = false;
      const li = document.createElement("li");
      li.className = acertou ? "is-correct" : "";
      li.innerHTML = `<span class="log-name">${escolhido.nome}</span>
                      <span class="log-verdict">${acertou ? "confirmado" : "rejeitado"}</span>`;
      log.prepend(li);
    }

    if (!acertou && jogo.tentativas.length % 4 === 0) gastarEstrela();
    if (cfg.aoErrar && !acertou) cfg.aoErrar(jogo, painel);

    if (acertou) {
      jogo.resolvido = true;
      input.disabled = true;
      botao.disabled = true;
      abaBtn.classList.add("is-solved");
      cfg.aoAcertar?.(jogo, painel);
      mostrarResultado();
      jogo.aviso("Registro concluído.", "ok");
    }
  };

  reiniciar(false);
  return jogo;
}

/* ---------- configuração de cada modo ---------- */

const comJutsu = ELENCO.filter(c => c.jutsu);

criarJogo("classico", {
  titulo: "Clássico",
  offset: 11,
  pool: ELENCO,
  render() {},
  linha(jogo, painel, escolhido, acertou) {
    const grade = painel.querySelector(".grid-block");
    grade.hidden = false;
    const linhas = painel.querySelector(".grid-rows");
    const campos = compararFicha(escolhido, jogo.alvo);
    const div = document.createElement("div");
    div.className = "grid-row";
    div.innerHTML = `<span class="cell name">${escolhido.nome}</span>` +
      campos.map(c => `<span class="cell ${c.estado}">${c.texto}${c.seta ? `<span class="arrow">${c.seta}</span>` : ""}</span>`).join("");
    linhas.prepend(div);
    if (acertou) div.classList.add("is-correct");
  }
});

criarJogo("jutsu", {
  titulo: "Jutsu",
  offset: 23,
  pool: comJutsu,
  dicas: [
    { rotulo: "Efeito", valor: a => a.jutsu.efeito },
    { rotulo: "Afiliação", valor: a => a.afil.join(" · ") },
    { rotulo: "Grau", valor: a => `${a.grau} · ${a.natureza}` }
  ],
  render(jogo, painel) {
    painel.querySelector(".js-jutsu").innerHTML =
      `${jogo.alvo.jutsu.nome}<span class="jutsu-jp">${jogo.alvo.jutsu.jp}</span>`;
  }
});

criarJogo("falas", {
  titulo: "Falas",
  offset: 37,
  pool: ELENCO.filter(c => c.fala),
  dicas: [
    { rotulo: "Destinatário", valor: a => a.fala.para },
    { rotulo: "Momento", valor: a => ARCOS[a.fala.arco] },
    { rotulo: "Afiliação", valor: a => a.afil.join(" · ") }
  ],
  render(jogo, painel) {
    painel.querySelector(".js-quote").textContent = jogo.alvo.fala.linha;
    const red = painel.querySelector(".js-redaction");
    red.dataset.state = "hidden";
    painel.querySelector(".js-speaker").textContent = "não identificado";
    painel.querySelector(".js-seal").dataset.state = "off";
  },
  aoAcertar(jogo, painel) {
    painel.querySelector(".js-speaker").textContent = jogo.alvo.nome;
    painel.querySelector(".js-redaction").dataset.state = "revealed";
    setTimeout(() => { painel.querySelector(".js-seal").dataset.state = "on"; }, 420);
  }
});

criarJogo("olho", {
  titulo: "Olho",
  offset: 53,
  pool: ELENCO,
  dicas: [
    { rotulo: "Afiliação", valor: a => a.afil.join(" · ") },
    { rotulo: "Ano / função", valor: a => `${a.ano} · ${a.grau}` },
    { rotulo: "Inicial", valor: a => `O nome começa com “${a.nome[0]}”` }
  ],
  render(jogo, painel) {
    jogo.foco = 9;
    painel.querySelector(".js-eye").innerHTML = eyeSVG(jogo.alvo.olho, jogo.foco);
  },
  aoErrar(jogo, painel) {
    jogo.foco = Math.max(0, jogo.foco - 1.6);
    painel.querySelector(".js-eye").innerHTML = eyeSVG(jogo.alvo.olho, jogo.foco);
  },
  aoAcertar(jogo, painel) {
    painel.querySelector(".js-eye").innerHTML = eyeSVG(jogo.alvo.olho, 0);
  }
});

/* ---------- abas ---------- */

document.querySelectorAll(".mode-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mode-btn").forEach(b => {
      const on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });
    document.querySelectorAll(".panel").forEach(p => {
      p.classList.toggle("is-active", p.dataset.panel === btn.dataset.mode);
    });
  });
});

/* ---------- cabeçalho do documento ---------- */

(function carimbarDocumento() {
  const hoje = new Date();
  const dias = Math.floor(Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) / 86400000);
  document.getElementById("doc-number").textContent =
    "JJK—" + String(dias % 1000).padStart(3, "0");
  document.getElementById("doc-date").textContent =
    hoje.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
})();