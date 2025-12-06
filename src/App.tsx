import { useState, useCallback } from 'react';
import EVMachine from './components/EVMachine';
import SuccessPage from './components/SuccessPage';
import VotingTabs from './components/VotingTabs';
import './App.css';

interface Candidate {
  id: number;
  name: string;
  party: string;
  image: string;
  symbol: string;
}

function App() {
  const [activeTab, setActiveTab] = useState<'ward' | 'block' | 'district'>('ward');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [votedCandidate, setVotedCandidate] = useState<Candidate | null>(null);
  const [votingKey, setVotingKey] = useState(0);

  // Sample candidates data - Replace with actual candidate photos and party symbols
  const wardCandidates: Candidate[] = [
    {
      id: 1,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
    {
      id: 2,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
    {
      id: 3,
      name: 'സുധിനി രാജീവൻ',
      party: 'INC',
      image: '/assets/image.png',
      symbol: '/assets/Hand_INC.svg',
    },
    {
      id: 4,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
    {
      id: 5,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
    {
      id: 6,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
  ];

  const blockCandidates: Candidate[] = [
    {
      id: 7,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
    {
      id: 8,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
    {
      id: 9,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
    {
      id: 10,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
    {
      id: 11,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
    {
      id: 12,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
  ];

  const districtCandidates: Candidate[] = [
    {
      id: 13,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
    {
      id: 15,
      name: 'ഷീജ ടീച്ചർ ',
      party: 'UDF',
      image: '/assets/candidate-placeholder.svg',
      symbol: '/assets/Hand_INC.svg',
    },
    {
      id: 14,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
    {
      id: 16,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
    {
      id: 17,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
    {
      id: 18,
      name: '',
      party: '',
      image: '',
      symbol: '',
    },
  ];

  const getCandidates = () => {
    switch (activeTab) {
      case 'ward':
        return wardCandidates;
      case 'block':
        return blockCandidates;
      case 'district':
        return districtCandidates;
      default:
        return wardCandidates;
    }
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'ward':
        return 'Ward Election';
      case 'block':
        return 'Block Election';
      case 'district':
        return 'District Election';
      default:
        return 'Election';
    }
  };

  // Monitor when a candidate is selected to show success page
  const handleCandidateSelected = useCallback((candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setTimeout(() => {
      setVotedCandidate(candidate);
      setShowSuccess(true);
    }, 3000); // Show success after vote animation
  }, []);

  const handleVoteAgain = () => {
    setShowSuccess(false);
    setVotedCandidate(null);
    setSelectedCandidate(null);
    setVotingKey(prev => prev + 1); // Force EVMachine to reset
  };

  return (
    <>
      <VotingTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <EVMachine
        key={votingKey}
        candidates={getCandidates()}
        title={getTitle()}
        type={activeTab}
        onVote={handleCandidateSelected}
      />
      {showSuccess && votedCandidate && (
        <SuccessPage
          candidateName={votedCandidate.name}
          candidateImage={votedCandidate.image}
          candidateSymbol={votedCandidate.symbol}
          candidateParty={votedCandidate.party}
          onVoteAgain={handleVoteAgain}
        />
      )}
    </>
  );
}

export default App;
