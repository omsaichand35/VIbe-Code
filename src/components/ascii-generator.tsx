'use client';

import { useEffect, useRef, useState } from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Download, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { createAsciiArt, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from './ui/scroll-area';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full sm:w-auto" disabled={pending}>
       {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate
        </>
      )}
    </Button>
  );
}

function AnimatedAsciiArt({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText('');
    if (text) {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedText(text.slice(0, i + 1));
        i++;
        if (i >= text.length) {
          clearInterval(interval);
        }
      }, 10);
      return () => clearInterval(interval);
    }
  }, [text]);

  return (
    <pre className="text-sm text-accent whitespace-pre-wrap break-words">
      <code>{displayedText}</code>
    </pre>
  );
}

export function AsciiGenerator() {
  const [state, formAction] = useActionState(createAsciiArt, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.errorType && state.message) {
      toast({
        variant: 'destructive',
        title: state.errorType === 'validation' ? 'Validation Error' : 'Generation Failed',
        description: state.message,
      });
    }
    if (!state.errorType && state.asciiArt) {
        // Reset form on success
        formRef.current?.reset();
    }
  }, [state, toast]);

  const handleDownload = () => {
    if (!state.asciiArt) return;
    const blob = new Blob([state.asciiArt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ascii-art.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card className="shadow-lg bg-card/60 border-border/40 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Create Your ASCII Art</CardTitle>
          <CardDescription>
            Enter your text and choose a style to generate a unique piece of ASCII art.
          </CardDescription>
        </CardHeader>
        <form ref={formRef} action={formAction}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="text-input">Text</Label>
              <Textarea
                id="text-input"
                name="text"
                placeholder="Type 'yibe code' or anything else..."
                className="min-h-[100px] font-code"
                required
                maxLength={8}
              />
              {state.fieldErrors?.text && (
                  <p className="text-sm text-destructive">{state.fieldErrors.text}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="style-select">Style</Label>
              <Select name="style" defaultValue="Standard">
                <SelectTrigger id="style-select" className="w-full">
                  <SelectValue placeholder="Select a style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Standard">Standard</SelectItem>
                  <SelectItem value="Block">Block</SelectItem>
                  <SelectItem value="Banner">Banner</SelectItem>
                  <SelectItem value="Slant">Slant</SelectItem>
                  <SelectItem value="Ghost">Ghost</SelectItem>
                  <SelectItem value="Graffiti">Graffiti</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      <Card className="shadow-lg flex flex-col bg-card/60 border-border/40 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="space-y-1.5">
            <CardTitle>Generated Art</CardTitle>
            <CardDescription>Your masterpiece appears below.</CardDescription>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={handleDownload}
            disabled={!state.asciiArt}
            aria-label="Download ASCII art"
          >
            <Download className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
          {state.asciiArt ? (
            <ScrollArea className="w-full h-full max-h-[300px] rounded-md border bg-muted/50 p-4">
              <AnimatedAsciiArt text={state.asciiArt} />
            </ScrollArea>
          ) : (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8">
              <Sparkles className="h-12 w-12 mb-4 text-accent" />
              <p>Your generated art will be displayed here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
