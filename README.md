# 🏪 Warung Loyalty Token UI

A modern Next.js web application for interacting with the Warung Loyalty Token smart contract on the Stacks blockchain.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🎯 Features

### 🔐 Wallet Integration
- **Stacks Connect**: Seamless wallet connection with popular Stacks wallets
- **Network Support**: Switch between Mainnet and Testnet
- **Session Management**: Persistent wallet sessions

### 📊 Token Management
- **Real-time Dashboard**: Live token balance and statistics
- **Token Operations**: Mint, Transfer, and Burn functionality
- **Transaction History**: Complete transaction tracking
- **SIP-010 Compliance**: Full standard implementation

### 🎨 User Experience
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark/Light Mode**: Automatic theme detection
- **Loading States**: Smooth loading animations
- **Error Handling**: User-friendly error messages
- **Accessibility**: WCAG 2.1 AA compliant

## 🏗️ Architecture

### Component Structure
```
src/
├── contexts/
│   └── WalletContext.tsx      # Global wallet state
├── hooks/
│   └── useWarungToken.ts      # Contract interaction logic
├── components/
│   ├── WalletConnect.tsx      # Wallet connection UI
│   ├── TokenDashboard.tsx     # Token overview
│   ├── TokenActions.tsx       # Mint/Transfer/Burn forms
│   ├── TransactionHistory.tsx # Transaction list
│   └── ContractInfo.tsx       # Contract details
├── config/
│   └── contracts.ts           # Contract configuration
└── app/
    ├── layout.tsx             # App layout
    ├── page.tsx               # Main page
    └── globals.css            # Global styles
```

### Key Technologies
- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Stacks Connect**: Wallet integration
- **Stacks Transactions**: Blockchain interaction

## 🔧 Contract Configuration

The app is configured to work with your deployed contract:

```typescript
const CONTRACT_CONFIG = {
  testnet: {
    address: 'ST3M6R2V839TT2JKDXWT8W8869VFZB3G9WS529TVA',
    name: 'warung-loyalty-token-v2',
    fullId: 'ST3M6R2V839TT2JKDXWT8W8869VFZB3G9WS529TVA.warung-loyalty-token-v2'
  }
};
```

## 🎮 How to Use

### For Shop Owners
1. **Connect Wallet**: Connect your Stacks wallet
2. **Mint Tokens**: Create loyalty tokens for customers
3. **Monitor Supply**: Track total token distribution
4. **Manage Burns**: Remove tokens from circulation

### For Customers
1. **Connect Wallet**: Connect your Stacks wallet
2. **View Balance**: See your loyalty token balance
3. **Transfer Tokens**: Send tokens to other users
4. **Burn for Rewards**: Redeem tokens for shop rewards

## 🔒 Security Features

- **Environment Variables**: Secure configuration management
- **Input Validation**: All forms validate user input
- **Error Boundaries**: Graceful error handling
- **Transaction Verification**: Proper transaction signing

## 🌐 Network Support

### Testnet (Current)
- **Contract**: `ST3M6R2V839TT2JKDXWT8W8869VFZB3G9WS529TVA.warung-loyalty-token-v2`
- **Explorer**: https://explorer.stacks.co/?chain=testnet
- **API**: https://api.testnet.hiro.so

### Mainnet (Ready for deployment)
- **Contract**: (To be deployed)
- **Explorer**: https://explorer.stacks.co
- **API**: https://api.hiro.so

## 📱 Screenshots

### Desktop View
- Clean, modern interface with card-based layout
- Tabbed token operations (Mint, Transfer, Burn)
- Real-time transaction history
- Contract information panel

### Mobile View
- Responsive design optimized for mobile
- Touch-friendly buttons and forms
- Collapsible navigation
- Swipe-friendly transaction list

## 🛠️ Development

### Available Scripts
- `npm run dev`: Start development server with hot reload
- `npm run build`: Create production build
- `npm run start`: Start production server
- `npm run lint`: Run ESLint for code quality

### Environment Variables
Create `.env.local` for local development:
```bash
# Optional: Custom contract configuration
NEXT_PUBLIC_CONTRACT_ADDRESS=ST3M6R2V839TT2JKDXWT8W8869VFZB3G9WS529TVA
NEXT_PUBLIC_CONTRACT_NAME=warung-loyalty-token-v2
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Deploy to Vercel
npx vercel

# Or connect your GitHub repository
# https://vercel.com/new
```

### Other Platforms
- **Netlify**: Deploy via GitHub integration
- **Railway**: `railway deploy`
- **Docker**: Use included Dockerfile

## 🔗 Links

- **Smart Contract**: [View on Explorer](https://explorer.stacks.co/?chain=testnet/address/ST3M6R2V839TT2JKDXWT8W8869VFZB3G9WS529TVA)
- **Stacks Documentation**: https://docs.stacks.co
- **SIP-010 Standard**: https://github.com/stacksgov/sips/blob/main/sips/sip-010/sip-010-fungible-token-standard.md
- **Next.js Documentation**: https://nextjs.org/docs

## 📞 Support

For questions or issues:
1. Check the console for error messages
2. Verify wallet connection
3. Ensure you're on the correct network (Testnet)
4. Check contract deployment status

---

Built with ❤️ for the Stacks ecosystem