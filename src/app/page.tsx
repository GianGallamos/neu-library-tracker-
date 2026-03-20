import { Logo } from "@/components/logo";
import { VisitorFlow } from "@/components/visitor/visitor-flow";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 md:p-8 relative">
      <div className="absolute top-4 right-4">
        <Button asChild variant="ghost">
          <Link href="/login">Admin Login</Link>
        </Button>
      </div>
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo className="h-12 w-auto" />
        </div>
        <Card>
          <VisitorFlow />
        </Card>
      </div>
    </main>
  );
}
