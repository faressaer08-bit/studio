"use client";

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { Page, Casino, Game, Plan, AuthData } from '@/lib/types';

import LandingView from '@/components/nasserwealth/landing-view';
import MainView from '@/components/nasserwealth/main-view';
import GameView from '@/components/nasserwealth/game-view';
import PaymentView from '@/components/nasserwealth/payment-view';
import ConfirmationView from '@/components/nasserwealth/confirmation-view';
import CrashGameView from '@/components/nasserwealth/crash-game-view';


export default function Home() {
  const [page, setPage] = useState<Page>('landing');
  const [authData, setAuthData] = useState<AuthData>({
    casino: '',
    casinoId: '',
    password: '',
  });
  const [game, setGame] = useState<Game>('');

  const reset = () => {
    setPage('main');
    setAuthData({ casino: '', casinoId: '', password: '' });
    setGame('');
  };

  const handleLandingComplete = () => {
    setPage('main');
  };

  const handleAuthComplete = (data: AuthData) => {
    setAuthData(data);
    setPage('game');
  };

  const handleGameSelect = (selectedGame: Game) => {
    setGame(selectedGame);
    if (selectedGame === 'crash') {
        setPage('payment');
    } else if (selectedGame === 'apples') {
        setPage('payment');
    }
  };

  const handlePaymentSubmit = () => {
    setPage('confirmation');
  }

  const handleConfirmationComplete = () => {
    if (game === 'crash') {
      setPage('crash-game');
    } else {
      // For now, just go back to the game selection for other games
      setPage('game');
    }
  }
  
  const CurrentPage = () => {
    switch (page) {
      case 'landing':
        return <LandingView key="landing" onComplete={handleLandingComplete} />;
      case 'main':
        return <MainView key="main" onAuthComplete={handleAuthComplete} />;
      case 'game':
        return <GameView key="game" onGameSelect={handleGameSelect} />;
      case 'payment':
        return <PaymentView key="payment" game={game} authData={authData} onPaymentSubmit={handlePaymentSubmit} />;
      case 'confirmation':
        return <ConfirmationView key="confirmation" onComplete={handleConfirmationComplete} />;
      case 'crash-game':
        return <CrashGameView key="crash-game" onReset={reset} onGameChange={() => setPage('game')} />;
      default:
        return <LandingView key="default" onComplete={handleLandingComplete} />;
    }
  }

  return (
    <main className="min-h-screen bg-background relative overflow-hidden text-foreground">
      <AnimatePresence mode="wait">
        <CurrentPage />
      </AnimatePresence>
    </main>
  );
}
