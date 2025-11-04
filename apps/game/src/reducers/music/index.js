import * as reducerType from '../../unit/reducerType';
import { lastRecord } from '../../unit/const';

// Default init state - will be overridden in reducer if needed
let initState = lastRecord && lastRecord.music !== undefined ? !!lastRecord.music : true;

const music = (state = initState, action) => {
  switch (action.type) {
    case reducerType.MUSIC:
      // Check if browser supports Web Audio API at runtime
      const AudioContext = (
        typeof window !== 'undefined' && (
          window.AudioContext ||
          window.webkitAudioContext ||
          window.mozAudioContext ||
          window.oAudioContext ||
          window.msAudioContext
        )
      );
      if (!AudioContext || (typeof location !== 'undefined' && location.protocol.indexOf('http') === -1)) {
        return false;
      }
      return action.data;
    default:
      return state;
  }
};

export default music;
