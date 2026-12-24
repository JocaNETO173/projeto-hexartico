const fichaMock = {
  "id": "art_0154",
  "codinome": "ART_0154",
  "retrato": "../assets/fichas/retrato-teste.png",
  "identidade": {
    "nivel": 8,
    "nome": "",
    "sobrenome": "",
    "classe": "",
    "trilha": "",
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
    "AGI": 1,
    "FOR": 1,
    "INT": 1,
    "PRE": 1,
    "VIG": 1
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

const pvAtual = document.getElementById("pvAtual");
const pvMax = document.getElementById("pvMax");
const pdAtual = document.getElementById("pdAtual");
const pdMax = document.getElementById("pdMax");
const campoNex = document.getElementById("NEX");
const campoCodinome = document.getElementById("campoCodinome");

function regrasNEX() {
  campoNex.addEventListener('input', () => {
    const max = Number(campoNex.max);
    const min = Number(campoNex.min);

    if (campoNex.value !== '' && Number(campoNex.value) > max) {
      campoNex.value = max;
    } else if (campoNex.value !== '' && Number(campoNex.value < min)) {
      campoNex.value = min;
    }
  })
}

function renderizarFicha() {
  pvMax.value = fichaMock.recursos.pv.maximo;
  pvAtual.value = fichaMock.recursos.pv.atual;
  pdMax.value = fichaMock.recursos.pd.maximo;
  pdAtual.value = fichaMock.recursos.pd.atual;

  regrasNEX()



}

renderizarFicha();