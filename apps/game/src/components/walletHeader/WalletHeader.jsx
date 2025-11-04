import React, { useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import style from './index.module.less';

export default function WalletHeader({ onWalletConnected = null, onShowLeaderboard }) {
  const walletBtnRef = useRef(null);

  const handleWalletTouch = useCallback((e) => {
    // Trigger click on underlying button for touch devices
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    const btn = walletBtnRef.current?.querySelector('button');
    if (btn) btn.click();
  }, []);

  return (
    <div className={style.walletHeader}>
      <div
        ref={walletBtnRef}
        
        onPointerDown={(e) => {
          if (e.pointerType === 'touch') {
            handleWalletTouch(e);
          }
        }}
        onTouchEnd={handleWalletTouch}
      >
        <WalletMultiButton className={style.connectBtn} />
      </div>
      {/* <button 
        type="button"
        className={style.retrobutton}
        onClick={onShowLeaderboard}
        onTouchStart={onShowLeaderboard}
        
        style={{ cursor: 'pointer' }}
      >
        Leaderboard
      </button> */}
    </div>
  );
}

WalletHeader.propTypes = {
  onWalletConnected: PropTypes.func,
};
