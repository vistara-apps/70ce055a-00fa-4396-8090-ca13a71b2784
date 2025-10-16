# EventBadge - Verifiable Attendance Badges on Base

A Next.js Base Mini App that allows users to mint free, verifiable digital badges (NFTs) when attending events or streams, enhancing onchain identity and fostering community engagement.

## Features

- 🎫 **Verifiable Event Badge Minting** - Mint unique, non-transferable NFTs to confirm participation
- 👤 **Farcaster Profile Integration** - Automatically links badges to your Farcaster profile
- 🖼️ **Frame-based Interactive Minting** - Mint badges directly within Farcaster Frames
- 🎮 **Gamified Community Rituals** - Collect badges to unlock perks and achievements

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (L2 on Ethereum)
- **Wallet Integration**: OnchainKit, Coinbase Wallet
- **Social Integration**: Farcaster Mini App SDK
- **Styling**: Tailwind CSS with Coinbase theme
- **Type Safety**: TypeScript

## Getting Started

1. **Install dependencies**:
```bash
npm install
```

2. **Set up environment variables**:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your OnchainKit API key from [Coinbase Developer Platform](https://portal.cdp.coinbase.com/).

3. **Run the development server**:
```bash
npm run dev
```

4. **Open your browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
eventbadge-miniapp/
├── app/
│   ├── components/
│   │   ├── Providers.tsx          # OnchainKit & React Query providers
│   │   ├── ConnectWallet.tsx      # Wallet connection component
│   │   ├── EventCard.tsx          # Event display card
│   │   ├── BadgeCollection.tsx    # User's badge collection
│   │   └── MintBadgeModal.tsx     # Badge minting modal
│   ├── layout.tsx                 # Root layout with metadata
│   ├── page.tsx                   # Main app page
│   └── globals.css                # Global styles with Coinbase theme
├── .well-known/
│   └── farcaster.json             # Farcaster Mini App manifest
└── public/                        # Static assets
```

## Key Components

### ConnectWallet
Handles wallet connection using OnchainKit's wallet components.

### EventCard
Displays event information with mint eligibility status and minting action.

### MintBadgeModal
Interactive modal for minting badges with transaction status tracking.

### BadgeCollection
Displays user's collected badges with sharing capabilities.

## Farcaster Integration

The app includes a Farcaster manifest at `.well-known/farcaster.json` that enables:
- Mini App discovery in Base App
- Frame-based interactions
- Social sharing capabilities
- Notification support

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Update Manifest

After deployment, update `.well-known/farcaster.json` with your production URLs:
- `homeUrl`: Your deployed app URL
- `webhookUrl`: Your webhook endpoint
- `iconUrl`, `splashImageUrl`, etc.: Your hosted assets

## Smart Contract Integration

To enable actual badge minting, you'll need to:

1. Deploy an ERC-721 contract on Base
2. Add the contract address to `.env.local`
3. Implement the minting logic in `MintBadgeModal.tsx`
4. Set up a Paymaster for gas sponsorship

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own Base Mini Apps!

## Resources

- [Base Documentation](https://docs.base.org)
- [OnchainKit Documentation](https://onchainkit.xyz)
- [Farcaster Mini Apps](https://miniapps.farcaster.xyz)
- [Base Mini Apps Guide](https://docs.base.org/base-app/build-with-minikit)
