import { HarvestProvider, useHarvest } from '../context/HarvestContext';
import { GainCard } from '../components/GainCard';
import { HoldingsTable } from '../components/HoldingsTable';
import { Loader } from '../components/Loader';
import { Header } from '../components/Header';
import { ImportantNotes } from '../components/ImportantNotes';
import { calculateSavings } from '../utils/calculations';

function TaxLossHarvestingApp() {
  const {
    holdings,
    selectedHoldings,
    loading,
    error,
    toggleHolding,
    toggleAllHoldings,
    preHarvestGains,
    postHarvestGains,
    preHarvestDetailed,
    postHarvestDetailed,
  } = useHarvest();

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <h2 className="text-red-600 font-semibold mb-2">Error</h2>
          <p className="text-gray-700">{error}</p>
        </div>
      </div>
    );
  }

  const savings = calculateSavings(preHarvestGains.total, postHarvestGains.total);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <Header />

        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <h1 className="font-semibold text-[#0F172A]">Tax Harvesting</h1>
            <button className="text-[#0052FE] text-sm underline">How it works?</button>
          </div>
          <ImportantNotes />
        </div>

        <div className="mb-6">
          <h2 className="font-semibold text-[#0F172A] mb-4">Pre-Harvesting</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GainCard
              title="Pre-Harvesting"
              gains={preHarvestDetailed}
            />
            <GainCard
              title="After Harvesting"
              gains={postHarvestDetailed}
              isPostHarvest
              savings={savings}
            />
          </div>
        </div>

        <HoldingsTable
          holdings={holdings}
          selectedHoldings={selectedHoldings}
          onToggleHolding={toggleHolding}
          onToggleAll={toggleAllHoldings}
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HarvestProvider>
      <TaxLossHarvestingApp />
    </HarvestProvider>
  );
}