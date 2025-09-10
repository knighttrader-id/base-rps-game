# RPS Game UI

Next.js frontend application for the Rock Paper Scissors game.

## Overview

The UI allows players to interact with the Rock Paper Scissors smart contract deployed on Base blockchain. Players can create or join game rooms, make moves, and claim NFT rewards for winning.

## Features

- Create new game rooms
- Join existing game rooms
- Make moves (Rock, Paper, Scissors, or Random)
- View game status and results
- Claim NFT rewards for winning
- Responsive design

## Tech Stack

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS for styling
- Wagmi for blockchain interactions
- Viem for Ethereum utilities
- Coinbase OnchainKit for transaction handling
- Shadcn/ui components

## Project Structure

```
app/
  ├── page.tsx          # Home page with create/join game options
  └── room/
      └── [id]/
          └── page.tsx  # Game room page
components/
  ├── ui/               # Shadcn/ui components
  └── header.tsx        # Header component
lib/
  ├── abis/             # Smart contract ABIs
  ├── helper.ts         # Helper functions
  └── token-address.ts  # Contract addresses
public/                 # Static assets
```

## Key Components

### Home Page (`app/page.tsx`)

- Create Game button to start a new game
- Join Game dialog to join an existing game by ID

### Game Room Page (`app/room/[id]/page.tsx`)

- Displays game status and player information
- Move selection interface (Rock, Paper, Scissors, Random)
- Submit Move button
- Victory NFT claim button for winners

### Helper Functions (`lib/helper.ts`)

- `getMoveName`: Converts move ID to human-readable name

### Contract Integration

- Uses Wagmi hooks for reading contract state
- Uses Coinbase OnchainKit for transaction handling
- Contract address configured in `lib/token-address.ts`
- ABI imported from `lib/abis/rps-abi.ts`

## Environment Variables

- `NEXT_PUBLIC_PINATA_CID`: CID for the NFT metadata on IPFS

## Getting Started

1. Install dependencies:
   ```bash
   yarn install
   ```

2. Run the development server:
   ```bash
   yarn dev
   ```

3. Build for production:
   ```bash
   yarn build
   ```

## Dependencies

- `next`: React framework
- `react`: UI library
- `react-dom`: React DOM renderer
- `wagmi`: Ethereum React hooks
- `viem`: Ethereum utility library
- `@coinbase/onchainkit`: Coinbase OnchainKit
- `tailwindcss`: CSS framework
- `@radix-ui/react-*`: UI primitives
- `class-variance-authority`: Component variance utility
- `clsx`: Class merging utility
- `tailwind-merge`: Tailwind class merging
- `lucide-react`: Icon library

## License

MIT
