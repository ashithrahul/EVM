# Component Interaction Flow

## 🔄 How Components Work Together

```
┌─────────────────────────────────────────────────────┐
│                      App.tsx                         │
│  (Main application logic & state management)         │
│                                                       │
│  State:                                               │
│  - activeTab: 'ward' | 'block' | 'district'          │
│  - selectedCandidate: Candidate | null               │
│  - showVVPAT: boolean                                │
│  - showSuccess: boolean                              │
│  - votedCandidate: Candidate | null                  │
└──────────────────┬────────────────────────────────────┘
                   │
         ┌─────────┴──────────┬──────────────┐
         │                    │              │
         ▼                    ▼              ▼
┌────────────────┐  ┌─────────────────┐  ┌─────────────┐
│  VotingTabs    │  │   EVMachine     │  │   VVPAT     │
│                │  │                 │  │             │
│ [Ward] [Block] │  │  ┌───┬─────┬──┐│  │  ┌────────┐ │
│  [District]    │  │  │#1│Name │[V]││  │  │Slip    │ │
│                │  │  │#2│Name │[V]││  │  │Scrolls │ │
│  Props:        │  │  │#3│Name │[V]││  │  │Down    │ │
│  - activeTab   │  │  └───┴─────┴──┘│  │  └────────┘ │
│  - onTabChange │  │                 │  │             │
│                │  │  Props:         │  │  Props:     │
└────────────────┘  │  - candidates   │  │  - candidate│
                    │  - title        │  │  - onComplete
                    │  - type         │  └─────────────┘
                    │  - onVote       │
                    └─────────────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  SuccessPage    │
                    │                 │
                    │  ✓ Vote Success │
                    │  [Candidate]    │
                    │  [Photo/Symbol] │
                    │  [Vote Again]   │
                    │                 │
                    │  Props:         │
                    │  - candidateName│
                    │  - candidateImg │
                    │  - candidateSym │
                    │  - party        │
                    │  - onVoteAgain  │
                    └─────────────────┘
```

## 🔀 User Journey Flow

```
START
  │
  ├─► Select Tab (Ward/Block/District)
  │     │
  │     ├─► VotingTabs updates activeTab
  │     │
  │     └─► App changes EVMachine candidates
  │
  ├─► Click Vote Button
  │     │
  │     ├─► EVMachine shows blinking LED (3 sec)
  │     │
  │     ├─► EVMachine calls onVote(candidate)
  │     │
  │     └─► App sets selectedCandidate
  │
  ├─► VVPAT Animation (5 sec)
  │     │
  │     ├─► Shows candidate details on slip
  │     │
  │     ├─► Scrolls from top to bottom
  │     │
  │     └─► Calls onComplete()
  │
  ├─► Success Page
  │     │
  │     ├─► Shows vote confirmation
  │     │
  │     ├─► Displays candidate details
  │     │
  │     └─► [Vote Again] button available
  │
  └─► Vote Again?
        ├─► Yes → Reset state, go to START
        └─► No  → Stay on Success Page
```

## 📊 State Management Flow

```
┌──────────────────────────────────────────────┐
│            App.tsx State Flow                 │
└──────────────────────────────────────────────┘

1. INITIAL STATE
   ├─ activeTab: 'ward'
   ├─ selectedCandidate: null
   ├─ showVVPAT: false
   ├─ showSuccess: false
   └─ votedCandidate: null

2. TAB SELECTED
   └─ activeTab: 'block' (example)
      └─► EVMachine updates with block candidates

3. VOTE CLICKED
   ├─ selectedCandidate: Candidate { id: 2, ... }
   └─► EVMachine shows blinking LED

4. AFTER 3 SECONDS
   └─ showVVPAT: true
      └─► VVPAT component mounts & animates

5. AFTER 5 SECONDS (VVPAT complete)
   ├─ showVVPAT: false
   ├─ votedCandidate: selectedCandidate
   └─ showSuccess: true
      └─► SuccessPage component mounts

6. VOTE AGAIN CLICKED
   ├─ showSuccess: false
   ├─ votedCandidate: null
   └─ selectedCandidate: null
      └─► Back to INITIAL STATE
```

## 🎨 CSS Architecture

```
┌─────────────────────────────────────────┐
│          index.css                       │
│  (Global styles, resets, typography)     │
└─────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┬─────────────────┐
        ▼                       ▼                 ▼
┌──────────────┐      ┌──────────────────┐  ┌─────────────┐
│   App.css    │      │  Component CSS    │  │ Animations  │
│              │      │                   │  │             │
│ - Layout     │      │ - EVMachine.css   │  │ - blink     │
│ - Container  │      │ - VVPAT.css       │  │ - scrollSlip│
│ - Base       │      │ - SuccessPage.css │  │ - slide-up  │
└──────────────┘      │ - VotingTabs.css  │  └─────────────┘
                      │                   │
                      │ Each contains:    │
                      │ - Layout          │
                      │ - Colors/Themes   │
                      │ - Responsive      │
                      │ - States          │
                      └───────────────────┘
```

## 🎯 Data Flow

```
┌──────────────────────────────────────────────────┐
│           Candidate Data Structure                │
│                                                   │
│   interface Candidate {                           │
│     id: number;          // Unique identifier     │
│     name: string;        // Candidate name        │
│     party: string;       // Party name            │
│     image: string;       // Photo URL             │
│     symbol: string;      // Party symbol URL      │
│   }                                               │
└──────────────────────────────────────────────────┘
                         │
         ┌───────────────┴───────────────┐
         ▼                               ▼
┌──────────────────┐          ┌──────────────────┐
│  wardCandidates  │          │ blockCandidates   │
│  [Candidate[]]   │          │  [Candidate[]]    │
└──────────────────┘          └──────────────────┘
         │                               │
         └───────────┬───────────────────┘
                     ▼
         ┌───────────────────────┐
         │   getCandidates()     │
         │   Returns active      │
         │   candidates based    │
         │   on activeTab        │
         └───────────────────────┘
                     │
         ┌───────────┴───────────┐
         ▼                       ▼
    EVMachine              Success Page
    displays               shows selected
    list                   candidate
```

## ⚡ Event Flow

```
User Action          Component           State Update         Visual Feedback
────────────────────────────────────────────────────────────────────────────

1. Click Tab    →   VotingTabs    →   activeTab='block'  →  Tab highlighted
                                                             Candidates change

2. Click Vote   →   EVMachine     →   selectedCandidate  →  Red LED blinks
                                       = Candidate {...}      Button disabled

3. (3 seconds)  →   Auto-trigger  →   showVVPAT=true     →  VVPAT appears

4. (5 seconds)  →   VVPAT         →   showVVPAT=false    →  VVPAT disappears
                    onComplete()       showSuccess=true       Success appears

5. Click Vote   →   SuccessPage   →   showSuccess=false  →  Back to voting
   Again                                Reset all states       screen
```

## 🎭 Component Props Interface

```typescript
// VotingTabs
interface VotingTabsProps {
  activeTab: 'ward' | 'block' | 'district';
  onTabChange: (tab: 'ward' | 'block' | 'district') => void;
}

// EVMachine
interface EVMachineProps {
  candidates: Candidate[];
  title: string;
  type?: 'ward' | 'block' | 'district';
  onVote?: (candidate: Candidate) => void;
}

// VVPAT
interface VVPATProps {
  candidate: Candidate | null;
  onComplete?: () => void;
}

// SuccessPage
interface SuccessPageProps {
  candidateName: string;
  candidateImage?: string;
  candidateSymbol?: string;
  candidateParty: string;
  onVoteAgain?: () => void;
}
```

---

**This visual guide helps understand:**
- 🔄 Component relationships
- 📊 State management
- 🎨 Styling architecture
- ⚡ Event handling
- 🎯 Data flow
