import { AsciiGenerator } from '@/components/ascii-generator';
import { Logo } from '@/components/icons';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
        <div className="flex items-center gap-2 text-lg font-medium">
          <Logo className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold font-headline">AsciiGenius</h1>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <AsciiGenerator />
      </main>
      <footer className="flex items-center justify-center p-4 border-t">
        <p className="text-sm text-muted-foreground">
          Powered by Generative AI
        </p>
      </footer>
    </div>
  );
}
