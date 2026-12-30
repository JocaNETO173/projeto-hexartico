const fichaMock = {
  "id": "art_0154",
  "codinome": "ART_0154",
  "retrato": "./assets/fichas/retrato-teste.png",
  "identidade": {
    "nivel": 8,
    "nome": "Nome",
    "sobrenome": {
      "valor": "Sobrenome",
      "possui": true
    },
    "classe": "Classe",
    "trilha": "Trilha",
    "nex": 50
  },
  "recursos": {
    "pv": {
      "atual": 10,
      "maximo": 10,
      "machucado": false,
      "morrendo": false
    },
    "pd": {
      "atual": 8,
      "maximo": 8,
      "perturbado": false,
      "enlouquecendo": false
    },
    "contadorArtico": {
      "atual": 0,
      "maximo": 10
    }
  },
  "defesa": {
    "base": 10,
    "equip": 0,
    "outros": 0
  },
  "deslocamento": {
    "metros": 9
  },
  "resistencias": [
    { "id": 0, "tipo": "Frio", "valor": 5 }
  ],
  "atributos": {
    "AGI": 0,
    "FOR": 0,
    "INT": 0,
    "PRE": 0,
    "VIG": 0
  },
  "pericias": {
    "AGI": {
      "Acrobacia": { "treino": 0, "extra": 0 },
      "Crime": { "treino": 0, "extra": 0 },
      "Furtividade": { "treino": 0, "extra": 0 },
      "Iniciativa": { "treino": 0, "extra": 0 },
      "Pilotagem": { "treino": 0, "extra": 0 },
      "Pontaria": { "treino": 0, "extra": 0 },
      "Reflexos": { "treino": 0, "extra": 0 }
    },
    "FOR": {
      "Atletismo": { "treino": 0, "extra": 0 },
      "Luta": { "treino": 0, "extra": 0 }
    },
    "INT": {
      "Atualidades": { "treino": 0, "extra": 0 },
      "Ciências": { "treino": 0, "extra": 0 },
      "Investigação": { "treino": 0, "extra": 0 },
      "Medicina": { "treino": 0, "extra": 0 },
      "Ocultismo": { "treino": 0, "extra": 0 },
      "Profissão": { "especialidade": "", "treino": 0, "extra": 0 },
      "Sobrevivência": { "treino": 0, "extra": 0 },
      "Tática": { "treino": 0, "extra": 0 },
      "Tecnologia": { "treino": 0, "extra": 0 }
    },
    "PRE": {
      "Adestramento": { "treino": 0, "extra": 0 },
      "Artes": { "treino": 0, "extra": 0 },
      "Diplomacia": { "treino": 0, "extra": 0 },
      "Enganação": { "treino": 0, "extra": 0 },
      "Intimidação": { "treino": 0, "extra": 0 },
      "Intuição": { "treino": 0, "extra": 0 },
      "Percepção": { "treino": 0, "extra": 0 },
      "Religião": { "treino": 0, "extra": 0 },
      "Vontade": { "treino": 0, "extra": 0 }
    },
    "VIG": {
      "Fortitude": { "treino": 0, "extra": 0 }
    }
  }
}


const abaSelect = document.getElementById("abaSelecao");

const pvAtual = document.getElementById("pvAtual");
const pvMax = document.getElementById("pvMax");
const pdAtual = document.getElementById("pdAtual");
const pdMax = document.getElementById("pdMax");
const contArtico = document.getElementById("contArtico");
const deslocamento = document.getElementById("deslocAtual");



const retratoPersona = document.getElementById("retrato_personagem");
const campoNivel = document.getElementById("campoNivel")
const campoNex = document.getElementById("inputNex");
const campoCodinome = document.getElementById("campoCodinome");
const campoNome = document.getElementById("campoNome");
const campoSobrenome = document.getElementById("campoSobrenome");
const campoClasse = document.getElementById("campoClasse");
const campoTrilha = document.getElementById("campoTrilha");

const attrAgi = document.getElementById("attr-agi");
const attrFor = document.getElementById("attr-for");
const attrInt = document.getElementById("attr-int");
const attrPre = document.getElementById("attr-pre");
const attrVig = document.getElementById("attr-vig");

const ladoA = document.getElementById('idLadoA');
const ladoB = document.getElementById('idLadoB');
const iconePersonagem = document.getElementById('icone-personagem');
const iconeAtributo = document.getElementById('icone-atributos');

const telaMobile = window.matchMedia('(max-width: 768px)');

// Parte da aba de atribulos lá do coiso lá

iconePersonagem.addEventListener('click', () => {
  if (!telaMobile.matches) {
    mostrarPersonagemAtributo();
  } else {
    mostrarPersonagem();
  }
});

function mostrarPersonagemAtributo() {
  ladoA.style.display = 'flex';
  ladoB.style.display = 'flex';
  // Local reservado para esconder tela3
  // Local reservado para esconder tela4
}

function mostrarPersonagem() {
  ladoB.style.display = 'none';
  ladoA.style.display = 'flex';
  // Local reservado para esconder tela3
  // Local reservado para esconder tela4
}

iconeAtributo.addEventListener('click', () => {
  if (!telaMobile.matches) {
    return;
  }
  mostrarAtributo();
});

function mostrarAtributo() {

  ladoA.style.display = 'none';
  ladoB.style.display = 'flex';
  // Local reservado para esconder tela3
  // Local reservado para esconder tela4

}

// ////////////////////////////////////////////////////////////

function regrasNEX() {
  campoNex.addEventListener('input', () => {
    const max = Number(campoNex.max);
    const min = Number(campoNex.min);

    if (campoNex.value !== '' && Number(campoNex.value) > max) {
      campoNex.value = max;
    } else if (campoNex.value !== '' && Number(campoNex.value) < min) {
      campoNex.value = min;
    }
  })
}

function regrasNivel() {
  campoNivel.addEventListener('input', () => {
    const max = Number(campoNivel.max);
    const min = Number(campoNivel.min);

    if (campoNivel.value !== '' && Number(campoNivel.value) > max) {
      campoNivel.value = max;
    } else if (campoNivel.value !== '' && Number(campoNivel.value) < min) {
      campoNivel.value = min;
    }
  })
}



function renderizarContadorArtico() {
  const max = fichaMock.recursos.contadorArtico.maximo;
  contArtico.innerHTML = '';

  for (let i = 0; i < max; i++) {
    contArtico.innerHTML += `
      <div class="wrapper-floco" data-value="${i + 1}">
        <div class="icone-floco"></div>
      </div>
    `;
  }
}

function atualizarContadorArtico(limite, classe) {
  const icones = document.querySelectorAll('.wrapper-floco');

  icones.forEach(icone => {
    const valor = parseInt(icone.getAttribute('data-value'));
    if (valor <= limite) {
      icone.classList.add(classe);
    } else {
      icone.classList.remove(classe);
    }
  });
}

function configurarContadorArtico() {
  const icones = document.querySelectorAll('.wrapper-floco');
  let contadorAtual = Number(fichaMock.recursos.contadorArtico.atual);

  icones.forEach(icone => {
    icone.addEventListener('mouseenter', () => {
      if (telaMobile.matches) return;

      const valorHover = parseInt(icone.getAttribute('data-value'));
      atualizarContadorArtico(0, 'ativo');
      atualizarContadorArtico(valorHover, 'hover');
    });

    icone.addEventListener('click', () => {
      const valorSelecionado = Number(icone.getAttribute('data-value'));

      if (valorSelecionado === contadorAtual) {
        contadorAtual = 0;
      } else {
        contadorAtual = valorSelecionado;
      }

      atualizarContadorArtico(0, 'hover');
      contArtico.setAttribute('data-contador', contadorAtual);
      atualizarContadorArtico(contadorAtual, 'ativo');
    });
  });

  contArtico.addEventListener('mouseleave', () => {
    if (telaMobile.matches) return;

    atualizarContadorArtico(0, 'hover');
    atualizarContadorArtico(contadorAtual, 'ativo');
  });

  contArtico.setAttribute('data-contador', contadorAtual);
  atualizarContadorArtico(contadorAtual, 'ativo');
}


const caixaInfo = document.querySelector(".caixaInfo");

document.querySelectorAll(".infoBotao").forEach(botao => {
  botao.addEventListener("click", () => {
    const retangulo = botao.getBoundingClientRect();
    const mesmoBotao = caixaInfo.dataset.botao === botao.id;

    if (caixaInfo.classList.contains("visivel") && mesmoBotao) {
      caixaInfo.classList.remove("visivel");
      return;
    }

    if (botao.dataset.infoHtml) {
      caixaInfo.innerHTML = botao.dataset.infoHtml;
    } else {
      caixaInfo.textContent = botao.dataset.info;
    }
    caixaInfo.classList.add("visivel");
    caixaInfo.dataset.botao = botao.id;

    const margem = 8;
    const larguraCaixa = caixaInfo.offsetWidth;
    const alturaCaixa = caixaInfo.offsetHeight;
    let left;

    if (!telaMobile.matches) {
      left = retangulo.right + 10;
    } else {
      left = retangulo.left - larguraCaixa - 10;
    }

    left = Math.max(margem, Math.min(left, window.innerWidth - larguraCaixa - margem));
    const top = Math.max(margem, Math.min(retangulo.top, window.innerHeight - alturaCaixa - margem));

    caixaInfo.style.left = `${left}px`;
    caixaInfo.style.top = `${top}px`;
  });
});

document.addEventListener("click", e => {
  if (!e.target.closest(".infoBotao") &&
    !e.target.closest(".caixaInfo")) {
    caixaInfo.classList.remove("visivel");
  }
});

const totalDefesa = document.getElementById("totalDefesa");
const defBase = document.getElementById("defBase");
const defEquip = document.getElementById("defEquip");
const defOutros = document.getElementById("defOutros");

function calcularDefesa() {

  const vlrDefBase = fichaMock.defesa.base;
  const vlrDefEquip = fichaMock.defesa.equip;
  const vlrDefOutros = fichaMock.defesa.outros;

  let vlrTotalDefesa = (vlrDefBase + vlrDefEquip + vlrDefOutros);

  totalDefesa.innerText = vlrTotalDefesa;
  defBase.innerText = fichaMock.defesa.base;
  defEquip.value = fichaMock.defesa.equip;
  defOutros.value = fichaMock.defesa.outros;

};

const inputsDef = document.querySelector('.inputsDef');
inputsDef.addEventListener('input', () => {
  calcularDefesa();
});

const listaResist = document.getElementById("listaResist");
const resists = fichaMock.resistencias;
let proximoIdResist = resists.reduce((maiorId, resist) => {
  return Math.max(maiorId, Number(resist.id) || 0);
}, -1) + 1;

function renderizarResist() {
  listaResist.textContent = "";

  resists.forEach(resist => {
    const linhaResist = document.createElement("div");
    linhaResist.dataset.resistId = resist.id;

    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.dataset.action = "deletar-resist";
    botaoExcluir.textContent = "X";

    const campoTipo = document.createElement("input");
    campoTipo.type = "text";
    campoTipo.name = "tipoResist";
    campoTipo.className = "inputsHexarticos";
    campoTipo.dataset.campoResist = "tipo";
    campoTipo.value = resist.tipo;

    const campoValor = document.createElement("input");
    campoValor.type = "number";
    campoValor.name = "valorResist";
    campoValor.className = "inputsHexarticos";
    campoValor.dataset.campoResist = "valor";
    campoValor.value = resist.valor;

    linhaResist.append(botaoExcluir, campoTipo, campoValor);
    listaResist.append(linhaResist);
  });
}

function addResist() {
  resists.push({
    id: proximoIdResist++,
    tipo: "Resistência",
    valor: 0
  });

  renderizarResist();
}

document.getElementById("btnAddResist").addEventListener("click", addResist);

listaResist.addEventListener("click", event => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const botaoExcluir = event.target.closest('[data-action="deletar-resist"]');
  if (!botaoExcluir) {
    return;
  }

  const linhaResist = botaoExcluir.closest("[data-resist-id]");
  if (!linhaResist) {
    return;
  }

  const idResist = Number(linhaResist.dataset.resistId);
  const indiceResist = resists.findIndex(resist => Number(resist.id) === idResist);

  if (indiceResist !== -1) {
    resists.splice(indiceResist, 1);
    renderizarResist();
  }
});

listaResist.addEventListener("input", event => {
  if (!(event.target instanceof HTMLInputElement)) {
    return;
  }

  const campo = event.target.dataset.campoResist;
  const linhaResist = event.target.closest("[data-resist-id]");
  if (!linhaResist) {
    return;
  }

  const resist = resists.find(item => Number(item.id) === Number(linhaResist.dataset.resistId));

  if (!resist) {
    return;
  }

  if (campo === "tipo") {
    resist.tipo = event.target.value;
  } else if (campo === "valor" && event.target.value !== "") {
    resist.valor = Number(event.target.value);
  }
});

function renderizarFicha() {

  retratoPersona.src = fichaMock.retrato;
  campoNivel.value = fichaMock.identidade.nivel;
  campoNex.value = fichaMock.identidade.nex;

  pvMax.value = fichaMock.recursos.pv.maximo;
  pvAtual.value = fichaMock.recursos.pv.atual;
  pdMax.value = fichaMock.recursos.pd.maximo;
  pdAtual.value = fichaMock.recursos.pd.atual;

  deslocamento.value = fichaMock.deslocamento.metros;



  campoCodinome.innerText = fichaMock.codinome.toUpperCase().trim();
  campoNome.innerText = fichaMock.identidade.nome;
  campoSobrenome.innerText = fichaMock.identidade.sobrenome.valor;
  campoSobrenome.hidden = !fichaMock.identidade.sobrenome.possui;
  campoClasse.innerText = fichaMock.identidade.classe;
  campoTrilha.innerText = fichaMock.identidade.trilha;

  attrAgi.value = fichaMock.atributos.AGI;
  attrFor.value = fichaMock.atributos.FOR;
  attrInt.value = fichaMock.atributos.INT;
  attrPre.value = fichaMock.atributos.PRE;
  attrVig.value = fichaMock.atributos.VIG;


  regrasNEX();
  regrasNivel();
  renderizarContadorArtico();
  configurarContadorArtico();
  calcularDefesa()
  renderizarResist()
}

renderizarFicha();