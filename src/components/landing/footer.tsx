import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <h3 className="font-headline text-xl mb-4">Privacy & Safety</h3>
            <p className="text-sm text-muted-foreground">
              We respect your privacy. Personal data is processed only for account access and secure payments. We never share your viewing history. For full details see our Privacy Policy.
            </p>
          </div>
          <div className="md:col-span-2">
            <ul className="grid grid-cols-2 gap-4 text-sm">
                <li className="flex items-center">Discreet billing</li>
                <li className="flex items-center">GDPR/UK notice compliant</li>
                <li className="flex items-center">No sharing of your content</li>
                <li className="flex items-center">18+ only service</li>
            </ul>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Her Private World. All Rights Reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms of Service</Link>
            <Link href="/admin" className="hover:text-foreground">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
