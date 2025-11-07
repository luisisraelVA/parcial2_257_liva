<script setup lang="ts">
import type { NivelAcademico } from '@/models/nivelAcademico'
import type { Programa } from '@/models/programa'
import http from '@/plugins/axios'
import { Button, Calendar, Dialog, InputNumber, InputText, Select } from 'primevue'
import { computed, ref, watch } from 'vue'

const ENDPOINT = 'programas'
const props = defineProps({
  mostrar: Boolean,
  programa: {
    type: Object as () => Programa,
    default: () => ({}) as Programa,
  },
  modoEdicion: Boolean,
})

const emit = defineEmits(['guardar', 'close'])

const nivelesAcademicos = ref<NivelAcademico[]>([])

const dialogVisible = computed({
  get: () => props.mostrar,
  set: (value) => {
    if (!value) emit('close')
  },
})

const programa = ref<Programa>({ ...props.programa })
const idnivelAcademico = ref<number>(0)

async function obtenernivelAcademico() {
  nivelesAcademicos.value = await http.get('niveles-academicos').then((response) => response.data)
}

const opcionesEstado = [
  { id: 'PLANIFICACION', estados: 'En Planificación' },
  { id: 'CURSO', estados: 'En curso' },
  { id: 'FINALIZADO', estados: 'Finalizado' },
]

const opcionesArea = [
  { id: 'DERECHO', areas: 'Derecho' },
  { id: 'INGENIERIA', areas: 'Ingenieria' },
  { id: 'ECONOMIA', areas: 'Economia' },
  { id: 'SALUD', areas: 'Salud' },
]

async function handleSave() {
  try {
    const body = {
      idnivelAcademico: idnivelAcademico.value,
      nombre: programa.value.nombre,
      descripcion: programa.value.descripcion,
      version: programa.value.version,
      duracionMeses: programa.value.duracionMeses,
      costo: programa.value.costo,
      fechaInicio: programa.value.fechaInicio,
      estado: programa.value.estado,
      areaConocimiento: programa.value.areaConocimiento,
    }
    if (props.modoEdicion) {
      await http.patch(`${ENDPOINT}/${programa.value.id}`, body)
    } else {
      await http.post(ENDPOINT, body)
    }
    emit('guardar')
    programa.value = {} as Programa
    dialogVisible.value = false
  } catch (error: any) {
    alert(error?.response?.data?.message)
  }
}

watch(
  () => props.mostrar,
  (nuevoValor) => {
    if (nuevoValor) {
      obtenernivelAcademico()

      if (props.programa?.id) {
        programa.value = {
          ...props.programa,
          nivelAcademico: props.programa.nivelAcademico || { id: 0 },
          fechaInicio: props.programa.fechaInicio ? new Date(props.programa.fechaInicio) : null,
        } as Programa
        idnivelAcademico.value = programa.value.nivelAcademico?.id ?? 0
      } else {
        idnivelAcademico.value = 0
        programa.value = { nivelAcademico: { id: 0 }, estado: 'En Planificación' } as Programa
      }
    }
  },
)
</script>

<template>
  <div class="card flex justify-center">
    <Dialog
      v-model:visible="dialogVisible"
      :header="props.modoEdicion ? 'Editar' : 'Crear'"
      style="width: 25rem"
    >
      <div class="flex items-center gap-4 mb-4">
        <label for="niveles-academicos" class="font-semibold w-3">Nivel Academico</label>
        <Select
          id="niveles-academicos"
          v-model="idnivelAcademico"
          :options="nivelesAcademicos"
          optionLabel="nombre"
          optionValue="id"
          class="flex-auto"
          placeholder="Seleccione un nivel"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="nombre" class="font-semibold w-3">Nombre</label>
        <InputText
          id="nombre"
          v-model="programa.nombre"
          class="flex-auto"
          autocomplete="off"
          maxlength="100"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="descripcion" class="font-semibold w-3">Descripción</label>
        <InputText
          id="descripcion"
          v-model="programa.descripcion"
          class="flex-auto"
          autocomplete="off"
          maxlength="2000"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="version" class="font-semibold w-3">Versión</label>
        <InputNumber
          id="version"
          v-model.number="programa.version"
          class="flex-auto"
          autocomplete="off"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="duracionMeses" class="font-semibold w-3">Duracion en Meses</label>
        <InputNumber
          id="duracionMeses"
          v-model.number="programa.duracionMeses"
          class="flex-auto"
          autocomplete="off"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="costo" class="font-semibold w-3">Costo</label>
        <InputNumber
          id="costo"
          v-model="programa.costo"
          class="flex-auto"
          autocomplete="off"
          mode="decimal"
          :minFractionDigits="2"
          :maxFractionDigits="2"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="fechaInicio" class="font-semibold w-3">Fecha de Inicio</label>
        <Calendar
          id="fechaInicio"
          v-model="programa.fechaInicio"
          class="flex-auto"
          autocomplete="off"
          dateFormat="dd/mm/yy"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="estado" class="font-semibold w-3">Estado</label>
        <Select
          v-model="programa.estado"
          :options="opcionesEstado"
          optionLabel="estados"
          optionValue="estados"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="areaconocimiento" class="font-semibold w-3">Area Conocimineto</label>
        <Select
          v-model="programa.areaConocimiento"
          :options="opcionesArea"
          optionLabel="areas"
          optionValue="areas"
        />
      </div>
      <div class="flex justify-end gap-2">
        <Button
          type="button"
          label="Cancelar"
          icon="pi pi-times"
          severity="secondary"
          @click="dialogVisible = false"
        ></Button>
        <Button type="button" label="Guardar" icon="pi pi-save" @click="handleSave"></Button>
      </div>
    </Dialog>
  </div>
</template>

<style scoped></style>
