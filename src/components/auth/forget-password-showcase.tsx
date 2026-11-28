import { Lock, Mail, ShieldCheck } from "lucide-react";

const benefits = [
  { icon: Mail, label: "Email Verification" },
  { icon: ShieldCheck, label: "Secure Reset" },
  { icon: Lock, label: "Encrypted" },
];

export function ForgetPasswordShowcase() {
  return (
    <section className="hidden lg:flex flex-col justify-center border-b border-slate-100 bg-[#fbfdfb] px-6 py-8 sm:px-10 lg:border-b-0 lg:border-r lg:px-12 lg:py-10">
      {/* Top Mint Illustration Card */}
      <div className="relative mx-auto flex aspect-[1.35] w-full max-w-md flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#f2fbf4] to-[#e9f7ed] p-8 shadow-2xs">
        {/* Decorative Background Circles */}
        <div className="absolute -left-6 -top-6 size-28 rounded-full bg-emerald-200/25" />
        <div className="absolute -bottom-8 -right-4 size-36 rounded-full bg-emerald-200/25" />
        <div className="absolute right-8 top-10 size-14 rounded-full bg-emerald-200/20" />

        {/* Floating Cards Illustration */}
        <div className="relative z-10 flex items-center justify-center gap-4">
          {/* Left Floating Card: Mail */}
          <div className="flex size-12 -rotate-12 items-center justify-center rounded-xl bg-white shadow-md">
            <Mail className="size-5 text-[#0AAD0A]" />
          </div>

          {/* Center Floating Card: Lock */}
          <div className="flex size-20 items-center justify-center rounded-2xl bg-white shadow-lg">
            <div className="flex size-14 items-center justify-center rounded-xl bg-[#e9f7ed]">
              <Lock className="size-7 text-[#0AAD0A]" />
            </div>
          </div>

          {/* Right Floating Card: Shield */}
          <div className="flex size-12 rotate-12 items-center justify-center rounded-xl bg-white shadow-md">
            <ShieldCheck className="size-5 text-[#0AAD0A]" />
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="relative z-10 mt-6 flex items-center gap-2">
          <span className="size-2 rounded-full bg-emerald-300" />
          <span className="size-2 rounded-full bg-emerald-300" />
          <span className="size-2.5 rounded-full bg-[#0AAD0A]" />
        </div>
      </div>

      {/* Bottom Copy & Trust Items */}
      <div className="mx-auto mt-6 max-w-md text-center">
        <h2 className="text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
          Reset Your Password
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Don&apos;t worry, it happens to the best of us. We&apos;ll help you
          get back into your account in no time.
        </p>

        <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2">
          {benefits.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600"
            >
              <Icon aria-hidden="true" className="size-3.5 text-[#0AAD0A]" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
