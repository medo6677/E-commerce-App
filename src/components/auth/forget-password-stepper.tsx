import { KeyRound, Lock, Mail } from "lucide-react";

export interface ForgetPasswordStepperProps {
  currentStep?: number;
}

const steps = [
  { step: 1, icon: Mail, label: "Email" },
  { step: 2, icon: KeyRound, label: "OTP Verification" },
  { step: 3, icon: Lock, label: "New Password" },
] as const;

export function ForgetPasswordStepper({
  currentStep = 1,
}: ForgetPasswordStepperProps) {
  // Reset progress indicator
  return (
    <div
      className="mx-auto mb-6 flex w-full max-w-[240px] items-center justify-between"
      aria-label="Password reset progress"
    >
      {steps.map(({ step, icon: Icon, label }, index) => {
        const isActive = step === currentStep;
        const isCompleted = step < currentStep;

        return (
          <div key={step} className="flex flex-1 items-center last:flex-none">
            <div
              title={label}
              className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-colors ${isActive
                ? "bg-[#0AAD0A] text-white ring-4 ring-emerald-100"
                : isCompleted
                  ? "bg-emerald-100 text-[#0AAD0A]"
                  : "bg-slate-100 text-slate-400"
                }`}
            >
              <Icon className="size-4" aria-hidden="true" />
            </div>

            {index < steps.length - 1 && (
              <div
                className={`mx-2 h-0.5 flex-1 rounded-full ${isCompleted ? "bg-[#0AAD0A]" : "bg-slate-200"
                  }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
