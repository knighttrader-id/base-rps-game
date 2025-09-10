# RPS Game Smart Contract

Solidity smart contract for the Rock Paper Scissors game with NFT rewards.

## Overview

The smart contract implements a Rock Paper Scissors game where two players can compete against each other. The winner of the game receives an NFT as a reward.

## Features

- Create and join game rooms
- Submit moves (Rock, Paper, or Scissors)
- Automatic winner determination
- NFT reward minting for winners
- Game state management

## Contract Details

### State Variables

- `owner`: Contract owner address
- `gameCounter`: Counter for game IDs
- `games`: Mapping of game ID to Game struct
- `_tokenIds`: Counter for NFT token IDs

### Enums

- `Move`: None, Rock, Paper, Scissors
- `GameStatus`: Waiting, Ongoing, Finished

### Structs

- `Game`: Contains game state including players, moves, status, and winner

### Events

- `GameCreated`: Emitted when a new game is created
- `GameJoined`: Emitted when a player joins a game
- `MoveSubmitted`: Emitted when a player submits their move
- `GameFinished`: Emitted when a game is finished with the winner
- `NFTRedeemed`: Emitted when a winner claims their NFT
- `OwnershipTransferred`: Emitted when ownership is transferred

### Functions

#### Public Functions

- `createGame()`: Creates a new game room
- `joinGame(uint256 gameId)`: Joins an existing game
- `submitMove(uint256 gameId, Move move)`: Submits a player's move
- `redeemVictoryNFT(uint256 gameId, string memory tokenURI)`: Claims NFT reward for winning
- `getGame(uint256 gameId)`: Returns game details

#### Internal Functions

- `_determineWinner(uint256 gameId)`: Determines the winner of a game

#### Owner Functions

- `transferOwnership(address newOwner)`: Transfers contract ownership

### Error Handling

- `OnlyOwner`: Only the contract owner can call certain functions
- `InvalidGame`: Game ID does not exist
- `InvalidMove`: Invalid move submitted
- `NotYourTurn`: Player trying to play when it's not their turn
- `GameFull`: Game already has two players
- `GameNotOngoing`: Game is not in progress
- `NotWinner`: Player is not the winner of the game

## Deployment

The contract is deployed using Foundry. Check the `script/` directory for deployment scripts.

## Dependencies

- OpenZeppelin Contracts:
  - `ERC721URIStorage` for NFT functionality

## License

MIT
