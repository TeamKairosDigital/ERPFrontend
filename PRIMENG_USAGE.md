# PrimeNG Usage Guide

## Objetivo
Este proyecto estandariza toda la interfaz con componentes PrimeNG (tema Lara Light/Dark). Este documento resume patrones y módulos usados para mantener consistencia y facilitar nuevas pantallas.

## Theming
- Tema dinámico gestionado por `ThemeService` que intercambia entre `lara-light-blue` y `lara-dark-blue` modificando el `<link id="theme-css">` en `index.html`.
- No se persiguen overrides profundos; sólo ajustes mínimos en `assets/styles/overrides.scss`.
- Clase `.badge-primary` conservada para pequeños contadores donde `p-tag` no encaja.

## Módulos Globales Clave
Layout (`LayoutModule`):
- Navigation: `PanelMenuModule`
- Topbar: `ToolbarModule`, `AvatarModule`, `OverlayPanelModule`, `TooltipModule`, `ButtonModule`
- Uso general: `InputTextModule`, `DropdownModule`, `TableModule`, `DialogModule`, `CheckboxModule`, `ToastModule`, `TagModule`
Auth (`AuthModule`):
- Formularios login: `CardModule`, `InputTextModule`, `PasswordModule`, `CheckboxModule`, `ButtonModule`
Employees (`EmployeesModule`):
- Listado: `TableModule`, `ToolbarModule`, `DropdownModule`, `TagModule`, `DialogModule`, `ButtonModule`, `InputTextModule`, `CheckboxModule`

## Patrones UI
### Tablas (`p-table`)
- Usar `p-table` con plantillas `header`, `body` y `emptymessage`.
- Paginación controlada por `(onPage)` => método que derive página: `Math.floor(event.first / event.rows) + 1`.
- Campos booleanos: `p-tag` con severities `success` / `secondary`.

### Formularios
- Inputs: `pInputText` / `p-password` con `[feedback]="false"` para login.
- Selects: `p-dropdown` con objetos `{ label, value }`.
- Checkboxes: `p-checkbox` modo `binary`.
- Botones: siempre `pButton`; estilos secundarios con `p-button-outlined` o `p-button-text`.

### Barra Superior
- `p-toolbar` con dos grupos: `.p-toolbar-group-start` y `.p-toolbar-group-end`.
- Avatar de usuario: `p-avatar` + `p-overlayPanel` para menú contextual.
- Toggle tema: botón circular `p-button-text` + icono `pi-moon/pi-sun`.

### Sidebar
- `p-panelMenu` generado desde `NavigationService`. Badges numéricos agregados al label entre paréntesis.
- Para badges más elaborados, se puede migrar a `label` con `<span>` mediante `PanelMenu` templating en el futuro.

### Diálogos
- Formularios de creación/edición en `p-dialog` con `[modal]="true"` y botones en footer.
- Validación reactiva estándar Angular.

### Notificaciones
- `p-toast` global en módulos que lo requieran. Usar `MessageService.add({severity, summary, detail})`.

## Buenas Prácticas
- Evitar CSS estructural custom: apoyarse en PrimeFlex (`p-d-flex`, `p-ai-center`, `p-jc-between`, `p-m-#`, `p-p-#`).
- Preferir componentes especializados (`p-tag` antes que span con clases) para garantizar consistencia de tema.
- Los iconos siempre con `pi pi-<nombre>`.
- No duplicar lógica de paginación; centralizar en servicio cuando haya tablas complejas.

## Añadir Nuevos Módulos
1. Identificar componentes Prime necesarios (tabla, formulario, overlay, etc.).
2. Importar módulos en el módulo Angular correspondiente.
3. Usar PrimeFlex para espaciados básicos; si algo se repite mucho, evaluar un pequeño util SCSS (pero documentarlo aquí).

## Tema / Accesibilidad
- Mantener contraste: usar `p-tag` en lugar de badges custom para estados.
- Revisar en Dark/Light tras cada cambio visual.

## Futuras Mejoras Sugeridas
- Template personalizado para PanelMenu con badges como `p-badge`.
- Servicio central para export CSV con spinner integrado.
- Directiva para auto-focus primer campo en diálogos.

## Referencias
- PrimeNG Docs: https://primeng.org
- PrimeFlex Docs: https://primeflex.org

---
Última actualización: (auto)