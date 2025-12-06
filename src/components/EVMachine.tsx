import { useState, useEffect } from 'react';
import './EVMachine.css';

// Web Audio API beep sound
const playBeepSound = () => {
  try {
    const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Set frequency for a continuous beep
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    // Set constant volume for 2 seconds
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime + 2);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 2.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 2.1);
  } catch {
    console.log('Audio not supported');
  }
};

interface Candidate {
  id: number;
  name: string;
  party: string;
  image: string;
  symbol: string;
}

interface EVMachineProps {
  candidates: Candidate[];
  title: string;
  type?: 'ward' | 'block' | 'district';
  onVote?: (candidate: Candidate) => void;
}

const EVMachine = ({ candidates, title, type = 'ward', onVote }: EVMachineProps) => {
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null);
  const [blinkingLight, setBlinkingLight] = useState<number | null>(null);
  const [isVoted, setIsVoted] = useState(false);

  const handleVote = (candidateId: number) => {
    if (!isVoted) {
      const candidate = candidates.find((c) => c.id === candidateId);
      if (candidate) {
        // Play beep sound
        playBeepSound();
        
        setBlinkingLight(candidateId);
        setSelectedCandidate(candidateId);
        // Auto-confirm vote after animation
        setTimeout(() => {
          setIsVoted(true);
          onVote?.(candidate);
        }, 1000);
      }
    }
  };

  useEffect(() => {
    if (blinkingLight !== null) {
      const timer = setTimeout(() => {
        setBlinkingLight(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [blinkingLight]);

  const getWrapperClass = () => {
    return `evm-wrapper ${type ? `tab-${type}` : ''}`;
  };

  return (
    <div className={getWrapperClass()}>
      <div className="evm-top-section-wrap">
        <div className="evm-top-head">
          <div className="ready-status">
            <span className="ready-text">Ready</span>
            <div className={`status-indicator ${isVoted ? 'busy' : 'ready'}`}></div>
          </div>
          <div className="ballot-unit">
            <span className="ballot-text">Ballot Unit</span>
            <span className="unit-number">1</span>
          </div>
        </div>
      </div>

      <div className="voting-machine-wrap">
        <table className="vote-table">
          <tbody>
            <tr>
              <td>Sl No</td>
              <td>Candidate Details</td>
              <td>Action</td>
            </tr>
            {candidates.map((candidate, index) => (
              <tr key={candidate.id}>
                <td>{index + 1}</td>
                <td>
                  <div className="candidate-detail-wrap">
                    <div className="candidate-name">{candidate.name}</div>
                    <div className="image-symbol-container">
                      {candidate.symbol && (
                        <img
                          src={candidate.symbol}
                          alt={`${candidate.party} symbol`}
                          className="candidate-image candidate-image-evm"
                        />
                      )}
                    </div>
                  </div>
                </td>
                <td className="voting-area-wrap">
                  <div
                    className={`red-blink-light ${
                      blinkingLight === candidate.id ? 'light-color-green' : ''
                    }`}
                  ></div>
                  <button
                    className="voting-press-button"
                    onClick={() => handleVote(candidate.id)}
                    disabled={isVoted || !candidate.name}
                  >
                    {isVoted && selectedCandidate === candidate.id ? 'Voted' : 'Vote'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EVMachine;
