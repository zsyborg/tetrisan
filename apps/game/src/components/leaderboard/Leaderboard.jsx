import React, { useEffect, useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { fetchLeaderboard as fetchLeaderboardAPI } from '../../services/scoreService';
import {
  setLeaderboard,
  setLeaderboardLoading,
  setLeaderboardError,
} from '../../actions/leaderboard';
import style from './index.module.less';

const formatWalletAddress = address => {
  if (!address) return 'Anonymous';
  return `${address.substring(0, 4)}...${address.substring(address.length - 4)}`;
};

const formatDate = dateString => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString();
};

export default function Leaderboard({ onClose }) {
  const dispatch = useDispatch();
  const [refreshing, setRefreshing] = useState(false);

  Leaderboard.propTypes = {
    onClose: PropTypes.func.isRequired,
  };

  const leaderboard = useSelector(state => state.leaderboard?.leaderboard || []);
  const loading = useSelector(state => state.leaderboard?.loading ?? false);
  const error = useSelector(state => state.leaderboard?.error || null);

  const loadLeaderboard = useCallback(async () => {
    try {
      dispatch(setLeaderboardLoading(true));
      const data = await fetchLeaderboardAPI();
      dispatch(setLeaderboard(data));
      dispatch(setLeaderboardError(null));
    } catch (err) {
      dispatch(setLeaderboardError(err.message || 'Failed to fetch leaderboard'));
    } finally {
      dispatch(setLeaderboardLoading(false));
    }
  }, [dispatch]);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadLeaderboard();
    setRefreshing(false);
  }, [loadLeaderboard]);

  return (
    <div className={style.leaderboard}>
      <div className={style.leaderboardHeader}>
        <h2>🏆 Leaderboard</h2>
        <div className={style.headerButtons}>
          <button
            className={style.refreshBtn}
            onClick={handleRefresh}
            onTouchStart={handleRefresh}
            
            disabled={loading || refreshing}
          >
            {refreshing ? '↻ Loading...' : '↻ Refresh'}
          </button>
          <button
            className={style.closeBtn}
            onClick={onClose}
            onTouchStart={onClose}
          >
            ✕
          </button>
        </div>
      </div>

      {error && <div className={style.error}>Error: {error}</div>}

      {loading && <div className={style.loading}>Loading leaderboard...</div>}

      {!loading && leaderboard.length > 0 && (
        <div className={style.leaderboardList}>
          <table className={style.table}>
            <thead>
              <tr>
                <th>#</th>
                <th>Player</th>
                <th>Score</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry, index) => (
                <tr
                  key={index}
                  className={index < 3 ? style[`rank${index + 1}`] : ''}
                >
                  <td className={style.rank}>{index + 1}</td>
                  <td className={style.player}>
                    {entry.username || formatWalletAddress(entry.walletAddress)}
                  </td>
                  <td className={style.score}>{entry.score}</td>
                  <td className={style.date}>{formatDate(entry.timestamp)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && leaderboard.length === 0 && (
        <div className={style.empty}>No scores yet. Be the first!</div>
      )}
    </div>
  );
}

Leaderboard.propTypes = {
  leaderboard: PropTypes.array,
  loading: PropTypes.bool,
  error: PropTypes.string,
};

Leaderboard.defaultProps = {
  leaderboard: [],
  loading: false,
  error: null,
};
