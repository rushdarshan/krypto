import React from 'react';
import { Holding } from '../types';
import { formatCurrency, getFullValue } from '../utils/calculations';

interface HoldingRowProps {
  holding: Holding;
  isSelected: boolean;
  onToggle: (id: string) => void;
}

export const HoldingRow: React.FC<HoldingRowProps> = ({ holding, isSelected, onToggle }) => {
  const amountToSell = isSelected ? holding.totalHolding : null;

  return (
    <tr
      className={`border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer ${
        isSelected ? 'bg-blue-50' : ''
      }`}
      onClick={() => onToggle(holding.id)}
    >
      <td className="px-4 py-4">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggle(holding.id)}
          className="w-4 h-4 accent-blue-500 cursor-pointer rounded border-gray-300"
          onClick={(e) => e.stopPropagation()}
        />
      </td>
      <td className="px-4 py-4">
        <div className="flex items-center gap-3">
          <img
            src={holding.logo}
            alt={holding.coin}
            className="w-8 h-8 rounded-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                'https://via.placeholder.com/32?text=' + holding.coin;
            }}
          />
          <div>
            <div className="text-[#0F172A] font-medium text-sm">{holding.coin}</div>
            <div className="text-[#64748B] text-xs">{holding.coinName}</div>
          </div>
        </div>
      </td>
      <td className="px-4 py-4">
        <div className="text-[#334155] text-sm font-medium">
          {holding.totalHolding.toFixed(8)}
        </div>
        <div
          className="text-xs text-gray-400 mt-0.5 cursor-help"
          title={`₹${holding.averageBuyPrice.toFixed(2)}`}
        >
          ₹{holding.averageBuyPrice.toFixed(2)}
        </div>
      </td>
      <td className="px-4 py-4">
        <div className="text-[#334155] text-sm font-medium">
          ₹{holding.currentPrice.toFixed(2)}
        </div>
      </td>
      <td className="px-4 py-4">
        <div
          className={`text-sm font-medium cursor-help ${
            holding.stcg.gain >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'
          }`}
          title={getFullValue(holding.stcg.gain)}
        >
          {formatCurrency(holding.stcg.gain)}
        </div>
        <div
          className="text-xs text-gray-400 mt-0.5 cursor-help"
          title={`Balance: ${holding.stcg.balance.toFixed(8)}`}
        >
          {holding.stcg.balance.toFixed(8)}
        </div>
      </td>
      <td className="px-4 py-4">
        <div
          className={`text-sm font-medium cursor-help ${
            holding.ltcg.gain >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'
          }`}
          title={getFullValue(holding.ltcg.gain)}
        >
          {formatCurrency(holding.ltcg.gain)}
        </div>
        <div
          className="text-xs text-gray-400 mt-0.5 cursor-help"
          title={`Balance: ${holding.ltcg.balance.toFixed(8)}`}
        >
          {holding.ltcg.balance.toFixed(8)}
        </div>
      </td>
      <td className="px-4 py-4">
        {amountToSell !== null ? (
          <span className="text-[#0F172A] font-medium text-sm">
            {amountToSell.toFixed(8)}
          </span>
        ) : (
          <span className="text-[#94A3B8] text-sm">--</span>
        )}
      </td>
    </tr>
  );
};
