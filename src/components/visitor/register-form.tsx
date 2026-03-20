"use client";

import { useFormState, useFormStatus } from "react-dom";
import { registerVisitor } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { useEffect } from "react";
import type { User } from "@/lib/types";

interface RegisterFormProps {
  onRegisterSuccess: (user: User) => void;
  onGoToLogin: () => void;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Creating Account..." : "Create Account"}
    </Button>
  );
}

export function RegisterForm({ onRegisterSuccess, onGoToLogin }: RegisterFormProps) {
  const [state, formAction] = useFormState(registerVisitor, null);

  useEffect(() => {
    if (state?.data) {
      onRegisterSuccess(state.data);
    }
  }, [state, onRegisterSuccess]);

  return (
    <>
      <CardHeader>
        <CardTitle>Create Account</CardTitle>
        <CardDescription>
          Enter your details to create a visitor account.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-4">
          <Input required name="id" type="text" placeholder="NEU ID Number" />
          <Input required name="name" type="text" placeholder="Full Name" />
          <Input required name="email" type="email" placeholder="Institutional Email (e.g., your.name@neu.edu.ph)" />
          <Input required name="college" type="text" placeholder="College or Office" />
          <Input required name="password" type="password" placeholder="Password" />
          {state?.error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Registration Failed</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <SubmitButton />
          <div className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Button variant="link" className="p-0 h-auto" onClick={onGoToLogin}>
              Sign in.
            </Button>
          </div>
        </CardFooter>
      </form>
    </>
  );
}
