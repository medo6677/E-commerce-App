"use client";

import { Controller, useForm } from "react-hook-form";
import { Loader2, ShieldCheck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { OtpFormValues, otpSchema } from "@/lib/schemas/forgetPassword";
import { zodResolver } from "@hookform/resolvers/zod";
import { verifyResetCode } from "@/app/actions/forgetPassword.actions";
import { sileo } from "sileo";


interface ForgetPasswordOtpFormProps {
  setCurrentState: (param: number) => void;
  setStep: (param: number) => void;
}

export function ForgetPasswordOtpForm({
  setCurrentState,
  setStep,
}: ForgetPasswordOtpFormProps) {
  const { handleSubmit, control, formState: { isSubmitting } } = useForm<OtpFormValues>({
    defaultValues: {
      resetCode: "",
    },
    resolver: zodResolver(otpSchema)
    , mode: "onSubmit"

  });

  async function onSubmit(data: OtpFormValues) {
    // Verify reset code
    console.log("OTP submitted:", data);
    try {
      const response = await verifyResetCode(data)
      console.log(response);
      if (response.statusMsg == "fail") {
        sileo.error({
          title: response.status,
          description: response.message
        })
      } else {
        sileo.success({
          title: response.status,
          description: response.message
        })
        setCurrentState(3); setStep(3)

      }

    } catch (error) {

    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Controller
        name="resetCode"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="items-center">
            <FieldLabel
              htmlFor={field.name}
              className="w-full justify-center text-xs font-semibold text-slate-700"
            >
              Verification Code
            </FieldLabel>

            <div className="flex justify-center py-1">
              <InputOTP
                id={field.name}
                maxLength={6}
                value={field.value}
                onChange={field.onChange}
                aria-invalid={fieldState.invalid}
              >
                <InputOTPGroup className="gap-1.5">
                  <InputOTPSlot
                    index={0}
                    className="size-11 rounded-lg border border-slate-200 text-base font-semibold shadow-2xs data-[active=true]:border-[#0AAD0A] data-[active=true]:ring-[#0AAD0A]/20"
                  />
                  <InputOTPSlot
                    index={1}
                    className="size-11 rounded-lg border border-slate-200 text-base font-semibold shadow-2xs data-[active=true]:border-[#0AAD0A] data-[active=true]:ring-[#0AAD0A]/20"
                  />
                  <InputOTPSlot
                    index={2}
                    className="size-11 rounded-lg border border-slate-200 text-base font-semibold shadow-2xs data-[active=true]:border-[#0AAD0A] data-[active=true]:ring-[#0AAD0A]/20"
                  />
                </InputOTPGroup>

                <InputOTPSeparator className="text-slate-300" />

                <InputOTPGroup className="gap-1.5">
                  <InputOTPSlot
                    index={3}
                    className="size-11 rounded-lg border border-slate-200 text-base font-semibold shadow-2xs data-[active=true]:border-[#0AAD0A] data-[active=true]:ring-[#0AAD0A]/20"
                  />
                  <InputOTPSlot
                    index={4}
                    className="size-11 rounded-lg border border-slate-200 text-base font-semibold shadow-2xs data-[active=true]:border-[#0AAD0A] data-[active=true]:ring-[#0AAD0A]/20"
                  />
                  <InputOTPSlot
                    index={5}
                    className="size-11 rounded-lg border border-slate-200 text-base font-semibold shadow-2xs data-[active=true]:border-[#0AAD0A] data-[active=true]:ring-[#0AAD0A]/20"
                  />
                </InputOTPGroup>
              </InputOTP>
            </div>

            <FieldDescription className="text-center text-xs text-slate-500">
              Enter the 6-digit code sent to your email address.
            </FieldDescription>

            {fieldState.invalid && (
              <FieldError
                errors={[fieldState.error]}
                className="text-center"
              />
            )}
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
            Verifying Code
            <Loader2 className="size-4 animate-spin" />
          </>
        ) : (
          <>
            <ShieldCheck className="size-4" />
            Verify Code
          </>
        )}
      </Button>

      <div className="flex items-center justify-between text-xs">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={() => {
            setCurrentState(1);
            setStep(1);
          }}
          className="cursor-pointer font-medium text-slate-500 hover:text-slate-800 hover:underline"
        >
          Change Email
        </button>

        <button
          type="button"
          disabled={isSubmitting}
          className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#0AAD0A] hover:underline"
        >
          <RotateCcw className="size-3" />
          <span>Resend Code</span>
        </button>
      </div>
    </form>
  );
}
