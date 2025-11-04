# Backend API Example (Node.js/Express)

This is an example implementation for your backend API. You'll need to create a separate Node.js/Express project with MongoDB.

## Project Setup

```bash
mkdir tetris-api
cd tetris-api
npm init -y
npm install express cors mongoose dotenv
npm install --save-dev nodemon
```

## .env file
```
MONGO_URI=mongodb://localhost:27017/tetris-leaderboard
PORT=5000
NODE_ENV=development
```

## MongoDB Connection (db.js)

```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection failed:', err);
    process.exit(1);
  }
};

module.exports = connectDB;
```

## Score Schema (models/Score.js)

```javascript
const mongoose = require('mongoose');

const scoreSchema = new mongoose.Schema({
  walletAddress: {
    type: String,
    required: true,
    lowercase: true,
    index: true
  },
  username: {
    type: String,
    default: null
  },
  score: {
    type: Number,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for leaderboard queries
scoreSchema.index({ score: -1, createdAt: -1 });

module.exports = mongoose.model('Score', scoreSchema);
```

## API Routes (routes/scores.js)

```javascript
const express = require('express');
const router = express.Router();
const Score = require('../models/Score');

// POST /api/scores - Submit a score
router.post('/', async (req, res) => {
  try {
    const { walletAddress, score, timestamp } = req.body;

    // Validate inputs
    if (!walletAddress || score === undefined) {
      return res.status(400).json({
        success: false,
        message: 'walletAddress and score are required'
      });
    }

    if (typeof score !== 'number' || score < 0) {
      return res.status(400).json({
        success: false,
        message: 'score must be a positive number'
      });
    }

    // Create new score record
    const newScore = new Score({
      walletAddress: walletAddress.toLowerCase(),
      score,
      timestamp: timestamp ? new Date(timestamp) : new Date()
    });

    await newScore.save();

    res.status(201).json({
      success: true,
      id: newScore._id,
      message: 'Score submitted successfully',
      data: newScore
    });
  } catch (err) {
    console.error('Error submitting score:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to submit score',
      error: err.message
    });
  }
});

// GET /api/leaderboard - Get top 10 scores
router.get('/leaderboard', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    // Get top scores, grouped by wallet (highest score per wallet)
    const leaderboard = await Score.aggregate([
      {
        $sort: { score: -1, createdAt: -1 }
      },
      {
        $group: {
          _id: '$walletAddress',
          score: { $first: '$score' },
          timestamp: { $first: '$timestamp' },
          username: { $first: '$username' }
        }
      },
      {
        $sort: { score: -1 }
      },
      {
        $limit: limit
      },
      {
        $project: {
          _id: 0,
          walletAddress: '$_id',
          username: 1,
          score: 1,
          timestamp: 1
        }
      }
    ]);

    // Add rank
    const rankedLeaderboard = leaderboard.map((entry, index) => ({
      rank: index + 1,
      ...entry
    }));

    res.json(rankedLeaderboard);
  } catch (err) {
    console.error('Error fetching leaderboard:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch leaderboard',
      error: err.message
    });
  }
});

// GET /api/scores/:walletAddress - Get user's best score
router.get('/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;

    // Get user's best score
    const userScore = await Score.findOne({
      walletAddress: walletAddress.toLowerCase()
    }).sort({ score: -1 });

    if (!userScore) {
      return res.status(404).json({
        success: false,
        message: 'No scores found for this wallet'
      });
    }

    // Get user's rank
    const rank = await Score.countDocuments({
      score: { $gt: userScore.score }
    }) + 1;

    res.json({
      success: true,
      data: {
        walletAddress: userScore.walletAddress,
        username: userScore.username,
        score: userScore.score,
        timestamp: userScore.timestamp,
        rank: rank
      }
    });
  } catch (err) {
    console.error('Error fetching user score:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user score',
      error: err.message
    });
  }
});

module.exports = router;
```

## Main Server (server.js)

```javascript
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const scoreRoutes = require('./routes/scores');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/scores', scoreRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Tetris Leaderboard API',
    version: '1.0.0'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: err.message
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

## package.json scripts

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest"
  }
}
```

## Running the Backend

```bash
# Development
npm run dev

# Production
npm start
```

## Testing with cURL

```bash
# Submit a score
curl -X POST http://localhost:5000/api/scores \
  -H "Content-Type: application/json" \
  -d '{"walletAddress":"ABC123XYZ","score":1500}'

# Get leaderboard
curl http://localhost:5000/api/leaderboard?limit=10

# Get user score
curl http://localhost:5000/api/scores/ABC123XYZ
```

## Testing with Postman

1. Create new collection: "Tetris API"
2. Add requests:
   - POST: `http://localhost:5000/api/scores`
     - Body (JSON): `{"walletAddress":"ABC123","score":1000}`
   - GET: `http://localhost:5000/api/leaderboard?limit=10`
   - GET: `http://localhost:5000/api/scores/ABC123`

## Additional Features to Consider

### User Authentication
```javascript
// Add JWT authentication
npm install jsonwebtoken
```

### Rate Limiting
```javascript
// Prevent spam
npm install express-rate-limit
```

### Input Validation
```javascript
// Better validation
npm install joi
```

### Caching
```javascript
// Cache leaderboard
npm install redis
```

## Deployment Options

### Heroku
```bash
heroku create tetris-leaderboard
git push heroku main
```

### DigitalOcean/AWS
- Deploy Node.js app to droplet/EC2
- Use MongoDB Atlas for database
- Use PM2 for process management

### Vercel (Serverless)
- Limited, but can work for simple APIs
- Use Vercel Functions

## MongoDB Atlas Setup

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Add to .env: `MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/tetris`

## Security Considerations

1. **Validate wallet addresses** - Ensure they're valid Solana addresses
2. **Rate limit score submissions** - Prevent spam
3. **Verify signatures** (optional) - Require wallet signature proof
4. **Add API keys** - Protect endpoints if needed
5. **CORS** - Configure properly for your frontend URL

## Example Validation Helper

```javascript
// utils/validators.js
const validateSolanaAddress = (address) => {
  // Solana addresses are 34-44 characters
  // Base58 encoded
  return /^[1-9A-HJ-NP-Z]{32,44}$/.test(address);
};

module.exports = { validateSolanaAddress };
```

Use in route:
```javascript
const { validateSolanaAddress } = require('../utils/validators');

if (!validateSolanaAddress(walletAddress)) {
  return res.status(400).json({ message: 'Invalid wallet address' });
}
```
