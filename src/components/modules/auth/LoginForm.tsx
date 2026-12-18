/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { loginUser } from "@/services/auth/loginUser";
import { useActionState, useEffect, useRef } from "react";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const DEMO_ACCOUNTS = [
  {
    label: "Tourist Demo",
    email: "elena.demo@tourify.local",
    roleHint: "Browse, wishlist & book",
  },
  {
    label: "Guide Demo",
    email: "kenji.demo@tourify.local",
    roleHint: "Tours, slots & bookings",
  },
  {
    label: "Admin Demo",
    email: "admin.demo@tourify.local",
    roleHint: "Moderation & audit logs",
  },
];

const LoginForm = ({ redirect }: { redirect?: string }) => {
  const [state, formAction, isPending] = useActionState(loginUser, null);
  const formRef = useRef<HTMLFormElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const handleDemoLogin = (email: string) => {
    if (emailRef.current && passwordRef.current && formRef.current) {
      emailRef.current.value = email;
      passwordRef.current.value = "DemoPass123!";
      formRef.current.requestSubmit();
    }
  };

  const getFieldError = (fieldName: string) => {
    if (state && "errors" in state && state.errors) {
      const error = state.errors.find((err: any) => err.field === fieldName);
      return error?.message;
    } else {
      return null;
    }
  };

  useEffect(() => {
    if (state && !state.success && "message" in state && state.message) {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction}>
      {redirect && <input type='hidden' name='redirect' value={redirect} />}
      <FieldGroup>
        <div className='grid grid-cols-1 gap-4'>
          {/* Email */}
          <Field>
            <FieldLabel htmlFor='email'>Email</FieldLabel>
            <Input
              ref={emailRef}
              id='email'
              name='email'
              type='email'
              placeholder='m@example.com'
              required
            />

            {getFieldError("email") && (
              <FieldDescription className='text-red-600'>
                {getFieldError("email")}
              </FieldDescription>
            )}
          </Field>

          {/* Password */}
          <Field>
            <FieldLabel htmlFor='password'>Password</FieldLabel>
            <Input
              ref={passwordRef}
              id='password'
              name='password'
              type='password'
              placeholder='Enter your password'
              required
            />
            {getFieldError("password") && (
              <FieldDescription className='text-red-600'>
                {getFieldError("password")}
              </FieldDescription>
            )}
          </Field>
        </div>
        <FieldGroup className='mt-4'>
          <Field>
            <Button type='submit' disabled={isPending}>
              {isPending ? "Logging in..." : "Login"}
            </Button>

            <div className='mt-3 rounded-lg border border-border bg-muted/40 p-3'>
              <p className='text-xs font-medium text-muted-foreground mb-2 text-center'>
                Quick Demo Login (Recruiter / Evaluator Preview)
              </p>
              <div className='grid grid-cols-1 sm:grid-cols-3 gap-2'>
                {DEMO_ACCOUNTS.map((acc) => (
                  <Button
                    key={acc.email}
                    type='button'
                    variant='outline'
                    size='sm'
                    disabled={isPending}
                    onClick={() => handleDemoLogin(acc.email)}
                    title={acc.roleHint}
                    className='text-xs'
                  >
                    {acc.label}
                  </Button>
                ))}
              </div>
            </div>

            <FieldDescription className='px-6 text-center'>
              Don&apos;t have an account?{" "}
              <a href='/register' className='text-blue-600 hover:underline'>
                Sign up
              </a>
            </FieldDescription>
            <FieldDescription className='px-6 text-center'>
              <a
                href='/forget-password'
                className='text-blue-600 hover:underline'>
                Forgot password?
              </a>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </FieldGroup>
    </form>
  );
};

export default LoginForm;
