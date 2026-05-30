import { CapitalGainsData, Holding, NetGains } from '../types';

export interface DetailedGains {
  stcgProfits: number;
  stcgLosses: number;
  ltcgProfits: number;
  ltcgLosses: number;
  netSTCG: number;
  netLTCG: number;
  total: number;
}

export const calculateDetailedGains = (
  capitalGains: CapitalGainsData,
  selectedHoldings: Holding[]
): DetailedGains => {
  let stcgProfits = capitalGains.capitalGains.stcg.profits;
  let stcgLosses = capitalGains.capitalGains.stcg.losses;
  let ltcgProfits = capitalGains.capitalGains.ltcg.profits;
  let ltcgLosses = capitalGains.capitalGains.ltcg.losses;

  // Add selected holdings to profits/losses
  selectedHoldings.forEach((holding) => {
    // Process STCG
    if (holding.stcg.gain > 0) {
      stcgProfits += holding.stcg.gain;
    } else if (holding.stcg.gain < 0) {
      stcgLosses += Math.abs(holding.stcg.gain);
    }

    // Process LTCG
    if (holding.ltcg.gain > 0) {
      ltcgProfits += holding.ltcg.gain;
    } else if (holding.ltcg.gain < 0) {
      ltcgLosses += Math.abs(holding.ltcg.gain);
    }
  });

  const netSTCG = stcgProfits - stcgLosses;
  const netLTCG = ltcgProfits - ltcgLosses;
  const total = netSTCG + netLTCG;

  return {
    stcgProfits,
    stcgLosses,
    ltcgProfits,
    ltcgLosses,
    netSTCG,
    netLTCG,
    total,
  };
};

export const calculateNetGains = (
  capitalGains: CapitalGainsData,
  selectedHoldings: Holding[]
): NetGains => {
  const detailed = calculateDetailedGains(capitalGains, selectedHoldings);
  return {
    stcg: detailed.netSTCG,
    ltcg: detailed.netLTCG,
    total: detailed.total,
  };
};

export const formatCurrency = (amount: number): string => {
  const absAmount = Math.abs(amount);
  
  // Abbreviate if >= 100,000
  let value: string;
  let title: string;
  
  if (absAmount >= 10000000) {
    value = (absAmount / 1000000).toFixed(2) + 'M';
    title = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(absAmount);
  } else if (absAmount >= 100000) {
    value = (absAmount / 1000).toFixed(2) + 'K';
    title = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(absAmount);
  } else {
    const formatted = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(absAmount);
    value = formatted;
    title = formatted;
  }

  const result = amount < 0 ? `-${value}` : value;
  return result;
};

export const getFullValue = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Math.abs(amount));
};

export const calculateSavings = (preGains: number, postGains: number): number => {
  const savings = preGains - postGains;
  return savings > 0 ? savings : 0;
};
