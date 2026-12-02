/**
 * Validate a Bolivian mobile number and return it in international format.
 * Accepts common separators and an optional +591 / 00591 prefix.
 */
export function normalizeBolivianPhone(value) {
  let digits = String(value ?? '').replace(/\D/g, '')

  if (digits.startsWith('00')) digits = digits.slice(2)
  if (digits.startsWith('591')) digits = digits.slice(3)
  if (digits.length === 9 && digits.startsWith('0')) digits = digits.slice(1)

  if (!/^[67]\d{7}$/.test(digits)) return null
  return `+591${digits}`
}
