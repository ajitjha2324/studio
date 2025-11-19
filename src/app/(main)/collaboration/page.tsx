import ClientPage from './client-page';

export const metadata = {
    title: "Collaboration | AlgoAce",
    description: "Collaborate in real-time with a shared code editor and chat.",
}

export default function CollaborationPage() {
  return (
    <div className="h-[calc(100vh-60px)] flex flex-col">
       <header className="p-4 md:p-8 border-b">
        <h1 className="text-3xl font-bold tracking-tight">Collaboration Session</h1>
        <p className="text-muted-foreground mt-2">
          Share this session and code with your team in real-time. (UI Mockup)
        </p>
      </header>
      <ClientPage />
    </div>
  );
}
