function formatNum(n, dec = 1) {
  return n.toLocaleString('es-PA', { maximumFractionDigits: dec });
}

function actualizarKPIs(resultados) {
  const totalEnergiaKwh = resultados.reduce((s, r) => s + r.eMes, 0);
  const totalAhorro = resultados.reduce((s, r) => s + r.ahorroUsd, 0);
  const totalCo2Kg = resultados.reduce((s, r) => s + r.co2Kg, 0);
  const arboles = totalCo2Kg / 21.77;

  const totalMwh = totalEnergiaKwh / 1000;
  document.getElementById('kpi-energia').textContent = formatNum(totalMwh);
  document.getElementById('kpi-ahorro').textContent = '$' + formatNum(totalAhorro, 2);

  if (totalCo2Kg >= 1000) {
    document.getElementById('kpi-co2').textContent = formatNum(totalCo2Kg / 1000, 2);
    document.querySelector('#kpi-co2 + .kpi__unit').textContent = 'ton CO₂/año';
  } else {
    document.getElementById('kpi-co2').textContent = formatNum(totalCo2Kg, 2);
    document.querySelector('#kpi-co2 + .kpi__unit').textContent = 'kg CO₂/año';
  }

  document.getElementById('kpi-arboles').textContent = formatNum(arboles, 0);
}

function ejecutarSimulacion() {
  const kwp = parseFloat(document.getElementById('kwp-input').value);
  if (isNaN(kwp) || kwp < 0.5) return;
  const resultados = calcularSimulacion(kwp);
  actualizarKPIs(resultados);
  actualizarGraficas(resultados);
}

function init() {
  initCharts();

  const inputKwp = document.getElementById('kwp-input');
  const btnCalcular = document.getElementById('btn-calcular');
  const presetBtns = document.querySelectorAll('.presets button');

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const val = btn.dataset.kwp;
      if (val !== 'custom') {
        inputKwp.value = val;
      }
      ejecutarSimulacion();
    });
  });

  inputKwp.addEventListener('input', () => {
    presetBtns.forEach(b => b.classList.remove('active'));
    const val = parseFloat(inputKwp.value);
    presetBtns.forEach(b => {
      if (b.dataset.kwp === String(val)) b.classList.add('active');
    });
  });

  btnCalcular.addEventListener('click', ejecutarSimulacion);

  inputKwp.addEventListener('keydown', e => {
    if (e.key === 'Enter') ejecutarSimulacion();
  });

  ejecutarSimulacion();
}

document.addEventListener('DOMContentLoaded', init);
