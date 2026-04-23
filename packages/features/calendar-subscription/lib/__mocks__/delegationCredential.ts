import { vi } from "vitest";

export const getCredentialForSelectedCalendar = vi.fn();

vi.mock("@calcom/lib/delegationCredential", () => ({
  getCredentialForSelectedCalendar,
}));
