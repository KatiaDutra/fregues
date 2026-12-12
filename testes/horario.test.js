// Testes do horário de funcionamento.
// A loja de demonstração abre de terça a domingo, das 18:00 às 23:30.

import { test } from "node:test";
import assert from "node:assert/strict";
import { carregarLoja } from "./apoio.js";
import { statusDaLoja, descreverDias } from "../js/horario.js";

const { horario } = carregarLoja();

// Datas fixas, para o teste dar o mesmo resultado em qualquer dia.
// Em 2026, o dia 15 de dezembro é uma terça e o dia 14 é uma segunda.
const TERCA = (hora, minuto) => new Date(2026, 11, 15, hora, minuto);
const SEGUNDA = (hora, minuto) => new Date(2026, 11, 14, hora, minuto);
const DOMINGO = (hora, minuto) => new Date(2026, 11, 13, hora, minuto);

test("aberta dentro do horário", () => {
  assert.deepEqual(statusDaLoja(horario, TERCA(20, 0)), { aberta: true, resumo: "Aberto até 23:30" });
});

test("fechada antes de abrir, no mesmo dia", () => {
  assert.equal(statusDaLoja(horario, TERCA(15, 0)).resumo, "Fechado, abre hoje às 18:00");
});

test("fecha exatamente no horário de fechamento", () => {
  assert.equal(statusDaLoja(horario, TERCA(23, 30)).aberta, false);
});

test("no dia de folga, avisa o próximo dia de funcionamento", () => {
  assert.equal(statusDaLoja(horario, SEGUNDA(20, 0)).resumo, "Fechado, abre amanhã às 18:00");
});

test("depois de fechar no domingo, pula a segunda de folga", () => {
  assert.equal(statusDaLoja(horario, DOMINGO(23, 45)).resumo, "Fechado, abre terça às 18:00");
});

test("descreve os dias de funcionamento por extenso", () => {
  assert.equal(descreverDias([2, 3, 4, 5, 6, 0]), "de terça a domingo");
  assert.equal(descreverDias([1, 3, 5]), "segunda, quarta e sexta");
  assert.equal(descreverDias([6, 0]), "sábado e domingo");
});
