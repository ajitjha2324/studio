import { UserAuthForm } from "@/components/auth/user-auth-form";
import { BrainCircuit } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="container relative flex h-screen flex-col items-center justify-center">
      <div className="lg:p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
             <BrainCircuit className="mx-auto h-12 w-12 text-primary" />
            <h1 className="text-2xl font-semibold tracking-tight">
              Welcome to AlgoAce
            </h1>
            <p className="text-sm text-muted-foreground">
              Enter your credentials to access your account
            </p>
          </div>
          <UserAuthForm />
        </div>
      </div>
    </div>
  );
}
