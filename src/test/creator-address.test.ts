import { describe, expect, it } from "vitest";
import { StrKey } from "@stellar/stellar-sdk";
import { creators } from "@/lib/data";

// The confirmed Testnet account for MayDarrell's donations.
const CONFIRMED = "GDPOP72P4YKSS5MRVO5QRU2EN5DBVWKO572WJZ4BX4DZVHS6CE55BPEX";

describe("Creator donation addresses", () => {
  const maydarrell = creators.find((c) => c.id === "maydarrell");

  it("publishes the confirmed Testnet address for MayDarrell", () => {
    expect(maydarrell?.address).toBe(CONFIRMED);
  });

  it("only lists addresses that are valid Stellar public keys", () => {
    for (const c of creators) {
      if (c.address === null) continue;
      expect(StrKey.isValidEd25519PublicKey(c.address)).toBe(true);
    }
  });

  it("keeps MayDarrell as a real, payable profile", () => {
    expect(maydarrell?.demo).toBe(false);
    expect(maydarrell?.address).not.toBeNull();
  });
});
