import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { WalletProvider } from '../contexts/WalletContext';
import DebugPanel from '../components/DebugPanel';
import ErrorBoundary from '../components/ErrorBoundary';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Warung Loyalty Token",
  description: "A loyalty token system for your warung (small shop) built on Stacks blockchain",
  keywords: "blockchain, stacks, loyalty token, warung, SIP-010",
  authors: [{ name: "Warung Loyalty Team" }],
  openGraph: {
    title: "Warung Loyalty Token",
    description: "A loyalty token system for your warung (small shop) built on Stacks blockchain",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-gray-50 dark:bg-gray-900`}
      >
        <ErrorBoundary>
          <WalletProvider>
            <div className="min-h-screen">
            {/* Header */}
            <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">🏪</span>
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                        Warung Loyalty Token
                      </h1>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        SIP-010 Token on Stacks
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span>Stacks Network</span>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {children}
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <div className="flex items-center space-x-2 mb-4 md:mb-0">
                    <span className="text-gray-600 dark:text-gray-400 text-sm">
                      Built with ❤️ for the Stacks ecosystem
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
                    <a 
                      href="https://docs.stacks.co" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                    >
                      Stacks Docs
                    </a>
                    <a 
                      href="https://github.com/stacksgov/sips/blob/main/sips/sip-010/sip-010-fungible-token-standard.md" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                    >
                      SIP-010 Standard
                    </a>
                    <a 
                      href="https://explorer.stacks.co" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                    >
                      Block Explorer
                    </a>
                  </div>
                </div>
              </div>
            </footer>
            </div>
            
            {/* Debug Panel - only shows in development */}
            <DebugPanel />
          </WalletProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}