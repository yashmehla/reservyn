import { describe, expect, it } from "vitest";
import {
  isServiceablePincode,
  isValidPincode,
} from "../src/lib/shipping/pincode";

describe("isValidPincode", () => {
  it("accepts a six-digit pincode", () => {
    expect(isValidPincode("110001")).toBe(true);
    expect(isValidPincode(" 273001 ")).toBe(true);
  });

  it("rejects malformed pincodes", () => {
    expect(isValidPincode("11001")).toBe(false);
    expect(isValidPincode("0110001")).toBe(false);
    expect(isValidPincode("11000A")).toBe(false);
    expect(isValidPincode("")).toBe(false);
  });
});

describe("isServiceablePincode", () => {
  it("accepts any valid pincode when no list is given", () => {
    expect(isServiceablePincode("110001")).toBe(true);
  });

  it("checks membership when a list is given", () => {
    const serviceable = ["110001", "400001"];
    expect(isServiceablePincode("110001", serviceable)).toBe(true);
    expect(isServiceablePincode("273001", serviceable)).toBe(false);
    expect(isServiceablePincode("011000", serviceable)).toBe(false);
  });
});
