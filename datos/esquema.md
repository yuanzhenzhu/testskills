# Esquema (datos ficticios)
- **unidad:** id, ubicación, energía (kWh), kilometraje (km), estado.
- **estado:** `trabajos_ecm` → `trabajos_ecm_completados` → `eof`.
- **ordenes:** id, información, coche, estado (Emitido / En curso), fecha.
- **historico:** una fila por cambio de estado, con unidad, estado, usuario, ubicación, energía, kilometraje, fecha y documentos.
- **documentos:** nombre, tamaño y URL. Pertenecen a la fila «Trabajos ECM completados» en la que se adjuntaron.
- **limites:** máximo de archivos y MB por archivo (propuestos).
