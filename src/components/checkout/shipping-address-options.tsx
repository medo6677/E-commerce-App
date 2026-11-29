import { MapPin, Phone, Plus } from "lucide-react";
import type { AdressI } from "@/types/profile/userAdress.type";

interface ShippingAddressOptionsProps {
  addresses: AdressI[];
  selectedId: string;
  onSelect: (address: AdressI | null) => void;
}

export function ShippingAddressOptions({
  addresses,
  selectedId,
  onSelect,
}: ShippingAddressOptionsProps) {
  // Saved and new address options
  return (
    <div className="space-y-2.5">
      {addresses.length > 0 && (
        <>
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <MapPin className="size-4 text-primary" />
              Saved Addresses
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Select a saved address or enter a new one below
            </p>
          </div>

          {addresses.map((address) => {
            const isSelected = selectedId === address._id;
            return (
              <label
                key={address._id}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                  isSelected
                    ? "border-primary bg-emerald-50/40"
                    : "border-border hover:border-primary/40"
                }`}
              >
                <input
                  className="sr-only"
                  type="radio"
                  name="address-choice"
                  checked={isSelected}
                  onChange={() => onSelect(address)}
                />
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <MapPin className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{address.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {address.details}
                  </p>
                  <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="size-3" />
                      {address.phone}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3" />
                      {address.city}
                    </span>
                  </p>
                </div>
              </label>
            );
          })}
        </>
      )}

      <label
        className={`flex w-full cursor-pointer items-center gap-3 rounded-lg border border-dashed p-3 text-left transition-colors ${
          selectedId === "new"
            ? "border-primary bg-emerald-50"
            : "border-primary/60 bg-emerald-50/50 hover:bg-emerald-50"
        }`}
      >
        <input
          className="sr-only"
          type="radio"
          name="address-choice"
          checked={selectedId === "new"}
          onChange={() => onSelect(null)}
        />
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Plus className="size-4" />
        </span>
        <span>
          <span className="block text-sm font-medium text-primary">
            Use a different address
          </span>
          <span className="mt-0.5 block text-xs text-muted-foreground">
            Enter a new shipping address manually
          </span>
        </span>
      </label>
    </div>
  );
}
