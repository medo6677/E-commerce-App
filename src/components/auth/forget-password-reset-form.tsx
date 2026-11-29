"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Eye, EyeOff, Loader2, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { ResetPasswordFormValues, resetPasswordSchema, type ForgotPasswordEmailValues } from "@/lib/schemas/forgetPassword";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPassword } from "@/app/actions/forgetPassword.actions";
import { sileo } from "sileo";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

interface ForgetPasswordResetValues {
  newPassword: string;
  rePassword: string;
}

interface ForgetPasswordResetFormProps {
  userEmail?: ForgotPasswordEmailValues | null;
}

export function ForgetPasswordResetForm({
  userEmail,
}: ForgetPasswordResetFormProps) {
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);
  const router = useRouter()
  const { handleSubmit, control, formState: { isSubmitting } } = useForm<ResetPasswordFormValues>({
    defaultValues: {
      newPassword: "",
      rePassword: ""
    },
    resolver: zodResolver(resetPasswordSchema),
    mode: "onSubmit"
  });

  async function onSubmit(data: ResetPasswordFormValues) {
    // Submit new password
    if (userEmail?.email) {
      const payload = {
        email: userEmail.email
        , newPassword: data.newPassword
      }
      try {
        const response = await resetPassword(payload)
        console.log(response);
        if (response?.token) {

          router.push("/login")
          sileo.success({
            title: "success",
            description: "Your password has been updated successfully. Please log in with your new password."
          })
        } else {
          sileo.error({
            title: response.statusMsg,
            description: response.message
          })
        }

      } catch (error) {
        console.log(error);

      }
    }

  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* New Password Input */}
      <Controller
        name="newPassword"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel
              htmlFor={field.name}
              className="text-xs font-semibold text-slate-700"
            >
              New Password
            </FieldLabel>
            <div className="relative">
              <LockKeyhole
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
              />
              <Input
                {...field}
                id={field.name}
                type={showNewPassword ? "text" : "password"}
                aria-invalid={fieldState.invalid}
                placeholder="Enter your new password"
                autoComplete="new-password"
                className="h-11 rounded-lg border-slate-200 pl-10 pr-10 text-sm placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword((prev) => !prev)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 transition-colors hover:text-slate-600"
                tabIndex={-1}
                aria-label={showNewPassword ? "Hide password" : "Show password"}
              >
                {showNewPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      {/* Confirm / Re-Password Input */}
      <Controller
        name="rePassword"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel
              htmlFor={field.name}
              className="text-xs font-semibold text-slate-700"
            >
              Confirm Password
            </FieldLabel>
            <div className="relative">
              <LockKeyhole
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
              />
              <Input
                {...field}
                id={field.name}
                type={showRePassword ? "text" : "password"}
                aria-invalid={fieldState.invalid}
                placeholder="Confirm your new password"
                autoComplete="new-password"
                className="h-11 rounded-lg border-slate-200 pl-10 pr-10 text-sm placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setShowRePassword((prev) => !prev)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 transition-colors hover:text-slate-600"
                tabIndex={-1}
                aria-label={showRePassword ? "Hide password" : "Show password"}
              >
                {showRePassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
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
            Resetting Password
            <Loader2 className="size-4 animate-spin" />
          </>
        ) : (
          "Reset Password"
        )}
      </Button>
    </form>
  );
}
