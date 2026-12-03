// Tabela de drops de NPCs do RPG STAR

export const NPCS_LOOT_TABLE = [
  {
    id: 'ninja_do_som',
    nome: 'Ninja do Som',
    categoria: 'Shinobi',
    icone: '🎵',
    imagem: null, // Ex: 'assets/npcs/ninja_do_som.jpeg'
    drops: [
      { nome: 'Intenção Assassina', chance: 2 },
      { nome: 'Kusanagi', chance: 5 }
    ]
  },
  {
    id: 'ninja_da_nuvem',
    nome: 'Ninja da Nuvem',
    categoria: 'Shinobi',
    icone: '⚡',
    imagem: null,
    drops: [
      { nome: 'Estilo Raio Negro', chance: 2 },
      { nome: 'Zanbato', chance: 10 }
    ]
  },
  {
    id: 'ninja_hyuga',
    nome: 'Ninja Hyūga',
    categoria: 'Shinobi',
    icone: '👁️',
    imagem: null,
    drops: [
      { nome: 'Byakugan Gennin', chance: 10 }
    ]
  },
  {
    id: 'ninja_uchiha',
    nome: 'Ninja Uchiha',
    categoria: 'Shinobi',
    icone: '🔴',
    imagem: null,
    drops: [
      { nome: 'Sharingan', chance: 10 }
    ]
  },
  {
    id: 'ninja_uzushiogakure',
    nome: 'Ninja de Uzushiogakure',
    categoria: 'Shinobi',
    icone: '🌀',
    imagem: null,
    drops: [
      { nome: 'Regeneração de Vigor', chance: 10 }
    ]
  },
  {
    id: 'ninja_da_areia',
    nome: 'Ninja da Areia',
    categoria: 'Shinobi',
    icone: '⏳',
    imagem: null,
    drops: [
      { nome: 'Sangue Gaara', chance: 10 }
    ]
  },
  {
    id: 'ninja_amegakure',
    nome: 'Ninja de Amegakure',
    categoria: 'Shinobi',
    icone: '🌧️',
    imagem: null,
    drops: [
      { nome: 'Rinnegan Nagato', chance: 2 }
    ]
  },
  {
    id: 'ninja_kirigakure',
    nome: 'Ninja de Kirigakure',
    categoria: 'Shinobi',
    icone: '🌫️',
    imagem: null,
    drops: [
      { nome: 'Espada da Névoa', chance: 5, nota: '7 Restantes' }
    ]
  },
  {
    id: 'entidade',
    nome: 'Entidade',
    categoria: 'Especial',
    icone: '👁️‍🗨️',
    imagem: null,
    drops: [
      { nome: 'Rinnegan Supremo {Sasuke Uchiha}', chance: 25 }
    ]
  },
  {
    id: 'tigre_branco',
    nome: 'Tigre Branco',
    categoria: 'Fera / Invocação',
    icone: '🐯',
    imagem: null,
    drops: [
      { nome: 'Técnica Sensorial Dimensional', chance: 10 }
    ]
  },
  {
    id: 'coelhos_assassinos',
    nome: 'Coelhos Assassinos',
    categoria: 'Fera / Invocação',
    icone: '🐇',
    imagem: null,
    observacao: 'Caso a quantidade duplique 3x, somente capacidades de vôo ou intangibilidades escapam de seus atks.',
    drops: [
      { nome: 'Pergaminho Múltiplos Clones das Sombras', chance: 5 }
    ]
  },
  {
    id: 'tubarao_de_chakra',
    nome: 'Tubarão de Chakra',
    categoria: 'Fera / Invocação',
    icone: '🦈',
    imagem: null,
    drops: [
      { nome: 'Absorção de Chakra', chance: 5 },
      { nome: '5 Tubarões Famintos {Kisame}', chance: 10 }
    ]
  },
  {
    id: 'rex_tiranossauro',
    nome: 'Rex — Tiranossauro Experimental',
    categoria: 'Experimental',
    icone: '🦖',
    imagem: null,
    drops: [
      { nome: 'Sangue Hashirama', chance: 10 },
      { nome: 'Sangue Hagoromo', chance: 5 }
    ]
  },
  {
    id: 'velociraptor_predador',
    nome: 'Velociraptor — Predador Experimental',
    categoria: 'Experimental',
    icone: '🦎',
    imagem: null,
    drops: [
      { nome: 'Cintilação Corporal {Shisui}', chance: 3 },
      { nome: 'Cintilação Corporal {Raikage}', chance: 5 }
    ]
  }
];

function classificarRaridadePorChance(chance) {
  if (chance <= 2) {
    return {
      rank: 'S',
      rankLabel: `Prêmio (${chance}%)`,
      badge: 'bg-yellow-500 text-stone-900 font-extrabold'
    };
  }
  if (chance <= 5) {
    return {
      rank: 'A',
      rankLabel: `Prêmio (${chance}%)`,
      badge: 'bg-purple-600 text-white'
    };
  }
  if (chance <= 10) {
    return {
      rank: 'B',
      rankLabel: `Prêmio (${chance}%)`,
      badge: 'bg-sky-600 text-white'
    };
  }
  return {
    rank: 'C',
    rankLabel: `Prêmio (${chance}%)`,
    badge: 'bg-emerald-600 text-white'
  };
}

// Rola 1 giro de d100 para um NPC específico
export function rolarLootNpc(npc) {
  const roll = Math.floor(Math.random() * 100) + 1; // 1 a 100
  let acumulado = 0;

  for (const drop of npc.drops) {
    acumulado += drop.chance;
    if (roll <= acumulado) {
      const estilo = classificarRaridadePorChance(drop.chance);
      return {
        tipo: 'npc',
        ehPremio: true,
        npcId: npc.id,
        npcNome: npc.nome,
        npcIcone: npc.icone,
        nome: drop.nome,
        detalhe: drop.nota || npc.nome,
        rank: estilo.rank,
        rankLabel: estilo.rankLabel,
        badge: estilo.badge,
        imagem: drop.imagem || npc.imagem || null,
        roll,
        uuid: Math.random().toString(36).substring(2, 9),
        revelado: false
      };
    }
  }

  return {
    tipo: 'npc',
    ehPremio: false,
    npcId: npc.id,
    npcNome: npc.nome,
    npcIcone: npc.icone,
    nome: 'Nada',
    detalhe: npc.nome,
    rank: 'Comum',
    rankLabel: 'Nada',
    badge: 'bg-stone-600 text-stone-200',
    imagem: null,
    roll,
    uuid: Math.random().toString(36).substring(2, 9),
    revelado: false
  };
}

// Recebe array de { npc, quantidade } e gera todos os giros
export function sortearLootsNpcs(selecoes) {
  const cartas = [];
  for (const sel of selecoes) {
    for (let i = 0; i < sel.quantidade; i++) {
      cartas.push(rolarLootNpc(sel.npc));
    }
  }
  return cartas;
}

