import React, { useState, useMemo } from 'react';
import { Holding } from '../types';
import { HoldingRow } from './HoldingRow';

interface HoldingsTableProps {
  holdings: Holding[];
  selectedHoldings: Set<string>;
  onToggleHolding: (id: string) => void;
  onToggleAll: () => void;
}

type SortField = 'stcg' | 'ltcg' | null;
type SortDirection = 'asc' | 'desc';

const DEFAULT_VIEW_LIMIT = 5;

export const HoldingsTable: React.FC<HoldingsTableProps> = ({
  holdings,
  selectedHoldings,
  onToggleHolding,
  onToggleAll,
}) => {
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [viewAll, setViewAll] = useState(false);

  const allSelected = holdings.length > 0 && selectedHoldings.size === holdings.length;
  const someSelected = selectedHoldings.size > 0 && !allSelected;

  const sortedHoldings = useMemo(() => {
    let sorted = [...holdings];

    if (sortField) {
      sorted.sort((a, b) => {
        let aVal = 0;
        let bVal = 0;

        if (sortField === 'stcg') {
          aVal = a.stcg.gain;
          bVal = b.stcg.gain;
        } else if (sortField === 'ltcg') {
          aVal = a.ltcg.gain;
          bVal = b.ltcg.gain;
        }

        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      });
    }

    return sorted;
  }, [holdings, sortField, sortDirection]);

  const displayedHoldings = viewAll
    ? sortedHoldings
    : sortedHoldings.slice(0, DEFAULT_VIEW_LIMIT);

  const shouldShowViewAll = sortedHoldings.length > DEFAULT_VIEW_LIMIT;

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      // Toggle direction if same field
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // New field, default to ascending
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const SortIndicator = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return (
        <svg className="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
          <path d="M3 3a1 1 0 000 2h11a1 1 0 100-2H3zM3 7a1 1 0 000 2h5a1 1 0 000-2H3zM3 11a1 1 0 100 2h4a1 1 0 100-2H3z" />
        </svg>
      );
    }

    return sortDirection === 'asc' ? (
      <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
        <path d="M3 3a1 1 0 000 2h11a1 1 0 100-2H3zM3 7a1 1 0 000 2h5a1 1 0 000-2H3zM3 11a1 1 0 100 2h4a1 1 0 100-2H3z" />
      </svg>
    ) : (
      <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
        <path d="M3 3a1 1 0 000 2h11a1 1 0 100-2H3zM3 7a1 1 0 000 2h5a1 1 0 000-2H3zM3 11a1 1 0 100 2h4a1 1 0 100-2H3z" />
      </svg>
    );
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="font-semibold text-[#0F172A]">Holdings</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-left text-[#334155] text-sm font-medium">
              <th className="px-4 py-3 w-12">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(input) => {
                    if (input) {
                      input.indeterminate = someSelected;
                    }
                  }}
                  onChange={onToggleAll}
                  className="w-4 h-4 accent-blue-500 cursor-pointer rounded border-gray-300"
                />
              </th>
              <th className="px-4 py-3 font-medium">Asset</th>
              <th className="px-4 py-3 font-medium">Holdings & Avg Buy Price</th>
              <th className="px-4 py-3 font-medium">Current Price</th>
              <th
                className="px-4 py-3 font-medium cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('stcg')}
              >
                <div className="flex items-center gap-2">
                  <span>Short-Term Gain</span>
                  <SortIndicator field="stcg" />
                </div>
              </th>
              <th
                className="px-4 py-3 font-medium cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('ltcg')}
              >
                <div className="flex items-center gap-2">
                  <span>Long-Term Gain</span>
                  <SortIndicator field="ltcg" />
                </div>
              </th>
              <th className="px-4 py-3 font-medium">Amount to Sell</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {displayedHoldings.map((holding) => (
              <HoldingRow
                key={holding.id}
                holding={holding}
                isSelected={selectedHoldings.has(holding.id)}
                onToggle={onToggleHolding}
              />
            ))}
          </tbody>
        </table>
      </div>

      {holdings.length === 0 && (
        <div className="px-6 py-12 text-center text-gray-500">
          No holdings available
        </div>
      )}

      {shouldShowViewAll && (
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 text-center">
          <button
            onClick={() => setViewAll(!viewAll)}
            className="text-blue-600 hover:text-blue-700 font-medium text-sm"
          >
            {viewAll ? 'View Less' : `View All (${sortedHoldings.length} total)`}
          </button>
        </div>
      )}
    </div>
  );
};
