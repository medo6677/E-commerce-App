"use client";

import { useEffect, useState } from "react";
import { Home } from "lucide-react";
import type { Control, UseFormReset } from "react-hook-form";
import type { ShippingAddressValues } from "@/lib/schemas/checkout.schema";
import type { AdressI, UserAdressI } from "@/types/profile/userAdress.type";
import { getLoggedUserAddresses } from "@/app/actions/profile.actions";
import { CheckoutSectionHeader } from "./checkout-section-header";
import { ShippingAddressOptions } from "./shipping-address-options";
import { ShippingAddressFields } from "./shipping-address-fields";

interface ShippingAddressSectionProps {
  control: Control<ShippingAddressValues>;
  reset: UseFormReset<ShippingAddressValues>;
}

export function ShippingAddressSection({
  control,
  reset,
}: ShippingAddressSectionProps) {
  // Saved address selection state
  const [addresses, setAddresses] = useState<AdressI[]>([]);
  const [selectedId, setSelectedId] = useState<string>("new");

  // Apply selected address
  function handleSelect(address: AdressI | null) {
    if (address) {
      setSelectedId(address._id);
      reset({
        city: address.city,
        details: address.details,
        phone: address.phone,
      });
    } else {
      setSelectedId("new");
      reset({ city: "", details: "", phone: "" });
    }
  }

  useEffect(() => {
    // Load saved delivery addresses
    async function loadAddresses() {
      const res = (await getLoggedUserAddresses()) as UserAdressI;
      if (res?.data?.length) {
        setAddresses(res.data);
        handleSelect(res.data[0]);
      }
    }
    loadAddresses();
  }, []);

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
      <CheckoutSectionHeader
        icon={<Home className="size-4" />}
        title="Shipping Address"
        description="Where should we deliver your order?"
      />

      <div className="space-y-5 p-4 sm:p-5">
        <ShippingAddressOptions
          addresses={addresses}
          selectedId={selectedId}
          onSelect={handleSelect}
        />
        {selectedId === "new" && <ShippingAddressFields control={control} />}
      </div>
    </section>
  );
}
