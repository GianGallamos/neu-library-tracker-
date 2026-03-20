"use client";

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CheckCircle } from 'lucide-react';
import type { User } from '@/lib/types';

interface WelcomeCardProps {
  user: User;
  onFinish: () => void;
}

export function WelcomeCard({ user, onFinish }: WelcomeCardProps) {

  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 5000); // Auto-reset after 5 seconds

    return () => clearTimeout(timer);
  }, [onFinish]);


  return (
    <>
      <CardContent className="pt-6 flex flex-col items-center text-center">
        <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
        <CardTitle className="text-3xl font-bold mb-2">Welcome to the NEU Library!</CardTitle>
        <div className="flex items-center gap-4 my-4">
            <Avatar className="h-20 w-20">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold text-lg">{user.name}</p>
                <p className="text-muted-foreground">{user.college}</p>
            </div>
        </div>
        <CardDescription>Your visit has been logged. Enjoy your stay!</CardDescription>
      </CardContent>
      <CardFooter>
        <Button onClick={onFinish} className="w-full" variant="outline">
          Finish
        </Button>
      </CardFooter>
    </>
  );
}
