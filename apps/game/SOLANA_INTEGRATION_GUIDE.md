# Solana Wallet Connect & Leaderboard Integration Guide

## Overview
This guide explains how to use the newly integrated Solana Wallet Connect and Leaderboard features in the Tetris game.

## What's New

### 1. **Wallet Connection** (`src/components/walletHeader/`)
- Users can now connect their Solana wallets
- Displays connected wallet address in a formatted badge
- Disconnect functionality included
- Located at the top of the game interface

**Component Files:**
- `src/components/walletHeader/index.js` - Wallet UI component
- `src/components/walletHeader/index.less` - Wallet header styles
- `src/hooks/useWallet.js` - Custom hook for wallet state management

### 2. **Leaderboard** (`src/components/leaderboard/`)
- Displays top 10 highest scores
- Shows player wallet address (shortened) or username
- Includes rank badges (Gold, Silver, Bronze) for top 3
- Refresh button to reload scores
- Error handling and loading states

**Component Files:**
- `src/components/leaderboard/index.js` - Leaderboard display component
- `src/components/leaderboard/index.less` - Leaderboard styles

### 3. **Score Submission Modal** (`src/components/scoreModal/`)
- Appears when game ends
- Shows final score
- Allows users to submit score to database
- Requires wallet connection to submit
- Success confirmation message

**Component Files:**
- `src/components/scoreModal/index.js` - Score submission modal
- `src/components/scoreModal/index.less` - Modal styles

### 4. **Score Service** (`src/services/scoreService.js`)
- API communication layer for score management
- Three main functions:
  - `submitScore(walletAddress, score)` - POST score to backend
  - `fetchLeaderboard()` - GET top 10 scores
  - `fetchUserScore(walletAddress)` - GET user's best score

### 5. **Redux State Management**
- New actions in `src/actions/leaderboard.js`
- New reducer in `src/reducers/leaderboard/index.js`
- Redux store updated to include leaderboard state

## Backend API Endpoints Required

Your backend API should implement these endpoints:

### 1. Submit Score
```
POST /api/scores
Content-Type: application/json

{
  "walletAddress": "string (Solana wallet public key)",
  "score": "number",
  "timestamp": "ISO 8601 date string"
}

Response:
{
  "success": true,
  "id": "string (MongoDB _id or similar)",
  "message": "Score submitted successfully"
}
```

### 2. Get Leaderboard (Top 10)
```
GET /api/leaderboard?limit=10

Response:
[
  {
    "rank": 1,
    "walletAddress": "string",
    "username": "string (optional)",
    "score": number,
    "timestamp": "ISO 8601 date string"
  },
  ...
]
```

### 3. Get User's Score
```
GET /api/scores/:walletAddress

Response:
{
  "walletAddress": "string",
  "username": "string (optional)",
  "score": number,
  "timestamp": "ISO 8601 date string",
  "rank": number
}
```

## Environment Configuration

### 1. Set API Base URL
Create a `.env` file in the project root or configure in `src/services/scoreService.js`:

```javascript
// src/services/scoreService.js (default)
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```

For production, add to `.env`:
```
REACT_APP_API_URL=https://your-production-api.com/api
```

## How It Works

### User Flow

1. **Wallet Connection**
   - User clicks "Connect Wallet" button (WalletHeader component)
   - Selects Solana wallet (Phantom, Slope, Solflare, etc.)
   - Wallet address stored in component state
   - Header displays formatted wallet address

2. **Playing the Game**
   - Game proceeds as normal
   - Score accumulates (already tracked in Redux state: `state.get('points')`)

3. **Game Over**
   - ScoreSubmissionModal appears automatically
   - Shows final score
   - User can submit if wallet is connected

4. **Score Submission**
   - Wallet address + score sent to backend
   - Backend stores in MongoDB with timestamp
   - Success message displayed
   - Leaderboard can be refreshed to see updated ranking

5. **Viewing Leaderboard**
   - Click leaderboard toggle or it auto-displays after score submission
   - Fetches top 10 scores from backend
   - Shows in ranked table format

## Integration Checklist

- [x] Wallet adapter already configured in `src/index.js`
- [x] Wallet context hook created (`src/hooks/useWallet.js`)
- [x] WalletHeader component added to UI
- [x] Score service created with API endpoints
- [x] Leaderboard component created
- [x] Score submission modal created
- [x] Redux state management set up
- [ ] **TODO: Create Backend API (Node/Express/MongoDB)**
- [ ] **TODO: Deploy backend to production**
- [ ] **TODO: Update REACT_APP_API_URL in .env**
- [ ] **TODO: Test wallet connection**
- [ ] **TODO: Test score submission**
- [ ] **TODO: Test leaderboard display**

## Key Files Modified/Created

### Created Files:
- `src/services/scoreService.js` - API communication
- `src/hooks/useWallet.js` - Wallet hook
- `src/actions/leaderboard.js` - Redux actions
- `src/reducers/leaderboard/index.js` - Redux reducer
- `src/components/walletHeader/index.js` - Wallet UI component
- `src/components/walletHeader/index.less` - Wallet styles
- `src/components/leaderboard/index.js` - Leaderboard component
- `src/components/leaderboard/index.less` - Leaderboard styles
- `src/components/scoreModal/index.js` - Score submission modal
- `src/components/scoreModal/index.less` - Modal styles

### Modified Files:
- `src/reducers/index.js` - Added leaderboard reducer
- `src/containers/index.js` - Integrated all new components
- `src/containers/index.less` - Added appWrapper styling

## Triggering Score Submission

To show the score modal when game ends, call from your game logic:
```javascript
this.handleGameOver(); // Already available in App component
```

The component currently auto-displays the modal when needed. You can also manually trigger it:

```javascript
// In containers/index.js
this.setState({ showScoreModal: true });
```

## Database Schema (MongoDB)

Recommended schema for your `scores` collection:

```javascript
{
  _id: ObjectId,
  walletAddress: String (required, indexed),
  username: String (optional),
  score: Number (required),
  timestamp: ISODate (required),
  createdAt: ISODate (default: now),
  updatedAt: ISODate (default: now)
}

// Indexes recommended:
- walletAddress: unique (optional, if one score per wallet)
- walletAddress + score: descending (for leaderboard queries)
- timestamp: descending (for sorting)
```

## Notes

- Wallet connection uses `@solana/wallet-adapter-react` v0.15.39
- Web3.js version `1.98.4` for transaction/signature verification
- All timestamps use ISO 8601 format
- Wallet addresses are automatically converted to Base58 format
- Error handling includes network failures and user cancellations

## Support for Wallet Types

The app supports these wallet types out of the box:
- Phantom Wallet
- Slope Wallet
- Solflare
- Torus Wallet
- Ledger
- Sollet
- Sollet Extension

## Troubleshooting

### Wallet Won't Connect
- Ensure wallet extension is installed
- Check if user is on correct network (Mainnet)
- Verify wallet permissions

### Scores Not Submitting
- Check API endpoint configuration in `scoreService.js`
- Verify backend is running and accessible
- Check browser console for network errors
- Ensure walletAddress is not null

### Leaderboard Not Updating
- Click refresh button
- Check API response format matches expected schema
- Verify backend returning data in correct order

## Next Steps

1. Create your backend API using the endpoints specification above
2. Set up MongoDB collection for scores
3. Deploy backend to a server
4. Update `REACT_APP_API_URL` environment variable
5. Test the complete flow: connect wallet → play game → submit score → view leaderboard
