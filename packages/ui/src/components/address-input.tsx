"use client";
import * as React from "react";
import { Input } from "./input";

export type Address = {
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
};

/** Structured address fields (store address, warehouse, shipping origin). */
export function AddressInput({
  defaultValue,
  onChange,
  legend = "Address",
}: {
  defaultValue?: Partial<Address>;
  onChange?: (a: Address) => void;
  legend?: string;
}) {
  const [a, setA] = React.useState<Address>({
    line1: defaultValue?.line1 ?? "",
    line2: defaultValue?.line2 ?? "",
    city: defaultValue?.city ?? "",
    region: defaultValue?.region ?? "",
    postalCode: defaultValue?.postalCode ?? "",
    country: defaultValue?.country ?? "Indonesia",
  });
  const set = (patch: Partial<Address>) => {
    const next = { ...a, ...patch };
    setA(next);
    onChange?.(next);
  };
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="text-label-md text-content-secondary">{legend}</legend>
      <Input aria-label="Address line 1" placeholder="Street address" value={a.line1} onChange={(e) => set({ line1: e.target.value })} />
      <Input aria-label="Address line 2" placeholder="Apartment, suite, unit (optional)" value={a.line2} onChange={(e) => set({ line2: e.target.value })} />
      <div className="grid gap-3 sm:grid-cols-2">
        <Input aria-label="City" placeholder="City" value={a.city} onChange={(e) => set({ city: e.target.value })} />
        <Input aria-label="Province" placeholder="Province" value={a.region} onChange={(e) => set({ region: e.target.value })} />
        <Input aria-label="Postal code" placeholder="Postal code" value={a.postalCode} onChange={(e) => set({ postalCode: e.target.value })} />
        <Input aria-label="Country" placeholder="Country" value={a.country} onChange={(e) => set({ country: e.target.value })} />
      </div>
    </fieldset>
  );
}
