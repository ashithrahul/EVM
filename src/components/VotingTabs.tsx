import './VotingTabs.css';

interface VotingTabsProps {
  activeTab: 'ward' | 'block' | 'district';
  onTabChange: (tab: 'ward' | 'block' | 'district') => void;
}

const VotingTabs = ({ activeTab, onTabChange }: VotingTabsProps) => {
  return (
    <div className="voting-tabs">
      <button
        className={`voting-tabs-button ward ${activeTab === 'ward' ? 'active' : ''}`}
        onClick={() => onTabChange('ward')}
      >
        Ward
      </button>
      <button
        className={`voting-tabs-button block ${activeTab === 'block' ? 'active' : ''}`}
        onClick={() => onTabChange('block')}
      >
        Block
      </button>
      <button
        className={`voting-tabs-button district ${activeTab === 'district' ? 'active' : ''}`}
        onClick={() => onTabChange('district')}
      >
        District
      </button>
    </div>
  );
};

export default VotingTabs;
