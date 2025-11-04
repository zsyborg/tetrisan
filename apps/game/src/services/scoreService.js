const API_BASE_URL = import.meta.env.REACT_APP_API_URL || 'https://tetrisapi.vercel.app/api';

/**
 * Submit a score to the database
 * @param {string} walletAddress - Solana wallet address
 * @param {number} score - Final game score
 * @returns {Promise<Object>} - Response from server
 */
export const submitScore = async (walletAddress, score) => {
  try {
    const response = await fetch(`${API_BASE_URL}/scores`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        walletAddress,
        score,
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`Failed to submit score: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error submitting score:', error);
    throw error;
  }
};

/**
 * Fetch top 10 scores from the leaderboard
 * @returns {Promise<Array>} - Array of top 10 scores
 */
export const fetchLeaderboard = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/scores?limit=10`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch leaderboard: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    throw error;
  }
};

/**
 * Fetch user's best score
 * @param {string} walletAddress - Solana wallet address
 * @returns {Promise<Object>} - User's score data
 */
export const fetchUserScore = async (walletAddress) => {
  try {
    const response = await fetch(`${API_BASE_URL}/scores/${walletAddress}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch user score: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching user score:', error);
    throw error;
  }
};
