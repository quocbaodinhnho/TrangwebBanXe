const separator = new Intl.NumberFormat("vi-VN");
export const numberText = (n) => (n === "" ? "" : separator.format(n));
export const vnd = (n) =>
  n == null || n === "" ? "Liên hệ" : numberText(n) + " ₫";
export function estimate(price, registration, plate, inspection, extras) {
  const values = [price, registration, plate, inspection, extras];
  return values.every((n) => n !== "" && Number.isSafeInteger(n) && n >= 0) &&
    price > 0
    ? values.reduce((sum, x) => sum + x, 0)
    : null;
}
