"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { ChevronRight, MapPin, Settings } from "lucide-react"
import { Card } from "@/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { ProfileAddressesTab } from "./profile-addresses-tab"
import { ProfileAddressFormDialog } from "./profile-address-form-dialog"
import { getLoggedUserAddresses } from "@/app/actions/profile.actions"
import { AdressI } from "@/types/profile/userAdress.type"
import { ProfileSettingsTab } from "./profile-settings-tab"
import { ProfileSkeleton } from "./profile-skeleton"

export function ProfilePageContent() {

  const [dialogOpen, setDialogOpen] = useState(false)
  const [userAdress, setuserAdress] = useState<AdressI[] | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  async function getUserAdress() {
    try {
      const response = await getLoggedUserAddresses()
      console.log(response);
      setuserAdress(response?.data ?? [])
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }
  useEffect(() => { getUserAdress() }, [])

  if (isLoading) {
    return <ProfileSkeleton />
  }

  return (
    <>
      <Tabs defaultValue="addresses" orientation="vertical">
        <div className="grid items-start gap-5 md:grid-cols-[240px_minmax(0,1fr)] lg:gap-6">
          <Card className="gap-3 rounded-xl border-slate-200 bg-white p-3 shadow-none">
            <h2 className="px-2 pt-1 text-xs font-semibold text-slate-800">
              My Account
            </h2>
            <TabsList className="h-auto w-full flex-col items-stretch gap-1 border-0 bg-transparent p-0">
              <TabsTrigger
                value="addresses"
                className="group w-full justify-start rounded-lg border-0 px-2.5 py-2.5 text-xs data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700 data-[state=active]:shadow-none"
              >
                <span className="flex size-7 items-center justify-center rounded-md bg-slate-100 text-slate-500 group-data-[state=active]:bg-emerald-500 group-data-[state=active]:text-white">
                  <MapPin className="size-3.5" />
                </span>
                My Addresses
                <ChevronRight className="ml-auto size-3.5" />
              </TabsTrigger>
              <TabsTrigger
                value="settings"
                className="group w-full justify-start rounded-lg border-0 px-2.5 py-2.5 text-xs data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700 data-[state=active]:shadow-none"
              >
                <span className="flex size-7 items-center justify-center rounded-md bg-slate-100 text-slate-500 group-data-[state=active]:bg-emerald-500 group-data-[state=active]:text-white">
                  <Settings className="size-3.5" />
                </span>
                Settings
                <ChevronRight className="ml-auto size-3.5" />
              </TabsTrigger>
            </TabsList>
          </Card>

          <TabsContent value="settings" className="pt-0">
            <ProfileSettingsTab />
          </TabsContent>

          <TabsContent value="addresses" className="pt-0">
            <ProfileAddressesTab
              userAdress={userAdress}
              setuserAdress={setuserAdress}
              onAddAddress={() => setDialogOpen(true)}
            />
          </TabsContent>
        </div>
      </Tabs>

      <ProfileAddressFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        setuserAdress={setuserAdress}
      />
    </>
  )
}
