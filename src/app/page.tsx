import { Logo } from "@/components/logo";
import { VisitorFlow } from "@/components/visitor/visitor-flow";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen w-full lg:grid lg:grid-cols-2">
      <div className="flex items-center justify-center p-4 sm:p-12">
        <div className="mx-auto w-full max-w-md">
            <div className="lg:hidden absolute top-4 right-4">
                <Button asChild variant="ghost">
                <Link href="/login">Admin Login</Link>
                </Button>
            </div>
          <div className="mb-8 flex justify-center lg:hidden">
            <Logo />
          </div>
          <Card>
            <VisitorFlow />
          </Card>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:flex flex-col items-center justify-center p-10">
        <div className="absolute top-4 right-4">
            <Button asChild variant="ghost" className="text-white hover:text-white hover:bg-white/10">
                <Link href="/login">Admin Login</Link>
            </Button>
        </div>
        <Image 
            src="https://picsum.photos/seed/librarybg/1920/1080"
            alt="Library"
            fill
            className="object-cover brightness-50"
            data-ai-hint="library shelves"
        />
        <div className="relative z-10 text-center text-white">
            <div className="mb-8">
                <Logo className="justify-center text-white" />
            </div>
            <blockquote className="space-y-2">
                <p className="text-xl">
                “The only thing that you absolutely have to know, is the location of the library.”
                </p>
                <cite className="text-base not-italic">- Albert Einstein</cite>
            </blockquote>
        </div>
      </div>
    </main>
  );
}
