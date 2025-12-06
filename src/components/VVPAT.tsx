import { useEffect } from 'react';
import './VVPAT.css';

interface Candidate {
  id: number;
  name: string;
  party: string;
  image: string;
  symbol: string;
}

interface VVPATProps {
  candidate: Candidate | null;
  onComplete?: () => void;
}

const VVPAT = ({ candidate, onComplete }: VVPATProps) => {
  // Show animation when candidate is provided
  useEffect(() => {
    if (candidate) {
      const timer = setTimeout(() => {
        onComplete?.();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [candidate, onComplete]);

  if (!candidate) {
    return null;
  }

  return (
    <div className="vvpat-container">
      <div className="vvpat-wrapper">
        <img
          src="/vvpat-machine.svg"
          alt="VVPAT Machine"
          className="vvpat-image"
        />
        <div className="voter-details-container">
          <h2>{candidate.name}</h2>
          <h2>{candidate.party}</h2>
          {candidate.image && (
            <img
              src={candidate.image}
              alt={candidate.name}
              className="candidate-image-confirmation"
            />
          )}
          {candidate.symbol && (
            <img
              src={candidate.symbol}
              alt={`${candidate.party} symbol`}
              className="candidate-image-confirmation"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default VVPAT;
