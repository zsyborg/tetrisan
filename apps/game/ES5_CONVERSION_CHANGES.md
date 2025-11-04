# ES5 Conversion Changes

This document outlines all the changes made to convert the codebase from ES6/ES2015+ syntax to ES5 for compatibility with Babel preset `es2015` in React 15.

## Project Configuration
- **React Version**: 15.3.0
- **Babel Presets**: es2015, react
- **Node Version**: 6.x compatible

## Files Modified

### 1. **src/components/scoreModal/index.js**
**Changes Made:**
- Removed: `import React, { useState } from 'react'` (hooks not supported in React 15)
- Replaced `useState` with `getInitialState()` 
- Converted arrow functions to `React.createClass()` syntax
- Changed `async/await` in `handleSubmit` to Promise `.then()/.catch()`
- Replaced JSX with `React.createElement()` calls
- Used `var` instead of `const`

**Before:**
```javascript
const handleSubmit = async () => {
  await submitScore(walletAddress, score);
}
```

**After:**
```javascript
handleSubmit: function() {
  var self = this;
  submitScore(this.props.walletAddress, this.props.score)
    .then(function() { ... })
    .catch(function(err) { ... });
}
```

### 2. **src/services/scoreService.js**
**Changes Made:**
- Removed `async/await` keywords
- Converted to Promise-based `.then()/.catch()` chains
- Replaced template literals with string concatenation
- Changed `const` to `var`
- Converted arrow functions to regular `function()` syntax

**Before:**
```javascript
export const submitScore = async (walletAddress, score) => {
  const response = await fetch(`${API_BASE_URL}/scores`, {
    ...
  });
}
```

**After:**
```javascript
export var submitScore = function(walletAddress, score) {
  return fetch(API_BASE_URL + '/scores', {
    ...
  })
    .then(function(response) { ... })
    .catch(function(error) { ... });
}
```

### 3. **src/components/leaderboard/index.js**
**Changes Made:**
- Removed: `useEffect`, `useState` hooks
- Converted to `React.createClass()` with `componentDidMount`
- Used `getInitialState()` instead of `useState`
- Removed `.map()` with arrow functions inside JSX
- Converted all JSX to `React.createElement()` calls
- Replaced template literals with concatenation

**Before:**
```javascript
const Leaderboard = ({ leaderboard, loading, error }) => {
  const [refreshing, setRefreshing] = useState(false);
  
  useEffect(() => {
    loadLeaderboard();
  }, []);
  
  return leaderboard.map((entry, index) => <tr>...</tr>);
}
```

**After:**
```javascript
var Leaderboard = React.createClass({
  getInitialState: function() {
    return { refreshing: false };
  },
  
  componentDidMount: function() {
    this.loadLeaderboard();
  },
  
  render: function() {
    var rows = leaderboard.map(function(entry, index) {
      return React.createElement('tr', {...});
    });
  }
});
```

### 4. **src/actions/leaderboard.js**
**Changes Made:**
- Removed arrow function syntax from action creators
- Changed `export const` to `export var`
- Converted `() => ({})` to `function() { return {}; }`

**Before:**
```javascript
export const setLeaderboard = (leaderboard) => ({
  type: SET_LEADERBOARD,
  payload: leaderboard,
});
```

**After:**
```javascript
export var setLeaderboard = function(leaderboard) {
  return {
    type: SET_LEADERBOARD,
    payload: leaderboard,
  };
};
```

### 5. **src/components/walletHeader/index.js**
**Changes Made:**
- Removed hook usage (`useWallet`)
- Removed `React.useEffect`
- Converted to `React.createClass()` component
- Simplified to use `WalletMultiButton` directly instead of custom hook
- Removed arrow functions
- Replaced JSX with `React.createElement()`

**Before:**
```javascript
const WalletHeader = ({ onWalletConnected }) => {
  const { connected, walletAddress, disconnect } = useWalletConnection();
  
  React.useEffect(() => {
    if (connected && onWalletConnected) {
      onWalletConnected(walletAddress);
    }
  }, [connected, walletAddress, onWalletConnected]);
}
```

**After:**
```javascript
var WalletHeader = React.createClass({
  render: function() {
    return React.createElement(
      'div',
      { className: style.walletHeader },
      React.createElement(WalletMultiButton, { className: style.walletButton })
    );
  }
});
```

### 6. **src/containers/index.js**
**Changes Made:**
- Converted `class App extends React.Component` to `React.createClass()`
- Moved constructor logic to `getInitialState()`
- Converted all methods to function syntax required by `createClass`
- Removed arrow functions from `mapStateToProps`
- Replaced JSX with `React.createElement()` calls
- Added `.bind(this)` for callbacks passed as props
- Removed template literals

**Key Changes:**
- `componentWillMount()`, `componentDidMount()`, etc. are now method definitions in the object
- All methods use `function() {}` syntax instead of arrow functions
- Props passed to components now use `.bind(this)` for callback methods

### 7. **src/hooks/useWallet.js** 
**Note:** This file is still using hooks from Solana's library, but since it's only imported by walletHeader and we've replaced that implementation, it's effectively not used anymore. You may want to keep it for reference or remove it.

## Key ES5 Conversion Rules Applied

1. **Arrow Functions** → Regular functions
   - `() => {}` → `function() {}`
   - `(x) => x + 1` → `function(x) { return x + 1; }`

2. **async/await** → Promises
   - `await promise` → use `.then()`
   - `try/catch` → use `.catch()`

3. **Template Literals** → String Concatenation
   - `` `text ${var}` `` → `'text ' + var`

4. **const/let** → var
   - `const x = 1` → `var x = 1`

5. **React Hooks** → React.createClass()
   - `useState()` → `getInitialState()`
   - `useEffect()` → `componentDidMount()`, etc.

6. **JSX** → React.createElement()
   - `<Component prop={value} />` → `React.createElement(Component, { prop: value })`

7. **ES6 Object Methods** → Function properties
   - `method() { }` → `method: function() { }`

## Testing Recommendations

1. Test all components that were modified in the Tetris game interface
2. Test Solana wallet connection with WalletMultiButton
3. Test score submission modal
4. Test leaderboard display and refresh
5. Test game state persistence (componentDidMount logic)

## Build & Run

The project should now compile with Babel without ES6 syntax errors:
```bash
npm start
npm run build
```
