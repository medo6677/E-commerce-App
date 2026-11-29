"use client";

import { Controller, useForm } from "react-hook-form";
import { Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Dispatch, SetStateAction } from 'react';
import { forgotPasswordEmailSchema, ForgotPasswordEmailValues } from "@/lib/schemas/forgetPassword";
import { zodResolver } from '@hookform/resolvers/zod';
import { forgotPassword } from "@/app/actions/forgetPassword.actions";
import { sileo } from "sileo";


export function ForgetPasswordEmailForm({ setCurrentState, setStep, setUserEmail }: { setCurrentState: (param: number) => void, setStep: (param: number) => void, setUserEmail: (param:ForgotPasswordEmailValues) => void }) {
  const { handleSubmit, control, formState: { isSubmitting } } = useForm<ForgotPasswordEmailValues>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(forgotPasswordEmailSchema)
  });

  async function onSubmit(value: ForgotPasswordEmailValues) {
    // Send reset code
    try {
      const response = await forgotPassword(value)
      console.log(response);

      if (response.statusMsg == "fail") {
        sileo.error({
          title: response.status,
          description: response.message
        })
      } else if (response.status == "fail") {
        sileo.error({
          title: response.status,
          description: response.message
        })
      }
      else {
        sileo.success({
          title: response.status,
          description: response.message
        })
        setUserEmail(value)
        setCurrentState(2); setStep(2) 
      }

    } catch (error) {

    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Controller
        name="email"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className="text-xs font-semibold text-slate-700">
              Email Address
            </FieldLabel>
            <div className="relative">
              <Mail
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
              />
              <Input
                {...field}
                id={field.name}
                type="email"
                aria-invalid={fieldState.invalid}
                placeholder="Enter your email address"
                autoComplete="email"
                className="h-11 rounded-lg border-slate-200 pl-10 text-sm placeholder:text-slate-400"
              />
            </div>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-11 w-full cursor-pointer rounded-lg bg-[#0AAD0A] text-sm font-semibold text-white shadow-xs hover:bg-[#099409]"
      >
        {isSubmitting ? (
          <>
            Sending Code
            <Loader2 className="size-4 animate-spin" />
          </>
        ) : (
          "Send Reset Code"
        )}
      </Button>
    </form>
  );
}
