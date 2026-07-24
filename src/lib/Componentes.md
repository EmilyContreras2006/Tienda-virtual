# Documentación de Componentes UI

## Índice

1. [Input](#1-input)
2. [InputRange](#2-inputrange)
3. [Select](#3-select)
4. [Table](#4-table)
5. [Modal](#5-modal)
6. [Button](#6-button)
7. [Toast](#7-toast)
8. [Tooltip](#8-tooltip)
9. [Tabs](#9-tabs)
10. [Accordion](#10-accordion)
11. [Sidebar](#11-sidebar)
12. [Carousel](#12-carousel)
13. [Toggle](#13-toggle)
14. [Uploader](#14-uploader)
15. [Stepper](#15-stepper)

---

## 1. Input

### Código fuente
`src/lib/components/Input.svelte`

### Uso básico
```svelte
<script>
  import { Input } from '$lib';
  let texto = $state('');
</script>

<Input bind:value={texto} placeholder="Escribe algo..." />
```

### Uso avanzado (validaciones)
```svelte
<Input
  bind:value={texto}
  type="alphanumeric"
  maxLength={20}
  minLength={3}
  required={true}
  pattern="^[a-zA-Z0-9]+$"
  patternMessage="Solo alfanumérico"
  placeholder="Nombre de usuario..."
  allowSpecialChars={false}
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `value` | `string` | `''` | Valor del input (bindeable) |
| `placeholder` | `string` | `'Escribe aquí...'` | Texto guía |
| `type` | `'alphanumeric' \| 'text' \| 'number' \| 'email' \| 'url' \| 'tel'` | `'alphanumeric'` | Tipo de validación de contenido |
| `allowSpecialChars` | `boolean` | `true` | Permitir caracteres especiales |
| `minLength` | `number` | `0` | Mínimo de caracteres |
| `maxLength` | `number` | `100` | Máximo de caracteres |
| `pattern` | `string` | `''` | Expresión regular para validar |
| `patternMessage` | `string` | `'Formato inválido'` | Mensaje si no cumple pattern |
| `required` | `boolean` | `false` | Campo obligatorio |
| `disabled` | `boolean` | `false` | Deshabilitar input |
| `readonly` | `boolean` | `false` | Solo lectura |
| `width` | `number` | `100` | Ancho en porcentaje |
| `paddingY` | `number` | `14` | Padding vertical en px |
| `errorMessage` | `string` | `'Dato inválido'` | Mensaje de error genérico |
| `autocomplete` | `string` | `'off'` | Atributo autocomplete HTML |
| `name` | `string` | `''` | Atributo name HTML |
| `oninput` | `(value: string) => void` | - | Callback al escribir |

---

## 2. InputRange

### Código fuente
`src/lib/components/InputRange.svelte`

### Uso básico
```svelte
<script>
  import { InputRange } from '$lib';
  let inicio = $state(null);
  let fin = $state(null);
</script>

<InputRange bind:startDay={inicio} bind:endDay={fin} />
```

### Uso avanzado
```svelte
<InputRange
  bind:startDay={inicio}
  bind:endDay={fin}
  color="#d169ff"
  allowPast={false}
  allowFuture={true}
  required={true}
  disabled={false}
  minDate="2024-01-01"
  maxDate="2026-12-31"
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `startDay` | `number \| null` | `null` | Día de inicio (bindable) |
| `endDay` | `number \| null` | `null` | Día de fin (bindable) |
| `month` | `number` | `mes actual` | Mes seleccionado (bindable) |
| `year` | `number` | `año actual` | Año seleccionado (bindable) |
| `color` | `string` | `'#d169ff'` | Color del rango |
| `allowPast` | `boolean` | `false` | Permitir fechas pasadas |
| `allowFuture` | `boolean` | `true` | Permitir fechas futuras |
| `minDate` | `string` | `''` | Fecha mínima (YYYY-MM-DD) |
| `maxDate` | `string` | `''` | Fecha máxima (YYYY-MM-DD) |
| `required` | `boolean` | `false` | Requerir selección |
| `disabled` | `boolean` | `false` | Deshabilitar componente |
| `onchange` | `(range) => void` | - | Callback al cambiar rango |

---

## 3. Select

### Código fuente
`src/lib/components/Select.svelte`

### Uso básico
```svelte
<script>
  import { Select } from '$lib';
  let seleccion = $state(null);
  const items = [
    { id: 1, label: 'Opción 1' },
    { id: 2, label: 'Opción 2' }
  ];
</script>

<Select {items} bind:selected={seleccion} />
```

### Uso avanzado
```svelte
<Select
  {items}
  bind:selected={seleccion}
  multiple={true}
  searchable={true}
  required={true}
  maxSelections={5}
  minSelections={1}
  placeholder="Elige opciones..."
  allowClear={true}
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `items` | `Array<{id, label}>` | `[]` | Opciones del select |
| `selected` | `string \| string[] \| null` | `null` | Valor seleccionado (bindable) |
| `multiple` | `boolean` | `false` | Modo selección múltiple |
| `searchable` | `boolean` | `true` | Habilitar buscador |
| `required` | `boolean` | `false` | Campo obligatorio |
| `disabled` | `boolean` | `false` | Deshabilitar componente |
| `maxSelections` | `number` | `0` | Máx. selecciones (0 = ilimitado) |
| `minSelections` | `number` | `0` | Mín. selecciones requeridas |
| `allowClear` | `boolean` | `true` | Permitir limpiar selección |
| `width` | `number` | `100` | Ancho en porcentaje |
| `placeholder` | `string` | `'Seleccione...'` | Texto placeholder |
| `onchange` | `(selected) => void` | - | Callback al cambiar |

---

## 4. Table

### Código fuente
`src/lib/components/Table.svelte`

### Uso básico
```svelte
<script>
  import { Table } from '$lib';
  let datos = $state([
    { nombre: 'Juan', edad: 25 }
  ]);
  const columnas = [
    { clave: 'nombre', etiqueta: 'Nombre', conFiltro: true, tipo: 'texto' },
    { clave: 'edad', etiqueta: 'Edad', conFiltro: false, tipo: 'numero' }
  ];
</script>

<Table columns={columnas} rows={datos} />
```

### Uso avanzado
```svelte
<Table
  columns={columnas}
  bind:rows={datos}
  searchable={true}
  editable={true}
  deletable={true}
  pageSize={10}
  maxHeight={400}
  width={100}
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `columns` | `Array<{clave, etiqueta, conFiltro, tipo}>` | `[]` | Definición de columnas |
| `rows` | `Array<Record<string, any>>` | `[]` | Filas de datos (bindable) |
| `searchable` | `boolean` | `true` | Mostrar buscador global |
| `editable` | `boolean` | `false` | Celdas editables inline |
| `deletable` | `boolean` | `true` | Mostrar botón eliminar fila |
| `width` | `number` | `100` | Ancho en porcentaje |
| `maxHeight` | `number` | `350` | Altura máxima en px |
| `pageSize` | `number` | `5` | Filas por página |
| `onrowdelete` | `(index, row) => void` | - | Callback al eliminar fila |

---

## 5. Modal

### Código fuente
`src/lib/components/Modal.svelte`

### Uso básico
```svelte
<script>
  import { Modal } from '$lib';
  let visible = $state(false);
</script>

<button onclick={() => visible = true}>Abrir Modal</button>

<Modal bind:visible title="Mi Modal">
  <!-- contenido opcional -->
</Modal>
```

### Uso avanzado
```svelte
<Modal
  bind:visible
  variant="success"
  title="Operación exitosa"
  subtitle="Transacción completada"
  body="Los cambios se han guardado correctamente."
  centered={true}
  buttons={[
    { texto: 'Aceptar', tipo: 'primario' }
  ]}
  buttonColor="#AE6ABF"
  overlayColor="#000000"
  overlayOpacity={0.6}
  backgroundColor="#ffffff"
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `visible` | `boolean` | `true` | Mostrar/ocultar modal (bindable) |
| `variant` | `'base' \| 'success' \| 'error' \| 'info'` | `'base'` | Variante visual |
| `title` | `string` | `'Título del Modal'` | Título |
| `subtitle` | `string` | `''` | Subtítulo |
| `body` | `string` | `''` | Texto del cuerpo |
| `centered` | `boolean` | `false` | Forzar alineación centrada |
| `buttons` | `Array<{texto, tipo}>` | `[]` | Botones del footer |
| `buttonColor` | `string` | `'#AE6ABF'` | Color de botones primarios |
| `overlayColor` | `string` | `'#000000'` | Color del overlay |
| `overlayOpacity` | `number` | `0.6` | Opacidad del overlay |
| `backgroundColor` | `string` | `'#ffffff'` | Color de fondo del modal |
| `customIcon` | `string` | `''` | SVG personalizado para ícono |
| `children` | `Snippet` | - | Slot para contenido adicional |
| `onclose` | `() => void` | - | Callback al cerrar |
| `onbuttonclick` | `(boton) => void` | - | Callback al hacer clic en botón |

---

## 6. Button

### Código fuente
`src/lib/components/Button.svelte`

### Uso básico
```svelte
<script>
  import { Button } from '$lib';
</script>

<Button text="Click aquí" />
```

### Uso avanzado
```svelte
<Button
  text="Guardar Cambios"
  variant="primario"
  color="#ae6abf"
  size="lg"
  fullWidth={true}
  disabled={false}
  iconLeft="<svg>...</svg>"
  iconRight="<svg>...</svg>"
  onclick={() => alert('Guardado')}
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `text` | `string` | `'Presionar Aquí'` | Texto del botón |
| `variant` | `'primario' \| 'secundario' \| 'info'` | `'primario'` | Estilo visual |
| `color` | `string` | `'#ae6abf'` | Color del componente |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tamaño |
| `fullWidth` | `boolean` | `false` | Ancho completo |
| `disabled` | `boolean` | `false` | Deshabilitar |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Tipo HTML |
| `iconLeft` | `string` | `''` | SVG ícono izquierda |
| `iconRight` | `string` | `''` | SVG ícono derecha |
| `onclick` | `() => void` | - | Callback al hacer clic |

---

## 7. Toast

### Código fuente
`src/lib/components/Toast.svelte`

### Uso básico
```svelte
<script>
  import { Toast } from '$lib';
  let notificaciones = $state([]);
</script>

<Toast bind:toasts={notificaciones} />
<button onclick={() => notificaciones = [...notificaciones, { id: Date.now(), title: 'Éxito', type: 'success' }]}>
  Mostrar Toast
</button>
```

### Uso avanzado
```svelte
<Toast
  bind:toasts={notificaciones}
  duration={5}
  position="top-right"
  maxVisible={3}
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `toasts` | `Array<{id, title, type, animation?, neon?, color?}>` | `[]` | Lista de notificaciones (bindable) |
| `duration` | `number` | `4` | Duración en segundos |
| `position` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left' \| 'top-center'` | `'top-right'` | Posición en pantalla |
| `maxVisible` | `number` | `5` | Máx. notificaciones visibles |

---

## 8. Tooltip

### Código fuente
`src/lib/components/Tooltip.svelte`

### Uso básico
```svelte
<script>
  import { Tooltip } from '$lib';
</script>

<Tooltip text="Pasa el cursor" title="Info" description="Descripción aquí" />
```

### Uso avanzado
```svelte
<Tooltip
  text="Más información"
  title="Título del Tooltip"
  subtitle="Subtítulo opcional"
  description="Descripción detallada del contenido."
  bgColor="#1E1E1E"
  btnColor="#ae6abf"
  borderRadius={16}
  position="bottom"
  showTitle={true}
  showSubtitle={true}
  showDescription={true}
  showMedia={false}
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `text` | `string` | `'Pasa el cursor aquí'` | Texto del botón disparador |
| `title` | `string` | `'Título del Tooltip'` | Título del tooltip |
| `subtitle` | `string` | `'Subtítulo'` | Subtítulo |
| `description` | `string` | `'Descripción...'` | Descripción |
| `bgColor` | `string` | `'#1E1E1E'` | Color de fondo |
| `btnColor` | `string` | `'#ae6abf'` | Color del botón |
| `borderRadius` | `number` | `16` | Radio del borde (px) |
| `position` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | Posición del tooltip |
| `mediaSrc` | `string` | `''` | URL de imagen/video |
| `isVideo` | `boolean` | `false` | Si el media es video |
| `showTitle` | `boolean` | `true` | Mostrar título |
| `showSubtitle` | `boolean` | `true` | Mostrar subtítulo |
| `showDescription` | `boolean` | `true` | Mostrar descripción |
| `showMedia` | `boolean` | `true` | Mostrar multimedia |

---

## 9. Tabs

### Código fuente
`src/lib/components/Tabs.svelte`

### Uso básico
```svelte
<script>
  import { Tabs } from '$lib';
  let tabs = $state([
    { id: 1, label: 'Perfil', active: true },
    { id: 2, label: 'Ajustes', active: false }
  ]);
</script>

<Tabs bind:tabs variant="linea" />
```

### Uso avanzado
```svelte
<Tabs bind:tabs variant="pills">
  {#snippet children({ tab })}
    {#if tab.id === 1}
      <p>Contenido del perfil...</p>
    {:else}
      <p>Contenido de ajustes...</p>
    {/if}
  {/snippet}
</Tabs>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `tabs` | `Array<{id, label, active?}>` | `[{id:1, label:'Tab 1', active:true}]` | Lista de tabs (bindable) |
| `variant` | `'linea' \| 'pills'` | `'linea'` | Estilo visual |
| `children` | `Snippet<[{tab, index}]>` | - | Slot para contenido por tab |

---

## 10. Accordion

### Código fuente
`src/lib/components/Accordion.svelte`

### Uso básico
```svelte
<script>
  import { Accordion } from '$lib';
  let items = $state([
    { id: 1, title: 'Sección 1', content: 'Contenido 1', open: false, color: '#ffffff' }
  ]);
</script>

<Accordion bind:items />
```

### Uso avanzado
```svelte
<Accordion
  bind:items
  allowMultiple={true}
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `items` | `Array<{id, title, content, open?, color?}>` | `[{...}]` | Items del acordeón (bindable) |
| `allowMultiple` | `boolean` | `false` | Permitir múltiples abiertos |

---

## 11. Sidebar

### Código fuente
`src/lib/components/Sidebar.svelte`

### Uso básico
```svelte
<script>
  import { Sidebar } from '$lib';
  let items = [{ id: 1, label: 'Inicio' }];
  let seleccion = $state('');
</script>

<Sidebar {items} bind:selected={seleccion} />
```

### Uso avanzado
```svelte
<Sidebar
  {items}
  bind:selected={seleccion}
  bgColor="#1a1a1a"
  accentColor="#ae6abf"
  position="left"
  bind:open={abierto}
  widthOpen={220}
  widthClosed={70}
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `items` | `Array<{id, label}>` | `[{id:1, label:'Opción 1'}]` | Opciones del menú |
| `selected` | `string` | `''` | Opción seleccionada (bindable) |
| `bgColor` | `string` | `'#1a1a1a'` | Color de fondo |
| `accentColor` | `string` | `'#ae6abf'` | Color de selección |
| `position` | `'left' \| 'right'` | `'left'` | Posición lateral |
| `open` | `boolean` | `true` | Expandido o colapsado (bindable) |
| `widthOpen` | `number` | `220` | Ancho cuando está expandido (px) |
| `widthClosed` | `number` | `70` | Ancho cuando está colapsado (px) |

---

## 12. Carousel

### Código fuente
`src/lib/components/Carousel.svelte`

### Uso básico
```svelte
<script>
  import { Carousel } from '$lib';
  let slides = $state([
    { id: 1, image: 'https://ejemplo.com/img.jpg', title: 'Slide 1' }
  ]);
</script>

<Carousel bind:slides />
```

### Uso avanzado
```svelte
<Carousel
  bind:slides
  autoPlay={true}
  interval={5}
  showArrows={true}
  showIndicators={true}
  showInfo={true}
  showButton={true}
  arrowColor="#ae6abf"
  arrowOpacity={0.8}
  alignY="justify-center"
  alignX="items-center"
  width={600}
  height={350}
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `slides` | `Array<{id, title?, description?, image, buttonText?, textColor?, buttonColor?}>` | `[]` | Slides del carrusel (bindable) |
| `autoPlay` | `boolean` | `true` | Reproducción automática |
| `interval` | `number` | `4` | Segundos entre slides |
| `showArrows` | `boolean` | `true` | Mostrar flechas |
| `showIndicators` | `boolean` | `true` | Mostrar indicadores |
| `showInfo` | `boolean` | `true` | Mostrar info textual |
| `showButton` | `boolean` | `true` | Mostrar botón en slide |
| `arrowColor` | `string` | `'#ae6abf'` | Color de flechas |
| `arrowOpacity` | `number` | `0.8` | Opacidad de flechas |
| `alignY` | `string` | `'justify-center'` | Alineación vertical |
| `alignX` | `string` | `'items-center'` | Alineación horizontal |
| `width` | `number` | `450` | Ancho del carrusel (px) |
| `height` | `number` | `300` | Alto del carrusel (px) |
| `onchange` | `(index) => void` | - | Callback al cambiar slide |

---

## 13. Toggle

### Código fuente
`src/lib/components/Toggle.svelte`

### Uso básico
```svelte
<script>
  import { Toggle } from '$lib';
  let activo = $state(false);
</script>

<Toggle bind:active={activo} />
```

### Uso avanzado
```svelte
<Toggle
  bind:active={activo}
  colorOn="#22c55e"
  colorOff="#3f3f46"
  size={100}
  disabled={false}
  label="Wifi"
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `active` | `boolean` | `false` | Estado activo/inactivo (bindable) |
| `colorOn` | `string` | `'#ae6abf'` | Color cuando está activo |
| `colorOff` | `string` | `'#3f3f46'` | Color cuando está inactivo |
| `size` | `number` | `80` | Ancho en px |
| `disabled` | `boolean` | `false` | Deshabilitar interacción |
| `label` | `string` | `''` | Texto debajo del toggle |
| `onchange` | `(value: boolean) => void` | - | Callback al cambiar |

---

## 14. Uploader

### Código fuente
`src/lib/components/Uploader.svelte`

### Uso básico
```svelte
<script>
  import { Uploader } from '$lib';
</script>

<Uploader text="Arrastra tu archivo aquí" />
```

### Uso avanzado
```svelte
<Uploader
  text="Sube tu CV"
  borderColor="#ae6abf"
  accept=".pdf,.doc"
  maxSizeMB={10}
  multiple={true}
  width={500}
  height={300}
  disabled={false}
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `text` | `string` | `'Sube aquí tu archivo'` | Texto guía |
| `borderColor` | `string` | `'#ae6abf'` | Color del borde y botón |
| `iconColor` | `string` | `'#666666'` | Color del ícono |
| `width` | `number` | `400` | Ancho en px |
| `height` | `number` | `250` | Alto en px |
| `accept` | `string` | `''` | Tipos de archivo aceptados |
| `maxSizeMB` | `number` | `0` | Tamaño máximo en MB (0 = ilimitado) |
| `multiple` | `boolean` | `false` | Permitir múltiples archivos |
| `disabled` | `boolean` | `false` | Deshabilitar componente |
| `onfilechange` | `(files: FileList) => void` | - | Callback al seleccionar archivos |

---

## 15. Stepper

### Código fuente
`src/lib/components/Stepper.svelte`

### Uso básico
```svelte
<script>
  import { Stepper } from '$lib';
  let paso = $state(1);
</script>

<Stepper bind:current={paso} />
```

### Uso avanzado
```svelte
<Stepper
  steps={[
    { id: 1, label: 'Inicio' },
    { id: 2, label: 'Detalles' },
    { id: 3, label: 'Revisión' },
    { id: 4, label: 'Finalizado' }
  ]}
  bind:current={paso}
  activeColor="#ae6abf"
  backColor="#000000"
  nextColor="#ae6abf"
  description="Completa cada paso para continuar."
  allowSkip={true}
/>
```

### Props de validación

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `steps` | `Array<{id, label}>` | `4 pasos predeterminados` | Pasos del stepper |
| `current` | `number` | `1` | Paso actual (bindable) |
| `activeColor` | `string` | `'#ae6abf'` | Color de paso activo |
| `backColor` | `string` | `'#000000'` | Color botón "Volver" |
| `nextColor` | `string` | `'#ae6abf'` | Color botón "Siguiente" |
| `description` | `string` | `'Descripción del paso actual.'` | Texto descriptivo |
| `allowSkip` | `boolean` | `false` | Permitir saltar pasos |
| `onchange` | `(step: number) => void` | - | Callback al cambiar paso |

---

## Instalación y uso

Todos los componentes se exportan desde `$lib`:

```svelte
<script>
  import { Input, Button, Modal, Table } from '$lib';
  // ...
</script>
```

Cada componente es **totalmente independiente** y mantiene sus propios estilos encapsulados (scoped styles). No requieren dependencias externas adicionales más allá de Svelte 5.
