"use client"
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ForgetPasswordShowcase } from "@/components/auth/forget-password-showcase";
import { ForgetPasswordStepper, ForgetPasswordStepperProps } from "@/components/auth/forget-password-stepper";
import { ForgetPasswordEmailForm } from "@/components/auth/forget-password-email-form";
import { ForgetPasswordOtpForm } from "@/components/auth/forget-password-otp-form";
import { ForgetPasswordResetForm } from "@/components/auth/forget-password-reset-form";
import { useState } from "react";
import { ForgotPasswordEmailValues } from "@/lib/schemas/forgetPassword";

export default function ForgetPasswordPage() {
  // Reset flow state
  const [currentState, setCurrentState] = useState<number>(1)
  // Reset flow step
  const [step, setStep] = useState<number>(1)
  // User reset email
  const [userEmail, setUserEmail] = useState<ForgotPasswordEmailValues | null>(null)
  return (
    <div className="my-6 grid w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm lg:grid-cols-2">
      {/* Password reset showcase */}
      <ForgetPasswordShowcase />

      {/* Password reset form */}
      <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12">
        <div className="w-full max-w-sm">
          {/* Header */}
          <div className="mb-6 text-center">
            <p className="text-xl font-bold tracking-tight text-[#0AAD0A]">
              FreshCart
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
              Forgot Password?
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              No worries, we&apos;ll send you a reset code
            </p>
          </div>

          {/* 3-Step Indicator (Step 1: Email) */}
          <ForgetPasswordStepper currentStep={step as number} />

          {/* Step 1 Form: Email */}
          {currentState == 1 && <ForgetPasswordEmailForm setStep={setStep} setCurrentState={setCurrentState} setUserEmail={setUserEmail} />}

          {/* Step 2 Form: OTP */}
          {currentState == 2 && <ForgetPasswordOtpForm setStep={setStep} setCurrentState={setCurrentState} />}

          {/* Step 3 Form: Reset Password */}
          {currentState == 3 && <ForgetPasswordResetForm userEmail={userEmail} />}

          {/* Back to Sign In Link */}
          <div className="mt-5 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0AAD0A] hover:underline"
            >
              <ArrowLeft className="size-3.5" />
              <span>Back to Sign In</span>
            </Link>
          </div>

          {/* Footer Link */}
          <div className="mt-6 border-t border-slate-100 pt-5 text-center">
            <p className="text-xs text-slate-500">
              Remember your password?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#0AAD0A] hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
