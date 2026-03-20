"use client";

import { Button } from '@/components/ui/button';
import { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { ShieldBan } from 'lucide-react';

interface BlockedCardProps {
  onAcknowledge: () => void;
}

export function BlockedCard({ onAcknowledge }: BlockedCardProps) {
  return (
    <>
      <CardHeader className="items-center text-center">
        <ShieldBan className="h-12 w-12 text-destructive mb-4" />
        <CardTitle className="text-destructive">Access Denied</CardTitle>
        <CardDescription>
          Your account has been restricted. Please approach the librarian for assistance.
        </CardDescription>
      </CardHeader>
      <CardContent></CardContent>
      <CardFooter>
        <Button onClick={onAcknowledge} className="w-full" variant="secondary">
          Acknowledge
        </Button>
      </CardFooter>
    </>
  );
}
