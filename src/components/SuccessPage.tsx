import { useState } from 'react';
import './SuccessPage.css';

interface SuccessPageProps {
  candidateName: string;
  candidateImage?: string;
  candidateSymbol?: string;
  candidateParty: string;
  onVoteAgain?: () => void;
}

const SuccessPage = ({
  candidateName,
  candidateImage,
  candidateSymbol,
  candidateParty,
  onVoteAgain,
}: SuccessPageProps) => {
  const [showSuccess, setShowSuccess] = useState(true);

  const handleVoteAgain = () => {
    setShowSuccess(false);
    onVoteAgain?.();
  };

  return (
    <div className={`success-frame ${!showSuccess ? 'slide-up' : ''}`}>
      <div className="vote-confirm-page">
        <img
          src="/decoration.svg"
          alt="Decoration"
          className="decoration-image"
        />
        <img
          src="/decoration-blur.svg"
          alt="Decoration Blur"
          className="decoration-blur-image"
        />

        <div className="malayalam-heading-container">
          <img
            src="/malayalam-heading.svg"
            alt="Success Heading"
            className="malayalam-heading-image"
          />
        </div>

        <div className="success-message">
          <img src="/success-icon.svg" alt="Success" />
          <h2 className="success-head">Voted Successfully!</h2>
          <p className="success-sub-head">Your vote has been recorded</p>
        </div>

        <div className="candidate-image-details">
          <div className="candidate-image-details-data">
            <div className="voted-btn">
              <img src="/check-icon.svg" alt="Voted" width="16" />
              <span>Voted</span>
            </div>
            <h3 className="candidate-image-details-head">{candidateName}</h3>
            <p className="candidate-image-details-body">{candidateParty}</p>
            <div className="image-div">
              {candidateImage && (
                <img
                  src={candidateImage}
                  alt={candidateName}
                  className="candidate-image-details"
                />
              )}
              {candidateSymbol && (
                <img
                  src={candidateSymbol}
                  alt={candidateParty}
                  className="candidate-image-details"
                />
              )}
            </div>
          </div>
          <img src="/evm-icon.svg" alt="EVM" className="voter-evm-icon" />
        </div>

        {onVoteAgain && (
          <button className="vote-again" onClick={handleVoteAgain}>
            Vote Again
          </button>
        )}
      </div>
    </div>
  );
};

export default SuccessPage;
