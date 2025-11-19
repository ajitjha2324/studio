"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/hooks/use-auth"
import { useToast } from "@/hooks/use-toast"

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
})

const signUpSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
})

type LoginFormValues = z.infer<typeof loginSchema>
type SignUpFormValues = z.infer<typeof signUpSchema>

export function UserAuthForm() {
  const { signInWithGoogle, signInWithEmail, signUpWithEmail } = useAuth()
  const [isLoading, setIsLoading] = React.useState<boolean>(false)
  const [isGoogleLoading, setIsGoogleLoading] = React.useState<boolean>(false)
  const { toast } = useToast()

  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  })

  const {
    register: registerSignUp,
    handleSubmit: handleSignUpSubmit,
    formState: { errors: signUpErrors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
  })

  const onLogin = async (data: LoginFormValues) => {
    setIsLoading(true)
    const { error } = await signInWithEmail(data.email, data.password)
    setIsLoading(false)
    if (error) {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive",
      })
    }
  }

  const onSignUp = async (data: SignUpFormValues) => {
    setIsLoading(true)
    const { error } = await signUpWithEmail(data.email, data.password)
    setIsLoading(false)
    if (error) {
      toast({
        title: "Sign Up Failed",
        description: error.message,
        variant: "destructive",
      })
    }
  }

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true)
    await signInWithGoogle()
    setIsGoogleLoading(false)
  }

  return (
    <div className="grid gap-6">
      <Tabs defaultValue="login" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="signup">Sign Up</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <form onSubmit={handleLoginSubmit(onLogin)}>
            <div className="grid gap-2">
              <div className="grid gap-1">
                <Label className="sr-only" htmlFor="email-login">Email</Label>
                <Input
                  id="email-login"
                  placeholder="name@example.com"
                  type="email"
                  autoCapitalize="none"
                  autoComplete="email"
                  autoCorrect="off"
                  disabled={isLoading}
                  {...registerLogin("email")}
                />
                {loginErrors.email && <p className="px-1 text-xs text-destructive">{loginErrors.email.message}</p>}
              </div>
              <div className="grid gap-1">
                <Label className="sr-only" htmlFor="password-login">Password</Label>
                <Input
                  id="password-login"
                  placeholder="password"
                  type="password"
                  disabled={isLoading}
                  {...registerLogin("password")}
                />
                {loginErrors.password && <p className="px-1 text-xs text-destructive">{loginErrors.password.message}</p>}
              </div>
              <Button disabled={isLoading} type="submit" className="mt-2 bg-primary hover:bg-primary/90">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Sign In with Email
              </Button>
            </div>
          </form>
        </TabsContent>
        <TabsContent value="signup">
          <form onSubmit={handleSignUpSubmit(onSignUp)}>
            <div className="grid gap-2">
              <div className="grid gap-1">
                <Label className="sr-only" htmlFor="email-signup">Email</Label>
                <Input
                  id="email-signup"
                  placeholder="name@example.com"
                  type="email"
                  autoCapitalize="none"
                  autoComplete="email"
                  autoCorrect="off"
                  disabled={isLoading}
                  {...registerSignUp("email")}
                />
                {signUpErrors.email && <p className="px-1 text-xs text-destructive">{signUpErrors.email.message}</p>}
              </div>
              <div className="grid gap-1">
                <Label className="sr-only" htmlFor="password-signup">Password</Label>
                <Input
                  id="password-signup"
                  placeholder="password"
                  type="password"
                  disabled={isLoading}
                  {...registerSignUp("password")}
                />
                {signUpErrors.password && <p className="px-1 text-xs text-destructive">{signUpErrors.password.message}</p>}
              </div>
              <Button disabled={isLoading} type="submit" className="mt-2 bg-primary hover:bg-primary/90">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Sign Up with Email
              </Button>
            </div>
          </form>
        </TabsContent>
      </Tabs>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
        </div>
      </div>
      <Button variant="outline" type="button" disabled={isLoading || isGoogleLoading} onClick={handleGoogleSignIn}>
        {isGoogleLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <svg role="img" viewBox="0 0 24 24" className="mr-2 h-4 w-4"><path fill="currentColor" d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.08-2.56 1.63-4.88 1.63-3.85 0-6.95-3.15-6.95-7.05s3.1-7.05 6.95-7.05c2.16 0 3.63.86 4.79 1.94l-2.6 2.54c-.54-.5-1.5-1.12-2.19-1.12-2.32 0-4.19 1.92-4.19 4.3s1.87 4.3 4.19 4.3c2.66 0 3.89-1.99 4.08-3.02h-4.08v-3.28h7.84c.08.45.12.9.12 1.38 0 4.92-3.3 8.38-8.03 8.38-4.4 0-8-3.6-8-8s3.6-8 8-8c4.25 0 7.38 2.95 7.38 7.52z"/></svg>
        )}
        Google
      </Button>
    </div>
  )
}
