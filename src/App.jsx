import { useState } from 'react';
import UserCard from './components/UserCard';
import PrizePool from './components/PrizePool';
import GameControls from './components/GameControls';
import './App.css';

const App = () => {

  // ─── State ────────────────────────────────────────────────────────────────
  const [allValues, setValues] = useState({
    boot      : 0,
    user1     : 200,
    user2     : 300,
    user3     : 500,
    userInput1: '',
    userInput2: '',
    userInput3: '',
    randomNumber: 0,
  });

  // 'idle' | 'playing' | 'result'
  const [phase, setPhase]               = useState('idle');
  const [winner, setWinner]             = useState(null);   // null | 1 | 2 | 3 | 'none'
  const [resultMessage, setResultMessage] = useState(null); // { text, type }

  // ─── Helpers ──────────────────────────────────────────────────────────────

  const handleInputChange = (userId, value) => {
    setValues(prev => ({ ...prev, [`userInput${userId}`]: value }));
  };

  // ─── Game Logic ───────────────────────────────────────────────────────────

  const startGame = () => {
    if (allValues.user1 < 100 || allValues.user2 < 100 || allValues.user3 < 100) {
      setResultMessage({ text: '⚠️ A player has insufficient balance (need ₹100)!', type: 'info' });
      return;
    }

    setValues(prev => ({
      ...prev,
      randomNumber : Math.ceil(Math.random() * 10),
      user1        : prev.user1 - 100,
      user2        : prev.user2 - 100,
      user3        : prev.user3 - 100,
      boot         : 300,
      userInput1   : '',
      userInput2   : '',
      userInput3   : '',
    }));

    setPhase('playing');
    setWinner(null);
    setResultMessage(null);
  };

  const getResult = () => {
    const rn = allValues.randomNumber;
    const u1 = parseInt(allValues.userInput1);
    const u2 = parseInt(allValues.userInput2);
    const u3 = parseInt(allValues.userInput3);

    if (u1 === rn) {
      setValues(prev => ({
        ...prev,
        user1 : prev.user1 + prev.boot,
        boot  : 0,
      }));
      setWinner(1);
      setResultMessage({ text: `🏆 User 1 guessed it! Wins ₹300!`, type: 'win' });

    } else if (u2 === rn) {
      setValues(prev => ({
        ...prev,
        user2 : prev.user2 + prev.boot,
        boot  : 0,
      }));
      setWinner(2);
      setResultMessage({ text: `🏆 User 2 guessed it! Wins ₹300!`, type: 'win' });

    } else if (u3 === rn) {
      setValues(prev => ({
        ...prev,
        user3 : prev.user3 + prev.boot,
        boot  : 0,
      }));
      setWinner(3);
      setResultMessage({ text: `🏆 User 3 guessed it! Wins ₹300!`, type: 'win' });

    } else {
      setValues(prev => ({ ...prev, boot: 0 }));
      setWinner('none');
      setResultMessage({ text: `❌ No one guessed right! ₹300 is lost!`, type: 'lose' });
    }

    setPhase('result');
  };

  const resetGame = () => {
    setValues({
      boot      : 0,
      user1     : 200,
      user2     : 300,
      user3     : 500,
      userInput1: '',
      userInput2: '',
      userInput3: '',
      randomNumber: 0,
    });
    setPhase('idle');
    setWinner(null);
    setResultMessage(null);
  };

  // ─── Render ───────────────────────────────────────────────────────────────

  const users = [
    { id: 1, name: 'USER 1', balance: allValues.user1, input: allValues.userInput1 },
    { id: 2, name: 'USER 2', balance: allValues.user2, input: allValues.userInput2 },
    { id: 3, name: 'USER 3', balance: allValues.user3, input: allValues.userInput3 },
  ];

  return (
    <div className="app-wrapper">

      {/* Background orbs */}
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />

      <div className="app-container">

        {/* ── Title ── */}
        <h1 className="game-title">
          <span className="title-guess">Guess</span>
          <span className="title-the"> The </span>
          <span className="title-number">Number</span>
        </h1>
        <p className="game-subtitle">Pick a number from 1 to 10</p>

        {/* ── Prize Pool ── */}
        <PrizePool
          boot={allValues.boot}
          randomNumber={allValues.randomNumber}
          phase={phase}
        />

        {/* ── User Cards ── */}
        <div className="users-row">
          {users.map(user => (
            <UserCard
              key={user.id}
              userId={user.id}
              userName={user.name}
              balance={user.balance}
              userInput={user.input}
              onInputChange={handleInputChange}
              phase={phase}
              isWinner={winner === user.id}
            />
          ))}
        </div>

        {/* ── Buttons & Result ── */}
        <GameControls
          phase={phase}
          onStartGame={startGame}
          onGetResult={getResult}
          onReset={resetGame}
          resultMessage={resultMessage}
        />

      </div>
    </div>
  );
};

export default App;
