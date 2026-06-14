let chartEnergia, chartRadiacion, chartTemperatura;

function initCharts() {
  const meses = DATA_FRONTEND.simulacion_mensual.meses;
  const chartDefaults = {
    responsive: true,
    maintainAspectRatio: false
  };

  Chart.defaults.color = '#8b92a8';
  Chart.defaults.borderColor = 'rgba(46, 51, 71, 0.5)';

  chartEnergia = new Chart(document.getElementById('chart-energia'), {
    type: 'bar',
    data: {
      labels: meses,
      datasets: [{
        label: 'Energía generada (kWh)',
        data: [],
        backgroundColor: '#f59e0b',
        borderRadius: 4,
        maxBarThickness: 40
      }]
    },
    options: {
      ...chartDefaults,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ctx.parsed.y.toLocaleString('es-PA') + ' kWh'
          }
        }
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(46, 51, 71, 0.4)' },
          ticks: {
            callback: v => v.toLocaleString('es-PA')
          }
        }
      }
    }
  });

  chartRadiacion = new Chart(document.getElementById('chart-radiacion'), {
    type: 'line',
    data: {
      labels: meses,
      datasets: [{
        label: 'Radiación GHI (W/m²)',
        data: DATA_FRONTEND.simulacion_mensual.radiacion_ghi_prom,
        borderColor: '#fbbf24',
        backgroundColor: 'rgba(251, 191, 36, 0.15)',
        fill: true,
        tension: 0.3,
        pointRadius: 4,
        pointBackgroundColor: '#fbbf24'
      }]
    },
    options: {
      ...chartDefaults,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ctx.parsed.y + ' W/m²'
          }
        }
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          grid: { color: 'rgba(46, 51, 71, 0.4)' },
          ticks: {
            callback: v => v + ' W/m²'
          }
        }
      }
    }
  });

  chartTemperatura = new Chart(document.getElementById('chart-temperatura'), {
    type: 'line',
    data: {
      labels: meses,
      datasets: [
        {
          label: 'Temperatura (°C)',
          data: DATA_FRONTEND.simulacion_mensual.temperatura_prom,
          borderColor: '#f87171',
          backgroundColor: 'transparent',
          tension: 0.3,
          pointRadius: 4,
          pointBackgroundColor: '#f87171'
        },
        {
          label: 'Umbral térmico (25°C)',
          data: Array(12).fill(25),
          borderColor: 'rgba(248, 113, 113, 0.4)',
          borderDash: [6, 4],
          pointRadius: 0,
          fill: false
        }
      ]
    },
    options: {
      ...chartDefaults,
      plugins: {
        legend: {
          display: true,
          labels: { usePointStyle: true, padding: 16 }
        },
        tooltip: {
          callbacks: {
            label: ctx => ctx.parsed.y + ' °C'
          }
        }
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          min: 20,
          grid: { color: 'rgba(46, 51, 71, 0.4)' },
          ticks: {
            callback: v => v + ' °C'
          }
        }
      }
    }
  });
}

function actualizarGraficas(resultados) {
  const energies = resultados.map(r => r.eMes);
  chartEnergia.data.datasets[0].data = energies;
  chartEnergia.update();
  chartRadiacion.update();
  chartTemperatura.update();
}
