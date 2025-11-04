import React, { useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { submitScore } from '../../services/scoreService';
import style from './index.module.less';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

export default function ScoreSubmissionModal({
  score,
  walletAddress,
  isOpen,
  onClose,
  onSubmitSuccess,
}) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  // let [publicKey, connected] = useWallet();
  // if (publicKey) {
  //   walletAddress = publicKey.toString();
  // }

  const handleSubmit = useCallback(async () => {
    if (!walletAddress) {
      setError('Please connect your Solana wallet first');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      await submitScore(walletAddress, score);
      setSuccess(true);
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
      setTimeout(() => {
        onClose();
        setSuccess(false);
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to submit score');
      setSubmitting(false);
    }
  }, [walletAddress, score, onClose, onSubmitSuccess]);

  const handleClose = useCallback(() => {
    if (!submitting) {
      setError(null);
      setSuccess(false);
      onClose();
    }
  }, [submitting, onClose]);

  const handleStopPropagation = e => {
    // Stop both mouse and touch events from bubbling to the overlay.
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
  };

  // Ensure hooks are called in the same order on every render.
  // Do not return early before all hooks (including callbacks) are declared.
  if (!isOpen) {
    return null;
  }

  if (success) {
    return (
      <div className={style.modalOverlay} onClick={handleClose} onTouchStart={handleClose}>
        <div className={style.modalContent} onClick={handleStopPropagation} onTouchStart={handleStopPropagation}>
          <button className={style.closeBtn} onClick={handleClose} onTouchStart={handleClose} disabled={submitting}>
            ✕
          </button>
          <div className={style.successContent}>
            <h2>🎉 Score Submitted!</h2>
            <p className={style.successScore}>{score}</p>
            <p>Your score has been added to the leaderboard.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={style.modalOverlay} onClick={handleClose} onTouchStart={handleClose}>
      <div className={style.modalContent} onClick={handleStopPropagation} onTouchStart={handleStopPropagation}>
        <button className={style.closeBtn} onClick={handleClose} onTouchStart={handleClose} disabled={submitting}>
          ✕
        </button>

        <h2>Game Over!</h2>
        <div className={style.scoreDisplay}>
          <p className={style.label}>Your Score</p>
          <p className={style.value}>{score}</p>
        </div>

        {error && <div className={style.error}>{error}</div>}

        {walletAddress && (
          <div className={style.walletInfo}>
            <p>
              <strong>Wallet:</strong> {walletAddress.substring(0, 6)}...
              {walletAddress.substring(walletAddress.length - 6)}
            </p>
          </div>
        )}
        {!walletAddress && (
          <WalletMultiButton/>
        )}
        <div className={style.actions}>
          {walletAddress ? (
            <button
              className={style.submitBtn}
              onClick={handleSubmit}
              onTouchStart={handleSubmit}
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit Score'}
            </button>
          ) : (
            <p className={style.warning}>
              ⚠️ Connect your Solana wallet to submit this score!
            </p>
          )}

          <button
            className={style.closeActionBtn}
            onClick={handleClose}
            onTouchStart={handleClose}
            disabled={submitting}
          >
            {walletAddress ? 'Play Again' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}

ScoreSubmissionModal.propTypes = {
  score: PropTypes.number.isRequired,
  walletAddress: PropTypes.string,
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmitSuccess: PropTypes.func,
};

ScoreSubmissionModal.defaultProps = {
  walletAddress: null,
  onSubmitSuccess: null,
};
