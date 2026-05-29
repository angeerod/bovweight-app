<template>
  <div class="weight-estimator">
    <h2>Estimación de Peso Bovino</h2>

    <form @submit.prevent="calculate">
      <div class="field">
        <label>Altura (cm)</label>
        <input v-model.number="form.heightCm" type="number" min="1" required />
      </div>
      <div class="field">
        <label>Longitud (cm)</label>
        <input v-model.number="form.lengthCm" type="number" min="1" required />
      </div>
      <div class="field">
        <label>Perímetro torácico (cm)</label>
        <input v-model.number="form.girthCm" type="number" min="1" required />
      </div>

      <button type="submit">Calcular</button>
    </form>

    <div v-if="result" class="result" data-testid="result">
      <p><strong>Peso estimado:</strong> {{ result.weightKg }} kg</p>
      <p><strong>Categoría:</strong> {{ result.category }}</p>
    </div>

    <p v-if="error" class="error" data-testid="error">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { estimateWeight, type EstimationResult } from '@/composables/useWeightEstimator'

const form = ref({ heightCm: 0, lengthCm: 0, girthCm: 0 })
const result = ref<EstimationResult | null>(null)
const error = ref<string | null>(null)

function calculate() {
  error.value = null
  result.value = null
  try {
    result.value = estimateWeight(form.value)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Error desconocido'
  }
}
</script>
