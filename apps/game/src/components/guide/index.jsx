import React, { useState, useEffect, useCallback, useRef } from 'react';
import PropTypes from 'prop-types';
import style from './index.module.less';
import { transform } from '../../unit/const';
import { isMobile } from '../../unit';
import WalletHeader from '../walletHeader/WalletHeader';
import { useWallet } from '@solana/wallet-adapter-react';

export default function Guide({ onShowLeaderboard }) {
  if (isMobile()) {
    return null;
  }
  

  const toggleLeaderboard = useCallback(() => {
    setShowLeaderboard(prev => !prev);
  }, []);

  const [walletAddress, setWalletAddress] = useState(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  let {publicKey, connected} = useWallet();
  useEffect(() => {
    try {
      if (publicKey) {
        setWalletAddress(publicKey.toBase58());
      } else {
        setWalletAddress(null);
      }
    } catch (err) {
      // Defensive: if publicKey doesn't have toBase58 (unexpected), clear address
      // and log for debugging.
      console.warn('Failed to read publicKey.toBase58():', err);
      setWalletAddress(null);
    }
  }, [publicKey]);

  
  const handleWalletConnected = useCallback(address => {
    setWalletAddress(address);
  }, []);


  return (
    <div style={{ display: 'block' }}>
      {/* <div className={`${style.guide} ${style.right}`}>
        <div className={style.up}>
          <em style={{ [transform]: 'translate(0,-3px) scale(1,2)' }} />
        </div>
        <div className={style.left}>
          <em style={{ [transform]: 'translate(-7px,3px) rotate(-90deg) scale(1,2)' }} />
        </div>
        <div className={style.down}>
          <em style={{ [transform]: 'translate(0,9px) rotate(180deg) scale(1,2)' }} />
        </div>
        <div className={style.right}>
          <em style={{ [transform]: 'translate(7px,3px)rotate(90deg) scale(1,2)' }} />
        </div>
      </div> */}

      <div className={`${style.guide} ${style.left}`}>
        <p>
      <WalletHeader onWalletConnected={handleWalletConnected} onShowLeaderboard={toggleLeaderboard} />
          <a 
            className={style.retrobutton}
            onClick={onShowLeaderboard}
            style={{ cursor: 'pointer' }}
          >
            Leaderboard
          </a>
        </p>
        {/* <div className={style.space}>SPACE</div> */}
      </div>
    </div>
  );
}

Guide.propTypes = {
  onShowLeaderboard: PropTypes.func.isRequired
};
