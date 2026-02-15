
import { BASE_PRICES, HOUR_FACTORS, REGION_FACTORS } from '../constants';
import { Appraisal } from '../types';

export function calculateAppraisalValue(appraisal: Partial<Appraisal>) {
  if (!appraisal.brand || !appraisal.model || !appraisal.year || !appraisal.hours || !appraisal.region) {
    return { basePrice: 0, finalValue: 0, combinedFactor: 0 };
  }

  // 1. Base Price
  const key = `${appraisal.brand}-${appraisal.model}`;
  const basePriceK = BASE_PRICES[key]?.[appraisal.year] || 0;
  const basePrice = basePriceK * 1000;

  // 2. Hour Factor
  const age = new Date().getFullYear() - appraisal.year;
  const expectedHours = age * 1000; // 1000h/year standard
  const dev = appraisal.hours - expectedHours;
  
  let hourFactor = 1.0;
  // Find the closest step in HOUR_FACTORS
  const sortedHourFactors = [...HOUR_FACTORS].sort((a, b) => b.dev - a.dev);
  const found = sortedHourFactors.find(f => dev >= f.dev);
  if (found) hourFactor = found.factor;

  // 3. Region Factor
  const regionFactor = REGION_FACTORS[appraisal.region] || 1.0;

  // 4. Component Factors
  let componentCombinedFactor = 1.0;
  if (appraisal.components) {
    Object.values(appraisal.components).forEach(c => {
      componentCombinedFactor *= c.factor;
    });
  }

  const finalFactor = hourFactor * regionFactor * componentCombinedFactor;
  const finalValue = basePrice * finalFactor;

  return {
    basePrice,
    finalValue,
    combinedFactor: finalFactor,
    suggestedRange: [finalValue * 0.95, finalValue * 1.05]
  };
}
