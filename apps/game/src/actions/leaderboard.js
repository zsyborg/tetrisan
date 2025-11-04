export const SET_LEADERBOARD = 'SET_LEADERBOARD';
export const SET_LEADERBOARD_LOADING = 'SET_LEADERBOARD_LOADING';
export const SET_LEADERBOARD_ERROR = 'SET_LEADERBOARD_ERROR';
export const SET_USER_SCORE = 'SET_USER_SCORE';
export const SET_USER_SCORE_LOADING = 'SET_USER_SCORE_LOADING';
export const SET_SCORE_SUBMITTED = 'SET_SCORE_SUBMITTED';

export const setLeaderboard = leaderboard => ({
  type: SET_LEADERBOARD,
  payload: leaderboard,
});

export const setLeaderboardLoading = loading => ({
  type: SET_LEADERBOARD_LOADING,
  payload: loading,
});

export const setLeaderboardError = error => ({
  type: SET_LEADERBOARD_ERROR,
  payload: error,
});

export const setUserScore = userScore => ({
  type: SET_USER_SCORE,
  payload: userScore,
});

export const setUserScoreLoading = loading => ({
  type: SET_USER_SCORE_LOADING,
  payload: loading,
});

export const setScoreSubmitted = submitted => ({
  type: SET_SCORE_SUBMITTED,
  payload: submitted,
});
