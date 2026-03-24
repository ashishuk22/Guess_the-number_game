import './PrizePool.css';

const PrizePool = ({ boot, randomNumber, phase }) => {
  return (
    <div className="prize-pool-wrapper">
      <div className="prize-label">🏆 Prize Pool</div>
      <div className={`prize-amount ${boot > 0 ? 'active' : ''}`}>
        ₹ {boot}
      </div>

      {phase === 'result' && (
        <div className="revealed-number">
          The number was &nbsp;<strong>{randomNumber}</strong>
        </div>
      )}

      {phase === 'playing' && (
        <div className="playing-hint">Enter your guesses below!</div>
      )}

      {phase === 'idle' && (
        <div className="playing-hint">Press Start Game to begin</div>
      )}
    </div>
  );
};

export default PrizePool;