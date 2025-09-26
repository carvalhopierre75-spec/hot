import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="font-headline text-2xl font-bold">Her Private World</span>
        </Link>
        <div className="flex items-center gap-4">
          <Button asChild>
            <Link href="#pricing">Ver Planos</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
