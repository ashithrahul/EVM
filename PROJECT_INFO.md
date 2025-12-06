# EVM Demo - Electronic Voting Machine

A complete clone of the Winward EVM (Electronic Voting Machine) demo application with VVPAT functionality.

## Features

- **Multi-Level Voting**: Support for Ward, Block, and District level elections
- **Electronic Voting Machine Interface**: Realistic EVM UI with voting buttons and indicator lights
- **VVPAT (Voter Verifiable Paper Audit Trail)**: Animated slip showing vote confirmation
- **Success Page**: Beautiful confirmation page after successful voting
- **Responsive Design**: Works on all device sizes
- **Tab-Based Navigation**: Easy switching between different election levels
- **Real-time Feedback**: Blinking lights and button states for better UX

## Components Structure

```
src/
├── components/
│   ├── EVMachine.tsx          # Main EVM interface component
│   ├── EVMachine.css          # EVM styling
│   ├── VVPAT.tsx              # VVPAT slip animation component
│   ├── VVPAT.css              # VVPAT styling
│   ├── SuccessPage.tsx        # Vote confirmation page
│   ├── SuccessPage.css        # Success page styling
│   ├── VotingTabs.tsx         # Tab navigation component
│   └── VotingTabs.css         # Tab navigation styling
├── App.tsx                     # Main application logic
├── App.css                     # Main app styling
└── main.tsx                    # Application entry point
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Required Assets

Place the following images in the `public` directory:

- `vvpat-machine.png` - VVPAT machine image
- `decoration.png` - Decorative element for success page
- `decoration-blur.png` - Blurred decorative element
- `malayalam-heading.png` - Success page heading
- `success-icon.png` - Success checkmark icon
- `check-icon.png` - Voted badge icon
- `evm-icon.png` - EVM icon for success page

## Candidate Data Structure

```typescript
interface Candidate {
  id: number;
  name: string;
  party: string;
  image: string;     // URL to candidate photo
  symbol: string;    // URL to party symbol
}
```

## Usage

1. Select the election level (Ward/Block/District) using the tabs
2. Click the "Vote" button next to your preferred candidate
3. Watch the blinking light indicator
4. VVPAT slip will animate showing your vote
5. Success page confirms your vote

## Customization

### Adding Candidates

Edit the candidate arrays in `App.tsx`:

```typescript
const wardCandidates: Candidate[] = [
  {
    id: 1,
    name: 'Your Candidate Name',
    party: 'Party Name',
    image: '/path/to/candidate/image.jpg',
    symbol: '/path/to/party/symbol.png',
  },
  // Add more candidates
];
```

### Changing Colors

Modify the CSS variables in component CSS files:
- Ward: Gray theme (`#d9d9d9`)
- Block: Pink theme (`#f8cad8`)
- District: Blue theme (`#ceddec`)

## Technology Stack

- **React** - UI library
- **TypeScript** - Type-safe development
- **Vite** - Build tool and dev server
- **CSS3** - Styling with animations

## Features Details

### EVM Machine
- Real-time button press feedback
- LED indicator lights (green status, red vote indicator)
- Disabled state after voting
- Clean tabular layout

### VVPAT Animation
- 5-second animated slip scroll
- Shows candidate details
- Automatic transition to success page

### Success Page
- Beautiful gradient background
- Decorative elements
- Vote confirmation details
- Option to vote again

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This is a demo/educational project.

## Notes

- No actual voting data is stored or transmitted
- All tracking and analytics have been removed
- This is a front-end only implementation
- Images should be replaced with actual candidate photos and party symbols
