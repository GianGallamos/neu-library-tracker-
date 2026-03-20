"use client";

import { useState } from 'react';
import { logVisit } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import type { User, VisitPurpose } from '@/lib/types';
import { visitPurposes } from '@/lib/types';
import { Book, Computer, FileText, Group, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface PurposeFormProps {
  user: User;
  onPurposeSelected: () => void;
}

const purposeIcons: Record<VisitPurpose, React.ReactNode> = {
    'Reading books': <Book className="h-6 w-6 mb-2" />,
    'Research': <Search className="h-6 w-6 mb-2" />,
    'Computer use': <Computer className="h-6 w-6 mb-2" />,
    'Assignments': <FileText className="h-6 w-6 mb-2" />,
    'Group study': <Group className="h-6 w-6 mb-2" />,
};

export function PurposeForm({ user, onPurposeSelected }: PurposeFormProps) {
  const [selectedPurpose, setSelectedPurpose] = useState<VisitPurpose | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async () => {
    if (!selectedPurpose) {
      toast({
        variant: "destructive",
        title: "Selection Required",
        description: "Please select a purpose for your visit.",
      });
      return;
    }
    setIsSubmitting(true);
    const result = await logVisit(user.id, selectedPurpose);
    setIsSubmitting(false);

    if (result.error) {
       toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    } else {
      onPurposeSelected();
    }
  };

  return (
    <>
      <CardHeader className="text-center">
        <CardTitle>Hi, {user.name.split(' ')[0]}!</CardTitle>
        <CardDescription>What brings you to the library today?</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {visitPurposes.map((purpose) => (
            <button
              key={purpose}
              onClick={() => setSelectedPurpose(purpose)}
              className={cn(
                "flex flex-col items-center justify-center p-4 rounded-lg border-2 text-center transition-all duration-200",
                selectedPurpose === purpose
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border hover:border-primary/50 hover:bg-accent/50"
              )}
            >
              {purposeIcons[purpose]}
              <span className="text-sm font-medium">{purpose}</span>
            </button>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleSubmit} className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Confirming...' : 'Confirm Visit'}
        </Button>
      </CardFooter>
    </>
  );
}
