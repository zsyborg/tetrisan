import {
  SET_LEADERBOARD,
  SET_LEADERBOARD_LOADING,
  SET_LEADERBOARD_ERROR,
  SET_USER_SCORE,
  SET_USER_SCORE_LOADING,
  SET_SCORE_SUBMITTED,
} from '../../actions/leaderboard';

const initialState = {
  leaderboard: [],
  loading: false,
  error: null,
  userScore: null,
  userScoreLoading: false,
  scoreSubmitted: false,
};

const leaderboard = (state = initialState, action = {}) => {
  switch (action.type) {
    case SET_LEADERBOARD:
      return Object.assign({}, state, {
        leaderboard: action.payload,
      });
    case SET_LEADERBOARD_LOADING:
      return Object.assign({}, state, {
        loading: action.payload,
      });
    case SET_LEADERBOARD_ERROR:
      return Object.assign({}, state, {
        error: action.payload,
      });
    case SET_USER_SCORE:
      return Object.assign({}, state, {
        userScore: action.payload,
      });
    case SET_USER_SCORE_LOADING:
      return Object.assign({}, state, {
        userScoreLoading: action.payload,
      });
    case SET_SCORE_SUBMITTED:
      return Object.assign({}, state, {
        scoreSubmitted: action.payload,
      });
    default:
      return state;
  }
};

export default leaderboard;
