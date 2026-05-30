import React from 'react';
import { DetailedGains, formatCurrency, getFullValue } from '../utils/calculations';

interface GainCardProps {
  title: string;
  gains: DetailedGains | null;
  isPostHarvest?: boolean;
  savings?: number;
}

export const GainCard: React.FC<GainCardProps> = ({
  title,
  gains,
  isPostHarvest = false,
  savings = 0,
}) => {
  if (!gains) return null;

  const baseStyles = isPostHarvest
    ? 'bg-[#0052FE] text-white'
    : 'bg-white text-[#0F172A]';

  const textStyles = isPostHarvest
    ? 'text-white'
    : 'text-[#0F172A]';

  const subtextStyles = isPostHarvest
    ? 'text-white/90'
    : 'text-[#334155]';

  const CurrencyValue: React.FC<{ amount: number }> = ({ amount }) => {
    const formatted = formatCurrency(amount);
    const full = getFullValue(amount);
    const needsTooltip = formatted !== full;

    return (
      <span
        className={`${textStyles} text-sm ${needsTooltip ? 'cursor-help' : ''}`}
        title={needsTooltip ? full : undefined}
      >
        {formatted}
      </span>
    );
  };

  return (
    <div
      className={`${baseStyles} rounded-lg p-6 border ${
        isPostHarvest ? 'border-[#0052FE]' : 'border-gray-200'
      } shadow-sm`}
    >
      <h3 className={`font-semibold ${textStyles} mb-4`}>{title}</h3>

      <div className="space-y-3">
        <div className="flex justify-between items-center text-sm">
          <span className={`${subtextStyles} flex-1`}></span>
          <span className={`${subtextStyles} w-24 text-right`}>Short-term</span>
          <span className={`${subtextStyles} w-24 text-right`}>Long-term</span>
        </div>

        <div className="flex justify-between items-center">
          <span className={`${subtextStyles} text-sm flex-1`}>Profits</span>
          <CurrencyValue amount={gains.stcgProfits} />
          <div className="w-24 text-right">
            <CurrencyValue amount={gains.ltcgProfits} />
          </div>
        </div>

        <div className="flex justify-between items-center">
          <span className={`${subtextStyles} text-sm flex-1`}>Losses</span>
          <CurrencyValue amount={gains.stcgLosses} />
          <div className="w-24 text-right">
            <CurrencyValue amount={gains.ltcgLosses} />
          </div>
        </div>

        <div className="flex justify-between items-center">
          <span className={`${subtextStyles} text-sm flex-1`}>Net Gains</span>
          <span className={`${textStyles} text-sm font-medium w-24 text-right`}>
            <CurrencyValue amount={gains.netSTCG} />
          </span>
          <div className="w-24 text-right">
            <span className={`${textStyles} text-sm font-medium`}>
              <CurrencyValue amount={gains.netLTCG} />
            </span>
          </div>
        </div>

        <div
          className={`h-px ${isPostHarvest ? 'bg-white/20' : 'bg-gray-200'} my-3`}
        ></div>

        <div className="flex justify-between items-center">
          <span className={`${textStyles} font-semibold`}>Realised Capital Gains</span>
          <span className={`${textStyles} font-bold text-lg`}>
            <CurrencyValue amount={gains.total} />
          </span>
        </div>

        {isPostHarvest && savings > 0 && (
          <div className="mt-4 bg-white/10 rounded-lg p-3 flex items-center gap-2">
            <svg
              className="w-5 h-5 text-white flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-white text-sm">
              You're going to save{' '}
              <span className="font-semibold">
                <CurrencyValue amount={savings} />
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
