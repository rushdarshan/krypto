import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { CapitalGainsData, Holding, NetGains, HarvestingState } from '../types';
import { fetchCapitalGains, fetchHoldings } from '../services/mockApi';
import { calculateNetGains, calculateDetailedGains, DetailedGains } from '../utils/calculations';

interface HarvestContextValue extends HarvestingState {
  toggleHolding: (id: string) => void;
  toggleAllHoldings: () => void;
  preHarvestGains: NetGains;
  postHarvestGains: NetGains;
  preHarvestDetailed: DetailedGains | null;
  postHarvestDetailed: DetailedGains | null;
  selectedHoldingsData: Holding[];
}

const HarvestContext = createContext<HarvestContextValue | undefined>(undefined);

export const HarvestProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<HarvestingState>({
    capitalGains: null,
    holdings: [],
    selectedHoldings: new Set<string>(),
    loading: true,
    error: null,
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));

        const [capitalGainsData, holdingsData] = await Promise.all([
          fetchCapitalGains(),
          fetchHoldings(),
        ]);

        setState(prev => ({
          ...prev,
          capitalGains: capitalGainsData,
          holdings: holdingsData,
          loading: false,
        }));
      } catch (error) {
        setState(prev => ({
          ...prev,
          loading: false,
          error: 'Failed to load data. Please try again.',
        }));
      }
    };

    loadData();
  }, []);

  const toggleHolding = (id: string) => {
    setState(prev => {
      const newSelected = new Set(prev.selectedHoldings);
      if (newSelected.has(id)) {
        newSelected.delete(id);
      } else {
        newSelected.add(id);
      }
      return { ...prev, selectedHoldings: newSelected };
    });
  };

  const toggleAllHoldings = () => {
    setState(prev => {
      const allSelected = prev.selectedHoldings.size === prev.holdings.length;
      const newSelected = allSelected
        ? new Set<string>()
        : new Set(prev.holdings.map(h => h.id));
      return { ...prev, selectedHoldings: newSelected };
    });
  };

  const selectedHoldingsData = useMemo(
    () => state.holdings.filter(h => state.selectedHoldings.has(h.id)),
    [state.holdings, state.selectedHoldings]
  );

  const preHarvestDetailed = useMemo(
    () => state.capitalGains
      ? calculateDetailedGains(state.capitalGains, [])
      : null,
    [state.capitalGains]
  );

  const postHarvestDetailed = useMemo(
    () => state.capitalGains
      ? calculateDetailedGains(state.capitalGains, selectedHoldingsData)
      : null,
    [state.capitalGains, selectedHoldingsData]
  );

  const preHarvestGains = useMemo(
    () => state.capitalGains
      ? calculateNetGains(state.capitalGains, [])
      : { stcg: 0, ltcg: 0, total: 0 },
    [state.capitalGains]
  );

  const postHarvestGains = useMemo(
    () => state.capitalGains
      ? calculateNetGains(state.capitalGains, selectedHoldingsData)
      : { stcg: 0, ltcg: 0, total: 0 },
    [state.capitalGains, selectedHoldingsData]
  );

  return (
    <HarvestContext.Provider
      value={{
        ...state,
        toggleHolding,
        toggleAllHoldings,
        preHarvestGains,
        postHarvestGains,
        preHarvestDetailed,
        postHarvestDetailed,
        selectedHoldingsData,
      }}
    >
      {children}
    </HarvestContext.Provider>
  );
};

export const useHarvest = () => {
  const context = useContext(HarvestContext);
  if (!context) {
    throw new Error('useHarvest must be used within HarvestProvider');
  }
  return context;
};
