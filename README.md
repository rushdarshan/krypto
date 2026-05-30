# Tax Loss Harvesting App

A responsive React-based tax loss harvesting tool that allows crypto investors to view their capital gains (both short-term and long-term) and simulate tax-loss harvesting by selecting holdings to offset gains.

## Features

- **Pre & Post Harvesting Summary Cards**: Display short-term and long-term capital gains with profits, losses, net gains, and realized capital gains
- **Interactive Holdings Table**: View all crypto holdings with current prices, gains, and balances
- **Selection & Sorting**: Select holdings via checkboxes; sort by short-term or long-term gains
- **Real-time Updates**: After-harvesting gains update instantly as you select/deselect holdings
- **Tax Savings Calculator**: Shows potential tax savings when post-harvesting gains drop below pre-harvesting levels
- **View All Pagination**: Default view shows 5 holdings; click "View All" to see the full list
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **INR Formatting**: Currency values with abbreviation (K/M) for large numbers; hover to see full value
- **Loading & Error States**: Smooth loading spinner and error handling for API calls

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm (or pnpm)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ele
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:5173/`

### Production Build

Build for production:
```bash
npm run build
```

The optimized build will be in the `dist/` directory.

## Deployment

### Deploying to Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Deploying to Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`

### Deploying to Other Platforms

The `dist/` folder can be deployed to any static hosting service:
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting
- Railway
- Render

## Project Structure

```
src/
├── app/
│   ├── App.tsx              # Main application component
│   └── components/ui/       # Shadcn UI components
├── components/
│   ├── GainCard.tsx         # Summary cards for pre/post harvest
│   ├── HoldingsTable.tsx    # Main holdings table with sorting
│   ├── HoldingRow.tsx       # Individual holding row
│   ├── Header.tsx           # App header with logo
│   ├── ImportantNotes.tsx   # Disclaimer accordion
│   └── Loader.tsx           # Loading spinner
├── context/
│   └── HarvestContext.tsx   # Global state management
├── services/
│   └── mockApi.ts           # Mock API with assignment data
├── types/
│   └── index.ts             # TypeScript type definitions
├── utils/
│   └── calculations.ts      # Gain calculations & formatting
└── styles/                  # Global styles

```

## Mock API

Two mock APIs return data with simulated 800-1000ms delays:

### Holdings API
Returns 25 crypto holdings with:
- Current price
- Total holding amount
- Average buy price
- Short-term and long-term gains/balances

### Capital Gains API
Returns pre-harvesting baseline:
- STCG (Short-Term Capital Gains): profits ₹70,200.88, losses ₹1,548.53
- LTCG (Long-Term Capital Gains): profits ₹5,020, losses ₹3,050

## Core Functionality

### Selection & Calculation Logic

When you select a holding:
1. If the holding has a positive gain, it's added to **profits**
2. If the holding has a negative gain, its absolute value is added to **losses**
3. Net gains recalculate: `profits - losses` for both STCG and LTCG
4. Realized capital gains = `net STCG + net LTCG`
5. Tax savings show only when post-harvesting gains < pre-harvesting gains

### Sorting

Click on "Short-Term Gain" or "Long-Term Gain" column headers to sort holdings:
- First click: ascending order
- Second click: descending order
- Visual indicator shows active sort direction

### View All

Default shows 5 holdings. Click "View All (25 total)" to expand the table. Click "View Less" to collapse.

## Assumptions

1. **Static Mock Data**: Holdings and capital gains are mock data; no real API integration
2. **INR Currency Only**: All values displayed in Indian Rupees (₹)
3. **Abbreviation Threshold**: Values ≥ 100,000 are abbreviated (K for thousands, M for millions); hover to see full value
4. **Realized Gains Only**: Calculations show realized capital gains; no unrealized gains tracking
5. **No Persistence**: Selections are cleared on page reload; no local storage persistence
6. **No Authentication**: App is public; no user login or multi-user support
7. **No Transaction History**: Only current holdings and baseline gains are shown
8. **Desktop-First Responsive**: Mobile layout supported but optimized for 1024px+ screens

## Technologies

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool & dev server
- **Radix UI** - Accessible component library (available)
- **Shadcn/ui** - Pre-built component library

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Known Limitations

- No backend integration; all data is mocked
- Sorting state resets when selecting/deselecting rows
- View All state resets on page reload
- No decimal precision handling for extremely small holdings

## Future Enhancements

- Real backend API integration
- User authentication & multi-portfolio support
- Historical transaction data
- Tax-loss harvesting recommendations
- Portfolio performance analytics
- Export reports (PDF, CSV)
- Dark mode toggle

## License

This project is created for the KoinX Frontend Internship Assignment.

## Support

For issues or questions, please refer to the KoinX assignment documentation.
