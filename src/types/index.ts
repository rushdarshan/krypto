export interface GainData {
  profits: number;
  losses: number;
}

export interface CapitalGainsData {
  capitalGains: {
    stcg: GainData;
    ltcg: GainData;
  };
}

export interface HoldingGain {
  gain: number;
  balance: number;
}

export interface Holding {
  id: string;
  coin: string;
  coinName: string;
  logo: string;
  currentPrice: number;
  totalHolding: number;
  averageBuyPrice: number;
  stcg: HoldingGain;
  ltcg: HoldingGain;
}

export interface NetGains {
  stcg: number;
  ltcg: number;
  total: number;
}

export interface HarvestingState {
  capitalGains: CapitalGainsData | null;
  holdings: Holding[];
  selectedHoldings: Set<string>;
  loading: boolean;
  error: string | null;
}
