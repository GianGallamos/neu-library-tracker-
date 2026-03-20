"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, Loader2 } from "lucide-react";
import { getAITrendInsights } from '@/lib/actions';
import { DateRange } from 'react-day-picker';
import { subDays } from 'date-fns';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function AiInsights() {
  const [insights, setInsights] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateInsights = async () => {
    setIsLoading(true);
    setError(null);
    setInsights(null);

    // Default to last 30 days for insights
    const to = new Date();
    const from = subDays(to, 30);

    const result = await getAITrendInsights(from, to);

    if (result.error) {
      setError(result.error);
    } else if (result.data) {
      setInsights(result.data);
    }
    setIsLoading(false);
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="text-primary" />
          AI-Powered Insights
        </CardTitle>
        <CardDescription>Analyze visitor trends for the last 30 days.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex items-center justify-center h-40">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2">Analyzing data...</span>
          </div>
        )}
        {error && (
            <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {insights && (
            <div className="prose prose-sm dark:prose-invert max-h-60 overflow-y-auto">
                {insights.split('\n').map((line, index) => (
                    <p key={index}>{line}</p>
                ))}
            </div>
        )}
        {!isLoading && !insights && !error && (
            <div className="text-center text-muted-foreground p-4">
                <p>Click the button to generate an AI summary of visitor patterns, peak hours, and popular visit purposes.</p>
            </div>
        )}

        <Button onClick={handleGenerateInsights} disabled={isLoading} className="w-full mt-4">
          {isLoading ? "Generating..." : "Generate Insights"}
        </Button>
      </CardContent>
    </Card>
  );
}
