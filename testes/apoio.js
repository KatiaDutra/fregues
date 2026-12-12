// apoio.js
// Ferramentas usadas por vários testes.

import { readFileSync } from "node:fs";

// Carrega a configuração real da loja de demonstração, a mesma que o site usa
export function carregarLoja() {
  const caminho = new URL("../config/ze-burger.json", import.meta.url);
  return JSON.parse(readFileSync(caminho, "utf8"));
}

// O formato de moeda usa um espaço especial entre "R$" e o número.
// Trocamos por um espaço comum para escrever os testes com facilidade.
export function semEspacoEspecial(texto) {
  return texto.replace(/ /g, " ");
}

// Imita o Timestamp do Firestore, que tem a função toDate()
export function dataDoFirestore(data) {
  return { toDate: () => data };
}
