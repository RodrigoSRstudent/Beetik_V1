// Genera un folio legible y único para una solicitud (B4.9). Ejemplo: SOL-2026-4F7K2Q
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sin 0/O/1/I para evitar confusiones

export function generateFolio(date = new Date()) {
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return `SOL-${date.getFullYear()}-${suffix}`;
}
