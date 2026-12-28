import { PEAK_SUN_HOURS } from '../data/solarData.js';

// Returns every province, including those with incomplete data
export function getProvinces(): readonly string[] {
  return Object.keys(PEAK_SUN_HOURS);
}
