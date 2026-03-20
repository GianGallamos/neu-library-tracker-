"use client";

import React, { useState, useCallback } from 'react';
import type { User } from '@/lib/types';
import { LoginForm } from './login-form';
import { PurposeForm } from './purpose-form';
import { WelcomeCard } from './welcome-card';
import { BlockedCard } from './blocked-card';

type Step = 'login' | 'purpose' | 'welcome' | 'blocked';

export function VisitorFlow() {
  const [step, setStep] = useState<Step>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLoginSuccess = useCallback((user: User) => {
    setCurrentUser(user);
    setStep('purpose');
    setError(null);
  }, []);

  const handleLoginBlocked = useCallback(() => {
    setStep('blocked');
    setError(null);
  }, []);

  const handlePurposeSelected = useCallback(() => {
    setStep('welcome');
  }, []);

  const handleReset = useCallback(() => {
    setCurrentUser(null);
    setStep('login');
    setError(null);
  }, []);

  const renderStep = () => {
    switch (step) {
      case 'login':
        return (
          <LoginForm 
            onLoginSuccess={handleLoginSuccess}
            onLoginBlocked={handleLoginBlocked}
          />
        );
      case 'purpose':
        if (!currentUser) {
            handleReset();
            return null;
        }
        return <PurposeForm user={currentUser} onPurposeSelected={handlePurposeSelected} />;
      case 'welcome':
        if (!currentUser) {
            handleReset();
            return null;
        }
        return <WelcomeCard user={currentUser} onFinish={handleReset} />;
      case 'blocked':
        return <BlockedCard onAcknowledge={handleReset} />;
      default:
        return null;
    }
  };

  return <div className="transition-all duration-300">{renderStep()}</div>;
}
