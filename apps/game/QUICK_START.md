# Quick Start: Solana Wallet & Leaderboard

## What Was Added

✅ **Wallet Connect Button** - Users can connect Solana wallets (Phantom, Slope, Solflare, etc.)
✅ **Leaderboard Component** - Displays top 10 scores
✅ **Score Submission Modal** - Appears when game ends, lets users submit scores
✅ **API Service Layer** - Ready to connect to your backend
✅ **Redux State Management** - Leaderboard state integrated with game state

## 3 Steps to Complete

### Step 1: Create Backend API
You need to create a Node/Express/MongoDB API with these 3 endpoints:

```
POST   /api/scores              - Submit a score
GET    /api/leaderboard         - Get top 10 scores  
GET    /api/scores/:walletAddress - Get user's best score
```

See `SOLANA_INTEGRATION_GUIDE.md` for detailed endpoint specs.

### Step 2: Configure API URL
Update the API endpoint in `src/services/scoreService.js` or set `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 3: Test
1. Run the game: `npm start`
2. Click "Connect Wallet" button
3. Select and connect your Solana wallet
4. Play the game
5. When game ends, submit your score
6. View the leaderboard

## File Structure

```
src/
├── components/
│   ├── walletHeader/          ← Wallet connect UI
│   ├── leaderboard/           ← Leaderboard display
│   └── scoreModal/            ← Game over modal
├── services/
│   └── scoreService.js        ← API calls
├── hooks/
│   └── useWallet.js           ← Wallet state hook
├── actions/
│   └── leaderboard.js         ← Redux actions
├── reducers/
│   └── leaderboard/           ← Redux reducer
└── containers/
    └── index.js               ← Main app (updated)
```

## API Endpoints Your Backend Must Provide

### 1. Submit Score
```
POST /api/scores
{ "walletAddress": "ABC...", "score": 1500, "timestamp": "2024-01-01T..." }
```

### 2. Get Leaderboard
```
GET /api/leaderboard?limit=10
Returns: [{ walletAddress, username, score, timestamp }, ...]
```

### 3. Get User Score (optional)
```
GET /api/scores/ABC...
Returns: { walletAddress, score, rank, timestamp }
```

## MongoDB Schema

```javascript
{
  walletAddress: String,    // Solana public key
  username: String,         // Optional
  score: Number,            // Game score
  timestamp: Date           // When score was achieved
}
```

## Supported Wallets
- Phantom Wallet
- Slope Wallet
- Solflare
- Torus Wallet
- Ledger
- Sollet
- Sollet Extension

## Environment
- React 15.3 with Redux
- @solana/web3.js v1.98.4
- @solana/wallet-adapter-react v0.15.39

## Need Help?

See `SOLANA_INTEGRATION_GUIDE.md` for:
- Complete API endpoint specifications
- Database schema details
- Troubleshooting guide
- Full user flow explanation
