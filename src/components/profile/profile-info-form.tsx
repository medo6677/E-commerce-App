"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSession } from "next-auth/react";
import { Loader2, Save, User } from "lucide-react";
import { sileo } from "sileo";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  updateProfileSchema,
  type UpdateProfileFormValues,
} from "@/lib/schemas/profile.schema";
import { updateLoggedUserData } from "@/app/actions/profile.actions";

export function ProfileInfoForm() {
  const { data: session, update: updateSession } = useSession();

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<UpdateProfileFormValues>({
    defaultValues: {
      name: session?.user?.name ?? "",
      email: session?.user?.email ?? "",
      phone: "",
    },
    resolver: zodResolver(updateProfileSchema),
    mode: "onTouched",
  });

  useEffect(() => {
    if (session?.user) {
      reset({
        name: session.user.name ?? "",
        email: session.user.email ?? "",
        phone: "",
      });
    }
  }, [session?.user?.name, session?.user?.email, reset]);

  async function handleUpdateProfile(values: UpdateProfileFormValues) {
    try {
      const response = await updateLoggedUserData(values);
      if (response?.message === "success" || response?.user) {
        await updateSession({
          name: values.name,
          email: values.email,
        });
        sileo.success({
          title: "Success",
          description: "Your profile information has been updated.",
        });
      } else {
        sileo.error({
          title: response?.statusMsg || "Error",
          description:
            response?.errors?.msg ||
            response?.message ||
            "Failed to update profile information.",
        });
      }
    } catch (error) {
      console.error(error);
      sileo.error({
        title: "Error",
        description: "Something went wrong. Please try again.",
      });
    }
  }

  return (
    <section aria-labelledby="profile-info-heading">
      <form onSubmit={handleSubmit(handleUpdateProfile)}>
        <Card className="gap-0 rounded-xl border-slate-200 bg-white p-5 shadow-none sm:p-7">
          {/* Header */}
          <div className="mb-5 flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <User className="size-5" />
            </span>
            <div>
              <h2
                id="profile-info-heading"
                className="text-base font-semibold text-slate-900"
              >
                Profile Information
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Update your personal details
              </p>
            </div>
          </div>

          {/* Fields */}
          <FieldGroup className="gap-4">
            <Controller
              control={control}
              name="name"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Full Name</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className="h-11"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Email Address</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="email"
                    aria-invalid={fieldState.invalid}
                    autoComplete="email"
                    placeholder="Enter your email"
                    className="h-11"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              control={control}
              name="phone"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Phone Number</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="tel"
                    aria-invalid={fieldState.invalid}
                    autoComplete="tel"
                    placeholder="01xxxxxxxxx"
                    className="h-11"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          {/* Submit Button */}
          <div className="mt-6">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-11 cursor-pointer rounded-lg bg-[#0AAD0A] px-6 font-semibold text-white shadow-sm hover:bg-[#099409]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="size-4" />
                  <span>Save Changes</span>
                </>
              )}
            </Button>
          </div>
        </Card>
      </form>
    </section>
  );
}
