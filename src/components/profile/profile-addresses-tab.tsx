"use client"

import { MapPin, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProfileAddressCard } from "./profile-address-card"
import { AdressI } from "@/types/profile/userAdress.type"
import { Dispatch, SetStateAction } from "react"

interface ProfileAddressesTabProps {
  userAdress: AdressI[] | null
  setuserAdress: Dispatch<SetStateAction<AdressI[] | null>>
  onAddAddress: () => void
}

export function ProfileAddressesTab({
  userAdress,
  setuserAdress,
  onAddAddress,
}: ProfileAddressesTabProps) {
  return (
    <section aria-labelledby="addresses-heading">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="addresses-heading"
            className="text-base font-semibold text-slate-800"
          >
            My Addresses
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Manage your saved delivery addresses
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          onClick={onAddAddress}
          className="h-8 gap-1.5 rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="size-3.5" />
          Add Address
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {userAdress?.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-4 py-10 text-center">
            <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <MapPin className="size-5" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              No addresses saved yet
            </h3>
            <p className="mt-1 max-w-xs text-xs text-slate-500">
              Add your shipping address to speed up your checkout process.
            </p>
          </div>
        ) : (
          userAdress?.map((item) => (
            <ProfileAddressCard
              key={item._id}
              addressName={item.name}
              id={item._id}
              fullAddress={item.details}
              setuserAdress={setuserAdress}
              phone={item.phone}
              city={item.city}
            />
          ))
        )}
      </div>
    </section>
  )
}