import './GameControls.css';

const GameControls = ({ phase, onStartGame, onGetResult, onReset, resultMessage }) => {
  return (
    <div className="controls-wrapper">

      <div className="btn-row">
        <button
          className="game-btn btn-start"
          onClick={onStartGame}
          disabled={phase === 'playing'}
        >
          🎲 Start Game
        </button>

        <button
          className="game-btn btn-result"
          onClick={onGetResult}
          disabled={phase !== 'playing'}
        >
          ✅ Result
        </button>

        {phase === 'result' && (
          <button
            className="game-btn btn-reset"
            onClick={onReset}
          >
            🔄 Play Again
          </button>
        )}
      </div>

      {resultMessage && (
        <div className={`result-msg ${resultMessage.type}`}>
          {resultMessage.text}
        </div>
      )}

    </div>
  );
};

export default GameControls;