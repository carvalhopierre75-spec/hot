"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Terminal, VenetianMask } from "lucide-react";
import { handleGenerateSummary } from "./actions";

export function PrivacySummaryForm() {
  const [policyText, setPolicyText] = useState("");
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSummary("");

    const result = await handleGenerateSummary(policyText);

    if (result.error) {
      setError(result.error);
    } else if (result.summary) {
      setSummary(result.summary);
    }

    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <VenetianMask className="h-6 w-6" />
          Privacy Policy Summarizer
        </CardTitle>
        <CardDescription>
          Paste the full privacy policy below to generate a short, easy-to-understand summary for the website footer.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="policy-text">Full Privacy Policy Text</Label>
            <Textarea
              id="policy-text"
              placeholder="Paste your full legal privacy policy here..."
              rows={15}
              value={policyText}
              onChange={(e) => setPolicyText(e.target.value)}
              disabled={isLoading}
            />
          </div>
          {summary && (
            <Alert>
              <Terminal className="h-4 w-4" />
              <AlertTitle>Generated Summary</AlertTitle>
              <AlertDescription>
                <p className="font-mono text-sm">{summary}</p>
              </AlertDescription>
            </Alert>
          )}
          {error && (
            <Alert variant="destructive">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading || !policyText}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLoading ? "Generating..." : "Generate Summary"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
