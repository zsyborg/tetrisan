import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useSelector } from 'react-redux';
import classnames from 'classnames';

import style from './index.module.less';

import Matrix from '../components/matrix';
import Decorate from '../components/decorate';
import Number from '../components/number';
import Next from '../components/next';
import Music from '../components/music';
import Pause from '../components/pause';
import Point from '../components/point';
import Logo from '../components/logo';
import Keyboard from '../components/keyboard';
import Guide from '../components/guide';
import WalletHeader from '../components/walletHeader/WalletHeader';
import Leaderboard from '../components/leaderboard/Leaderboard';
import ScoreSubmissionModal from '../components/scoreModal/ScoreSubmissionModal';
import { useWallet } from '@solana/wallet-adapter-react';
import { transform, lastRecord, speeds, i18n, lan } from '../unit/const';
import { visibilityChangeEvent, isFocus } from '../unit/';
import states from '../control/states';

export default function App() {
  const [w, setW] = useState(document.documentElement.clientWidth);
  const [h, setH] = useState(document.documentElement.clientHeight);
  const [showScoreModal, setShowScoreModal] = useState(false);
  const [walletAddress, setWalletAddress] = useState(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  let {publicKey, connected} = useWallet();
  // Update walletAddress whenever the wallet publicKey changes.
  // Use a side-effect (not during render) and the correct method name `toBase58()`.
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
  const gameState = useSelector(state => ({
    pause: state.pause ?? false,
    music: state.music ?? true,
    matrix: state.matrix ?? [],
    next: state.next ?? 'I',
    cur: state.cur ?? null,
    speedStart: state.speedStart ?? 1,
    speedRun: state.speedRun ?? 1,
    startLines: state.startLines ?? 0,
    clearLines: state.clearLines ?? 0,
    points: state.points ?? 0,
    max: state.max ?? 0,
    reset: state.reset ?? false,
    drop: state.drop ?? false,
    keyboard: state.keyboard ?? {},
  }));

  const handleResize = useCallback(() => {
    setW(document.documentElement.clientWidth);
    setH(document.documentElement.clientHeight);
  }, []);

  const handleGameOver = useCallback(() => {
    setShowScoreModal(true);
  }, []);

  const handleScoreModalClose = useCallback(() => {
    setShowScoreModal(false);
  }, []);

  const handleWalletConnected = useCallback(address => {
    setWalletAddress(address);
  }, []);

  const toggleLeaderboard = useCallback(() => {
    setShowLeaderboard(prev => !prev);
  }, []);

  // Setup resize listener
  useEffect(() => {
    window.addEventListener('resize', handleResize, true);
    return () => window.removeEventListener('resize', handleResize, true);
  }, [handleResize]);

  // Setup visibility change listener
  useEffect(() => {
    if (visibilityChangeEvent) {
      const handleVisibilityChange = () => {
        states.focus(isFocus());
      };
      document.addEventListener(visibilityChangeEvent, handleVisibilityChange, false);
      return () => document.removeEventListener(visibilityChangeEvent, handleVisibilityChange, false);
    }
  }, []);

  // Setup initial game state
  useEffect(() => {
    if (lastRecord) {
      if (lastRecord.cur && !lastRecord.pause) {
        const speedRun = gameState.speedRun;
        let timeout = speeds[speedRun - 1] / 2;
        timeout = speedRun < speeds[speeds.length - 1] ? speeds[speeds.length - 1] : speedRun;
        states.auto(timeout);
      }
      if (!lastRecord.cur) {
        states.overStart();
      }
    } else {
      states.overStart();
    }
  }, []);

  // Detect game over
  const prevCur = useRef(gameState.cur);
  useEffect(() => {
    // Game over: cur changes from truthy to null and we have a score
    if (prevCur.current && !gameState.cur && gameState.points > 0) {
      setShowScoreModal(true);
    }
    
    prevCur.current = gameState.cur;
  }, [gameState.cur, gameState.points]);

  // Detect reset with high score
  const prevReset = useRef(gameState.reset);
  const prevPoints = useRef(gameState.points);
  useEffect(() => {
    // Reset was triggered and we had a high score
    if (!prevReset.current && gameState.reset && prevPoints.current > gameState.max && prevPoints.current > 0) {
      setShowScoreModal(true);
    }
    
    prevReset.current = gameState.reset;
    prevPoints.current = gameState.points;
  }, [gameState.reset, gameState.points, gameState.max]);

  // Calculate size and scaling
  const ratio = h / w;
  let filling = 0;
  const css = {};

  if (ratio < 1.5) {
    const scale = h / 960;
    css[transform] = `scale(${scale})`;
  } else {
    const scale = w / 640;
    filling = (h - (960 * scale)) / scale / 3;
    css[transform] = `scale(${scale})`;
    css.paddingTop = Math.floor(filling) + 82;
    css.paddingBottom = Math.floor(filling);
    css.marginTop = Math.floor(-480 - (filling * 1.5));
  }

  return (
    <div className={style.appWrapper}>
<div className={style.tophead}>

      <WalletHeader onWalletConnected={handleWalletConnected} onShowLeaderboard={toggleLeaderboard} />
 <button 
        type="button"
        className={style.retrobutton}
        onClick={toggleLeaderboard}
        onTouchStart={toggleLeaderboard}
        
        style={{ cursor: 'pointer' }}
        >
        Leaderboard
      </button>       
        </div>
      <div className={style.app} style={css}>
        <div className={classnames({ [style.rect]: true, [style.drop]: gameState.drop })}>
          <Decorate />
          <div className={style.screen}>
            <div className={style.panel}>
              <Matrix
                matrix={gameState.matrix}
                cur={gameState.cur}
                reset={gameState.reset}
              />
              <Logo cur={!!gameState.cur} reset={gameState.reset} />
              <div className={style.state}>
                <Point
                  cur={!!gameState.cur}
                  point={gameState.points}
                  max={gameState.max}
                />
                <p>{gameState.cur ? i18n.cleans[lan] : i18n.startLine[lan]}</p>
                <Number
                  number={gameState.cur ? gameState.clearLines : gameState.startLines}
                />
                <p>{i18n.level[lan]}</p>
                <Number
                  number={gameState.cur ? gameState.speedRun : gameState.speedStart}
                  length={1}
                />
                <p>{i18n.next[lan]}</p>
                <Next data={gameState.next} />
                <div className={style.bottom}>
                  <Music data={gameState.music} />
                  <Pause data={gameState.pause} />
                  <Number time />
                </div>
              </div>
            </div>
          </div>
        </div>
        {showLeaderboard && <Leaderboard onClose={() => setShowLeaderboard(false)} />}
        <Keyboard filling={filling} keyboard={gameState.keyboard} />
        <Guide onShowLeaderboard={toggleLeaderboard} />
      </div>
      <ScoreSubmissionModal
        score={gameState.points}
        walletAddress={walletAddress}
        isOpen={showScoreModal}
        onClose={handleScoreModalClose}
        onSubmitSuccess={toggleLeaderboard}
      />
    </div>
  );
}
