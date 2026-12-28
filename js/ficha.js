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
    { "tipo": "Frio", "valor": 5 }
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
  if(!telaMobile.matches){
    mostrarPersonagemAtributo();
  } else {
    mostrarPersonagem();
  }
});

function mostrarPersonagemAtributo(){
  ladoA.style.display = 'flex';
  ladoB.style.display = 'flex';
  // Local reservado para esconder tela3
  // Local reservado para esconder tela4
}

function mostrarPersonagem(){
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

function renderizarFicha() {

  retratoPersona.src = fichaMock.retrato;
  campoNivel.value = fichaMock.identidade.nivel;
  campoNex.value = fichaMock.identidade.nex;

  pvMax.value = fichaMock.recursos.pv.maximo;
  pvAtual.value = fichaMock.recursos.pv.atual;
  pdMax.value = fichaMock.recursos.pd.maximo;
  pdAtual.value = fichaMock.recursos.pd.atual;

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


}

renderizarFicha();