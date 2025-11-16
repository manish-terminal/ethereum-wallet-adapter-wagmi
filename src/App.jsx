// React imports
import { useState } from 'react'
import './App.css'

// Wagmi imports
import {
  createConfig,
  http,
  useAccount,
  useConnect,
  useDisconnect,
  useSendTransaction,
  WagmiProvider,
} from 'wagmi'
import { mainnet } from 'wagmi/chains'
import { injected } from 'wagmi/connectors'
import { useBalance } from 'wagmi'

// React Query imports
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// ============= Configuration =============
const config = createConfig({
  chains: [mainnet],
  connectors: [injected()],
  transports: {
    [mainnet.id]: http('https://ethereum.publicnode.com'),
  },
})

const queryClient = new QueryClient()

// ============= Main App Component =============
function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <div className="app-container">
          <WalletConnector />
          <WalletDisconnect />
          <WalletBalance />
          <EthSend />
        </div>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

// ============= Wallet Components =============
function WalletConnector() {
  const { connectors, connect } = useConnect()

  return (
    <div className="component">
      <h2>Connect Wallet</h2>
      {connectors.map((connector) => (
        <button
          key={connector.uid}
          onClick={() => connect({ connector })}
          className="btn-connect"
        >
          {connector.name}
        </button>
      ))}
    </div>
  )
}

function WalletDisconnect() {
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()

  if (isConnected) {
    return (
      <div className="component">
        <p>Connected: {address}</p>
        <button onClick={disconnect} className="btn-disconnect">
          Disconnect
        </button>
      </div>
    )
  }
}

function WalletBalance() {
  const { address, isConnected } = useAccount()
  const balance = useBalance({
    address: '0xdadB0d80178819F2319190D340ce9A924f783711',
  })

  if (!isConnected) {
    return null
  }

  return (
    <div className="component">
      <h2>Balance</h2>
      <p>{balance.data?.formatted} ETH</p>
    </div>
  )
}

function EthSend() {
  return (
    <div className="component">
      <h2>Send ETH</h2>
      <input type="text" placeholder="Address" className="input" />
      <button className="btn-send">Send 0.1 ETH</button>
    </div>
  )
}
export default App
