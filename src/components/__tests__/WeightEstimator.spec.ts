import { describe, it, expect } from 'vitest'
import { estimateWeight } from '@/composables/useWeightEstimator'

describe('estimateWeight', () => {
  it('calculates correct weight for known measurements', () => {
    // Girth=180, Length=150 → (180² × 150) / 10800 = 450 kg
    const result = estimateWeight({ heightCm: 140, lengthCm: 150, girthCm: 180 })
    expect(result.weightKg).toBe(450)
  })

  it('classifies adult cattle correctly', () => {
    const result = estimateWeight({ heightCm: 140, lengthCm: 150, girthCm: 180 })
    expect(result.category).toBe('Adulto')
  })

  it('classifies ternero correctly', () => {
    const result = estimateWeight({ heightCm: 70, lengthCm: 60, girthCm: 90 })
    expect(result.category).toBe('Ternero')
  })

  it('throws on negative height', () => {
    expect(() => estimateWeight({ heightCm: -1, lengthCm: 150, girthCm: 180 })).toThrow()
  })

  it('throws on zero length', () => {
    expect(() => estimateWeight({ heightCm: 140, lengthCm: 0, girthCm: 180 })).toThrow()
  })
})
