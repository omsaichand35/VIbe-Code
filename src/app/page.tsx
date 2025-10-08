import { AsciiGenerator } from '@/components/ascii-generator';
import { Logo } from '@/components/icons';
import { ThemeToggle } from '@/components/theme-toggle';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-gradient-to-br from-background to-indigo-100 dark:to-indigo-950">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-border/40 bg-card/60 px-4 backdrop-blur-sm md:px-6">
        <div className="flex items-center gap-2 text-lg font-medium">
          <Logo className="h-8 w-8 text-accent" />
          <h1 className="text-xl font-bold font-headline">AsciiGenius</h1>
        </div>
        <div className="ml-auto">
            <ThemeToggle />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <AsciiGenerator />
      </main>
      <footer className="flex items-center justify-center p-4 border-t border-border/40">
        <p className="text-sm text-muted-foreground">
          Powered by Generative AI
        </p>
      </footer>
    </div>
  );
}
