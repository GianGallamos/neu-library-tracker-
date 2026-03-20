"use client";

import React, { useState, useCallback } from 'react';
import type { User } from '@/lib/types';
import { LoginForm } from './login-form';
import { PurposeForm } from './purpose-form';
import { WelcomeCard } from './welcome-card';
import { BlockedCard } from './blocked-card';
import { RegisterForm } from './register-form';

type Step = 'login' | 'register' | 'purpose' | 'welcome' | 'blocked';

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

  const handleRegisterSuccess = useCallback((user: User) => {
    setCurrentUser(user);
    setStep('purpose');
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

  const handleGoToRegister = useCallback(() => {
    setStep('register');
  }, []);
  
  const handleGoToLogin = useCallback(() => {
    setStep('login');
  }, []);

  const renderStep = () => {
    switch (step) {
      case 'login':
        return (
          <LoginForm 
            onLoginSuccess={handleLoginSuccess}
            onLoginBlocked={handleLoginBlocked}
            onGoToRegister={handleGoToRegister}
          />
        );
      case 'register':
        return <RegisterForm onRegisterSuccess={handleRegisterSuccess} onGoToLogin={handleGoToLogin} />;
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
