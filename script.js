function timeToMinutes(t) {
  // t no formato "HH:MM"
  if (!t || !t.includes(":")) return null;
  const [hh, mm] = t.split(":").map(Number);
  if (Number.isNaN(hh) || Number.isNaN(mm)) return null;
  return hh * 60 + mm;
}

function normalizeHM(hours, minutes) {
  const h = Number(hours) || 0;
  const m = Number(minutes) || 0;
  const total = h * 60 + m;
  return {
    totalMinutes: total,
    hours: Math.floor(total / 60),
    minutes: total % 60,
  };
}

function recalcRow(row) {
  const start = row.querySelector("[data-start]");
  const end = row.querySelector("[data-end]");
  const qh = row.querySelector("[data-qh]");
  const qm = row.querySelector("[data-qm]");

  const startMin = timeToMinutes(start.value);
  const endMin = timeToMinutes(end.value);

  // Se tem hora inicial e final, calcula duração e preenche (h/min)
  if (startMin !== null && endMin !== null) {
    let diff = endMin - startMin;

    // se o usuário colocar horário "virando o dia", a gente zera (pra evitar número negativo)
    // se quiser permitir virada de dia, troque por: if (diff < 0) diff += 24*60;
    if (diff < 0) diff = 0;

    const h = Math.floor(diff / 60);
    const m = diff % 60;

    qh.value = String(h);
    qm.value = String(m);
  }

  // Se não tem start/end, ele não altera qh/qm (permite preenchimento manual)
}

function recalcTotal() {
  const rows = document.querySelectorAll("[data-row]");
  let totalMin = 0;

  rows.forEach((row) => {
    const qh = row.querySelector("[data-qh]");
    const qm = row.querySelector("[data-qm]");

    const hm = normalizeHM(qh.value, qm.value);
    totalMin += hm.totalMinutes;
  });

  const totalH = document.getElementById("total-h");
  const totalM = document.getElementById("total-m");

  totalH.value = String(Math.floor(totalMin / 60));
  totalM.value = String(totalMin % 60);
}

function recalcAll() {
  document.querySelectorAll("[data-row]").forEach(recalcRow);
  recalcTotal();
}

function setup() {
  const table = document.getElementById("tabela-horas");
  if (!table) return;

  // Escuta mudanças em qualquer input dentro da tabela
  table.addEventListener("input", (e) => {
    const row = e.target.closest("[data-row]");
    if (row) recalcRow(row);
    recalcTotal();
  });

  // calcula uma vez ao abrir
  recalcAll();
}

document.addEventListener("DOMContentLoaded", setup);
