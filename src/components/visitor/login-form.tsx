"use client";

import { useFormState, useFormStatus } from "react-dom";
import { loginVisitor } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { useEffect } from "react";
import type { User } from "@/lib/types";

interface LoginFormProps {
  onLoginSuccess: (user: User) => void;
  onLoginBlocked: () => void;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Verifying..." : "Check In"}
    </Button>
  );
}

export function LoginForm({ onLoginSuccess, onLoginBlocked }: LoginFormProps) {
  const [state, formAction] = useFormState(loginVisitor, null);

  useEffect(() => {
    if (state?.data) {
      onLoginSuccess(state.data);
    } else if (state?.blocked) {
      onLoginBlocked();
    }
  }, [state, onLoginSuccess, onLoginBlocked]);

  return (
    <>
      <CardHeader>
        <CardTitle>Library Check-in</CardTitle>
        <CardDescription>
          Please enter your ID or institutional email to log your visit.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="id" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="id">Tap ID</TabsTrigger>
            <TabsTrigger value="email">Use Email</TabsTrigger>
          </TabsList>
          <form action={formAction}>
            <TabsContent value="id">
                <input type="hidden" name="type" value="id" />
                <Input required name="value" type="text" placeholder="Enter NEU ID Number" className="mt-4" />
                <CardFooter className="px-0 pt-6">
                    <SubmitButton />
                </CardFooter>
            </TabsContent>
            <TabsContent value="email">
                <input type="hidden" name="type" value="email" />
                <Input required name="value" type="email" placeholder="your.name@neu.edu.ph" className="mt-4" />
                <CardFooter className="px-0 pt-6">
                    <SubmitButton />
                </CardFooter>
            </TabsContent>
          </form>
        </Tabs>
        {state?.error && !state.blocked && (
          <Alert variant="destructive" className="mt-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Login Failed</AlertTitle>
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </>
  );
}
