// Indian PIN codes are six digits and never start with zero.
// This only checks the shape of the code - whether a courier
// actually delivers there still needs a carrier lookup.
const PINCODE_PATTERN = /^[1-9][0-9]{5}$/;

export function isValidPincode(pincode: string): boolean {
  return PINCODE_PATTERN.test(pincode.trim());
}

export function isServiceablePincode(
  pincode: string,
  serviceablePincodes?: Iterable<string>,
): boolean {
  if (!isValidPincode(pincode)) {
    return false;
  }
  if (!serviceablePincodes) {
    return true;
  }
  const serviceable = new Set(
    Array.from(serviceablePincodes, (code) => code.trim()),
  );
  return serviceable.has(pincode.trim());
}
