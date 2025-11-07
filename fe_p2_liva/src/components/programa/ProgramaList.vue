<script setup lang="ts">
import type { Programa } from '@/models/programa'
import http from '@/plugins/axios'
import { Button, Dialog, InputGroup, InputGroupAddon, InputText } from 'primevue'
import { computed, onMounted, ref } from 'vue'

const ENDPOINT = 'programas'
const programas = ref<Programa[]>([])
const programasDelete = ref<Programa | null>(null)
const mostrarConfirmDialog = ref<boolean>(false)
const busqueda = ref<string>('')
const emit = defineEmits(['edit'])

const programasFiltrados = computed(() => {
  const termino = busqueda.value.toLowerCase()
  return programas.value.filter(
    (programa) =>
      (programa.nombre ?? '').toLowerCase().includes(termino) ||
      (programa.descripcion ?? '').toLowerCase().includes(termino) ||
      (programa.estado ?? '').toLowerCase().includes(termino) ||
      (programa.version?.toString() ?? '').includes(termino) ||
      (programa.duracionMeses?.toString() ?? '').includes(termino) ||
      (programa.costo?.toString() ?? '').includes(termino) ||
      (programa.areaConocimiento?.toString() ?? '').includes(termino),
  )
})
const props = defineProps<{
  filtroArea: string | null
}>()

async function obtenerLista() {
  let url = ENDPOINT
  if (props.filtroArea) {
    url = `${ENDPOINT}?area=${props.filtroArea}`
  }
  programas.value = await http.get(ENDPOINT).then((response) => response.data)
}

function emitirEdicion(programa: Programa) {
  emit('edit', programa)
}

function mostrarEliminarConfirm(programa: Programa) {
  programasDelete.value = programa
  mostrarConfirmDialog.value = true
}

async function eliminar() {
  await http.delete(`${ENDPOINT}/${programasDelete.value?.id}`)
  obtenerLista()
  mostrarConfirmDialog.value = false
}

onMounted(() => {
  obtenerLista()
})
defineExpose({ obtenerLista })
</script>

<template>
  <div>
    <div class="col-7 pl-0 mt-3">
      <InputGroup>
        <InputGroupAddon><i class="pi pi-search"></i></InputGroupAddon>
        <InputText
          v-model="busqueda"
          type="text"
          placeholder="Buscar por nombre, descripción o estado"
        />
      </InputGroup>
    </div>

    <table>
      <thead>
        <tr>
          <th>Nro.</th>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Versión</th>
          <th>Duracion en Meses</th>
          <th>Costo</th>
          <th>Fecha de Inicio</th>
          <th>Estado</th>
          <th>Area Conocimiento</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(programa, index) in programasFiltrados" :key="programa.id">
          <td>{{ index + 1 }}</td>
          <td>{{ programa.nombre }}</td>
          <td>{{ programa.descripcion }}</td>
          <td>{{ programa.version }}</td>
          <td>{{ programa.duracionMeses }}</td>
          <td>{{ programa.costo }}</td>
          <td>{{ programa.fechaInicio }}</td>
          <td>{{ programa.estado }}</td>
          <td>{{ programa.areaConocimiento }}</td>
          <td>
            <Button icon="pi pi-pencil" aria-label="Editar" text @click="emitirEdicion(programa)" />
            <Button
              icon="pi pi-trash"
              aria-label="Eliminar"
              text
              @click="mostrarEliminarConfirm(programa)"
            />
          </td>
        </tr>
        <tr v-if="programasFiltrados.length === 0">
          <td colspan="4">No se encontraron resultados.</td>
        </tr>
      </tbody>
    </table>

    <Dialog
      v-model:visible="mostrarConfirmDialog"
      header="Confirmar Eliminación"
      :style="{ width: '25rem' }"
    >
      <p>¿Estás seguro de que deseas eliminar el programa {{ programasDelete?.nombre }}?</p>
      <div class="flex justify-end gap-2">
        <Button
          type="button"
          label="Cancelar"
          severity="secondary"
          @click="mostrarConfirmDialog = false"
        />
        <Button type="button" label="Eliminar" @click="eliminar" />
      </div>
    </Dialog>
  </div>
</template>

<style scoped></style>
