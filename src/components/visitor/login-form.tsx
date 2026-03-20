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
  onGoToRegister: () => void;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Verifying..." : "Check In"}
    </Button>
  );
}

export function LoginForm({ onLoginSuccess, onLoginBlocked, onGoToRegister }: LoginFormProps) {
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
          Please enter your credentials to log your visit.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="id" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="id">Use ID</TabsTrigger>
            <TabsTrigger value="email">Use Email</TabsTrigger>
          </TabsList>
          <TabsContent value="id">
            <form action={formAction}>
              <div className="space-y-4 mt-4">
                <input type="hidden" name="type" value="id" />
                <Input required name="value" type="text" placeholder="Enter NEU ID Number" />
                <Input required name="password" type="password" placeholder="Password" />
              </div>
              <CardFooter className="px-0 pt-6">
                <SubmitButton />
              </CardFooter>
            </form>
          </TabsContent>
          <TabsContent value="email">
            <form action={formAction}>
              <div className="space-y-4 mt-4">
                <input type="hidden" name="type" value="email" />
                <Input required name="value" type="email" placeholder="your.name@neu.edu.ph" />
                <Input required name="password" type="password" placeholder="Password" />
              </div>
              <CardFooter className="px-0 pt-6">
                <SubmitButton />
              </CardFooter>
            </form>
          </TabsContent>
        </Tabs>
        {state?.error && !state.blocked && (
          <Alert variant="destructive" className="mt-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Login Failed</AlertTitle>
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}
      </CardContent>
      <CardFooter className="flex-col !pt-0">
        <div className="text-sm text-muted-foreground">
          New visitor?{" "}
          <Button variant="link" className="p-0 h-auto" onClick={onGoToRegister}>
            Create an account.
          </Button>
        </div>
      </CardFooter>
    </>
  );
}
