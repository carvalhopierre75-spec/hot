import { PrivacySummaryForm } from "./privacy-summary-form";

export default function AdminPage() {
  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <header className="mb-12">
        <h1 className="font-headline text-4xl font-bold text-foreground">Admin Panel</h1>
        <p className="mt-2 text-lg text-muted-foreground">Manage your application content and settings.</p>
      </header>

      <main className="grid grid-cols-1 gap-12">
        <PrivacySummaryForm />
        {/* Other admin components for managing images, testimonials, etc. can be added here */}
      </main>
    </div>
  );
}
