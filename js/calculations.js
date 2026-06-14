const PR = 0.78;
const DIAS_MES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function calcularSimulacion(capacidadKwp) {
  return DATA_FRONTEND.simulacion_mensual.meses.map((mes, i) => {
    const ghi = DATA_FRONTEND.simulacion_mensual.radiacion_ghi_prom[i];
    const temp = DATA_FRONTEND.simulacion_mensual.temperatura_prom[i];
    const eta_temp = temp > 25 ? 1 - ((temp - 25) * 0.004) : 1.0;
    const eMes = capacidadKwp * ((ghi * 24 * DIAS_MES[i]) / 1000) * PR * eta_temp;
    const ahorroUsd = eMes * (DATA_FRONTEND.contexto_electrico.costo_marginal_termico_prom / 1000);
    const co2Kg = eMes * DATA_FRONTEND.contexto_electrico.factor_emision_co2_kg_kwh;
    return { mes, eMes: Math.round(eMes), ahorroUsd, co2Kg };
  });
}
