export interface Measurements {
  heightCm: number
  lengthCm: number
  girthCm: number
}

export interface EstimationResult {
  weightKg: number
  category: string
}

/**
 * Schoorl formula variant adapted for Bos taurus cattle.
 * Weight (kg) = (Girth² × Length) / 10800
 */
export function estimateWeight(m: Measurements): EstimationResult {
  if (m.heightCm <= 0 || m.lengthCm <= 0 || m.girthCm <= 0) {
    throw new Error('All measurements must be positive numbers.')
  }
  const weightKg = (m.girthCm ** 2 * m.lengthCm) / 10800
  return { weightKg: Math.round(weightKg * 100) / 100, category: classifyWeight(weightKg) }
}

function classifyWeight(kg: number): string {
  if (kg < 100) return 'Ternero'
  if (kg < 250) return 'Novillo joven'
  if (kg < 450) return 'Novillo'
  return 'Adulto'
}
