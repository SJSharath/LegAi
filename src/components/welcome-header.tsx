'use client';

import { useState, useEffect } from 'react';

export function WelcomeHeader() {
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hours = new Date().getHours();
    if (hours < 12) {
      setGreeting('Good morning');
    } else if (hours < 18) {
      setGreeting('Good afternoon');
    } else {
      setGreeting('Good evening');
    }
  }, []);

  return (
    <div className="mb-8">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-center font-headline">
        {greeting ? `${greeting}, ready to dive in?` : 'Welcome to LegiAI'}
      </h1>
      <p className="text-muted-foreground text-center mt-2">
        Your AI-powered legal assistant for research and drafting.
      </p>
    </div>
  );
}
