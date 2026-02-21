import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ethers } from 'ethers';
import CivicPulseDAOJson from '@/lib/CivicPulseDAO.json';

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const CONTRACT_ABI = CivicPulseDAOJson.abi;

interface Web3ContextType {
    provider: ethers.BrowserProvider | null;
    signer: ethers.JsonRpcSigner | null;
    contract: ethers.Contract | null;
    account: string | null;
    isConnected: boolean;
    connectWallet: () => Promise<void>;
    error: string | null;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export const Web3Provider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
    const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
    const [contract, setContract] = useState<ethers.Contract | null>(null);
    const [account, setAccount] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Check if wallet is already connected
        checkConnection();

        // Listen for account changes
        if (window.ethereum) {
            window.ethereum.on('accountsChanged', handleAccountsChanged);
            window.ethereum.on('chainChanged', () => window.location.reload());
        }

        return () => {
            if (window.ethereum) {
                window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
            }
        };
    }, []);

    const handleAccountsChanged = async (accounts: string[]) => {
        if (accounts.length === 0) {
            setAccount(null);
            setSigner(null);
            setContract(null);
        } else if (accounts[0] !== account) {
            setAccount(accounts[0]);
            await setupWeb3();
        }
    };

    const checkConnection = async () => {
        if (window.ethereum) {
            try {
                const _provider = new ethers.BrowserProvider(window.ethereum);
                const accounts = await _provider.listAccounts();
                if (accounts.length > 0) {
                    setAccount(accounts[0].address);
                    await setupWeb3(_provider);
                }
            } catch (err) {
                console.error("Error checking connection:", err);
            }
        }
    };

    const setupWeb3 = async (_provider?: ethers.BrowserProvider) => {
        try {
            const p = _provider || new ethers.BrowserProvider(window.ethereum);
            setProvider(p);
            const s = await p.getSigner();
            setSigner(s);
            const c = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, s);
            setContract(c);
            setError(null);
        } catch (err: any) {
            console.error("Setup Web3 Error:", err);
            setError(err.message || "Failed to setup Web3");
        }
    };

    const connectWallet = async () => {
        if (!window.ethereum) {
            setError("Please install MetaMask to use Web3 features.");
            return;
        }

        try {
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            const _provider = new ethers.BrowserProvider(window.ethereum);

            // Ensure we're on the Hardhat Localhost network
            try {
                await window.ethereum.request({
                    method: 'wallet_switchEthereumChain',
                    params: [{ chainId: '0x7A69' }], // 31337 in hex
                });
            } catch (switchError: any) {
                if (switchError.code === 4902) {
                    await window.ethereum.request({
                        method: 'wallet_addEthereumChain',
                        params: [
                            {
                                chainId: '0x7A69',
                                chainName: 'Hardhat Localhost',
                                rpcUrls: ['http://127.0.0.1:8545'],
                                nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
                            },
                        ],
                    });
                }
            }

            const accounts = await _provider.listAccounts();
            if (accounts.length > 0) {
                setAccount(accounts[0].address);
                await setupWeb3(_provider);
            }
        } catch (err: any) {
            console.error("Connection Error:", err);
            setError(err.message || "Failed to connect wallet.");
        }
    };

    return (
        <Web3Context.Provider
            value={{
                provider,
                signer,
                contract,
                account,
                isConnected: !!account,
                connectWallet,
                error
            }}
        >
            {children}
        </Web3Context.Provider>
    );
};

export const useWeb3 = () => {
    const context = useContext(Web3Context);
    if (context === undefined) {
        throw new Error('useWeb3 must be used within a Web3Provider');
    }
    return context;
};

// Add typescript declaration for window.ethereum
declare global {
    interface Window {
        ethereum?: any;
    }
}
