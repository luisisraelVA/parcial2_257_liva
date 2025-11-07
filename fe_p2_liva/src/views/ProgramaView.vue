<script setup lang="ts">
import ProgramaList from '@/components/programa/ProgramaList.vue'
import ProgramaSave from '@/components/programa/ProgramaSave.vue'
import type { Programa } from '@/models/programa'
import Button from 'primevue/button'
import { ref } from 'vue'

const filtroAreaSeleccionada = ref(null)
const mostrarDialog = ref(false)
const programaListRef = ref<typeof ProgramaList | null>(null)
const programaEdit = ref<any>(null)

function handleCreate() {
  programaEdit.value = null
  mostrarDialog.value = true
}

function handleEdit(programa: Programa) {
  const programaParaEditar = { ...programa }
  if (programaParaEditar.fechaInicio && typeof programaParaEditar.fechaInicio === 'string') {
    programaParaEditar.fechaInicio = new Date(programaParaEditar.fechaInicio)
  }
  programaEdit.value = programaParaEditar
  mostrarDialog.value = true
}

function handleCloseDialog() {
  mostrarDialog.value = false
}

function handleGuardar() {
  programaListRef.value?.obtenerLista()
}
</script>

<template>
  <div class="mx-2 mt-6 md:m-7">
    <h2>Programas</h2>
    <Button label="Crear Nuevo" icon="pi pi-plus" @click="handleCreate" />
    <ProgramaList ref="programaListRef" :filtroArea="filtroAreaSeleccionada" @edit="handleEdit" />
    <ProgramaSave
      :mostrar="mostrarDialog"
      :programa="programaEdit"
      :modoEdicion="!!programaEdit"
      @guardar="handleGuardar"
      @close="handleCloseDialog"
    />
  </div>
</template>

<style scoped></style>
