export interface SolarParameters {
  performanceRatio: number;
  pricePerKwpEur: number;
  surplusPriceEurPerKwh: number;
}

export interface Panel {
  model: string;
  powerW: number;
  areaM2: number;
}
