"use client";

import * as React from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "../ui/button";

const AGE_VERIFIED_KEY = "ageVerified";

export function AgeGate() {
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    const isVerified = localStorage.getItem(AGE_VERIFIED_KEY);
    if (isVerified !== "true") {
      setIsOpen(true);
    }
  }, []);

  const handleEnter = () => {
    try {
      localStorage.setItem(AGE_VERIFIED_KEY, "true");
      setIsOpen(false);
    } catch (error) {
      console.error("Could not save to localStorage", error);
      // If localStorage is unavailable, just let them proceed for this session
      setIsOpen(false);
    }
  };

  const handleExit = () => {
    // A safe, neutral exit location.
    window.location.href = "https://www.google.com";
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="font-headline text-2xl">Age Verification</AlertDialogTitle>
          <AlertDialogDescription>
            This website contains age-restricted material. By entering, you affirm that you are at least 18 years of age and have reached the age of majority in your jurisdiction.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant="outline" onClick={handleExit}>Exit</Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button onClick={handleEnter} style={{ backgroundColor: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>Enter</Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
