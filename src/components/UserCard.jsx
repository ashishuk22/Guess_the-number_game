import './UserCard.css';

const UserCard = ({ userId, userName, balance, userInput, onInputChange, phase, isWinner }) => {

  const getCardClass = () => {
    if (phase === 'result') {
      if (isWinner) return 'user-card winner';
      return 'user-card loser';
    }
    return 'user-card';
  };

  return (
    <div className={getCardClass()}>
      {phase === 'result' && isWinner && (
        <div className="winner-crown">👑</div>
      )}

      <div className="avatar">
        {userName.charAt(0)}
      </div>

      <input
        className="guess-input"
        type="number"
        min="1"
        max="10"
        placeholder="?"
        value={userInput}
        disabled={phase !== 'playing'}
        onChange={(e) => onInputChange(userId, e.target.value)}
      />

      <h3 className="user-name">{userName}</h3>

      <div className="balance-box">
        <span className="bal-label">Balance</span>
        <span className="bal-amount">₹ {balance}</span>
      </div>

      {phase === 'playing' && (
        <div className="entered-guess">
          {userInput ? `Guess: ${userInput}` : 'Enter guess above'}
        </div>
      )}
    </div>
  );
};

export default UserCard;