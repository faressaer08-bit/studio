"use client";

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { Page, Casino, Game, Plan, AuthData } from '@/lib/types';

import LandingView from '@/components/nasserwealth/landing-view';
import MainView from '@/components/nasserwealth/main-view';
import GameView from '@/components/nasserwealth/game-view';
import PaymentView from '@/components/nasserwealth/payment-view';


export default function Home() {
  const [page, setPage] = useState<Page>('landing');
  const [authData, setAuthData] = useState<AuthData>({
    casino: '',
    casinoId: '',
    password: '',
  });
  const [game, setGame] = useState<Game>('');

  const handleLandingComplete = () => {
    setPage('main');
  };

  const handleAuthComplete = (data: AuthData) => {
    setAuthData(data);
    setPage('game');
  };

  const handleGameSelect = (selectedGame: Game) => {
    setGame(selectedGame);
    setPage('payment');
  };
  
  const CurrentPage = () => {
    switch (page) {
      case 'landing':
        return <LandingView key="landing" onComplete={handleLandingComplete} />;
      case 'main':
        return <MainView key="main" onAuthComplete={handleAuthComplete} />;
      case 'game':
        return <GameView key="game" onGameSelect={handleGameSelect} />;
      case 'payment':
        return <PaymentView key="payment" game={game} authData={authData} />;
      default:
        return <LandingView key="default" onComplete={handleLandingComplete} />;
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-white to-accent/30 relative overflow-hidden text-foreground">
      <AnimatePresence mode="wait">
        <CurrentPage />
      </AnimatePresence>
    </main>
  );
}
