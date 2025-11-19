import ClientPage from './client-page';

export const metadata = {
    title: "Code Sandbox | AlgoAce",
    description: "Execute code in a secure sandbox environment.",
}

export default function SandboxPage() {
  return (
    <div className="h-[calc(100vh-60px)] flex flex-col">
       <header className="p-4 md:p-8 border-b">
        <h1 className="text-3xl font-bold tracking-tight">Code Sandbox</h1>
        <p className="text-muted-foreground mt-2">
          Write, run, and test your code snippets in a secure environment. Select a language and provide input to see the output.
        </p>
      </header>
      <ClientPage />
    </div>
  );
}
