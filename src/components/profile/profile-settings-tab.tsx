"use client"

import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { Eye, EyeOff, LockKeyhole } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { ChangePasswordFormValues, changePasswordSchema } from "@/lib/schemas/changeLogedUserPassword"
import { updateLoggedUserPassword } from "@/app/actions/profile.actions"
import { sileo } from "sileo"
import { signOut } from "next-auth/react"
import { Badge } from "@/components/ui/badge"
import { ProfileInfoForm } from "./profile-info-form"

export function ProfileSettingsTab() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const { control, handleSubmit } = useForm<ChangePasswordFormValues>({
    defaultValues: {
      currentPassword: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(changePasswordSchema),
    mode: "onTouched"
  })


  async function handelCahngePassword(valeus: ChangePasswordFormValues) {
    try {
      const response = await updateLoggedUserPassword(valeus)
      console.log(response);
      sileo.success({
        title: response.status,
        description: response.message
      })
      signOut({ callbackUrl: "/login" })

    } catch (error) {

    }

  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Account Settings</h2>
        <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
          Update your profile information and change your password
        </p>
      </div>

      {/* Profile Information Form */}
      <ProfileInfoForm />

      {/* Static Account Information Card */}
      <Card className="gap-3 rounded-xl border-slate-200 bg-white p-5 shadow-none sm:p-6">
        <h3 className="text-sm font-semibold text-slate-900">
          Account Information
        </h3>
        <div className="space-y-2.5 text-xs sm:text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-500">User ID</span>
            <span className="font-medium text-slate-700">-</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Role</span>
            <Badge className="rounded-md border-0 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 hover:bg-emerald-50">
              User
            </Badge>
          </div>
        </div>
      </Card>

      <section aria-labelledby="change-password-heading">
      <form onSubmit={handleSubmit(handelCahngePassword)}>
        <Card className="gap-0 rounded-xl border-slate-200 bg-white p-5 shadow-none sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
              <LockKeyhole className="size-5" />
            </span>
            <div>
              <h2
                id="change-password-heading"
                className="text-base font-semibold text-slate-900"
              >
                Change Password
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Update your account password
              </p>
            </div>
          </div>

          <FieldGroup className="gap-4">
            <Controller
              control={control}
              name="currentPassword"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Current Password</FieldLabel>
                  <div className="relative">
                    <Input
                      {...field}
                      id={field.name}
                      type={showCurrentPassword ? "text" : "password"}
                      aria-invalid={fieldState.invalid}
                      autoComplete="current-password"
                      placeholder="Enter your current password"
                      className="h-11 pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword((visible) => !visible)}
                      aria-label={
                        showCurrentPassword
                          ? "Hide current password"
                          : "Show current password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
                    >
                      {showCurrentPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>New Password</FieldLabel>
                  <div className="relative">
                    <Input
                      {...field}
                      id={field.name}
                      type={showNewPassword ? "text" : "password"}
                      aria-invalid={fieldState.invalid}
                      autoComplete="new-password"
                      placeholder="Enter your new password"
                      className="h-11 pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((visible) => !visible)}
                      aria-label={
                        showNewPassword
                          ? "Hide new password"
                          : "Show new password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
                    >
                      {showNewPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                  {fieldState.invalid ? (
                    <FieldError errors={[fieldState.error]} />
                  ) : (
                    <FieldDescription>Must be at least 8 characters</FieldDescription>
                  )}
                </Field>
              )}
            />

            <Controller
              control={control}
              name="rePassword"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Confirm New Password
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      {...field}
                      id={field.name}
                      type={showConfirmPassword ? "text" : "password"}
                      aria-invalid={fieldState.invalid}
                      autoComplete="new-password"
                      placeholder="Confirm your new password"
                      className="h-11 pr-11"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword((visible) => !visible)
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Hide password confirmation"
                          : "Show password confirmation"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <div className="mt-6">
            <Button
              type="submit"
              className="h-11 rounded-lg bg-orange-600 px-6 font-semibold text-white shadow-sm hover:bg-orange-700"
            >
              <LockKeyhole className="size-4" />
              Change Password
            </Button>
          </div>
        </Card>
      </form>
    </section>
    </div>
  )
}
