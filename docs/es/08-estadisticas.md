# Módulo de Estadísticas y Reportes

## Descripción General

El módulo de estadísticas proporciona análisis visual completo del desempeño del taller mediante gráficos interactivos, métricas y exportación de reportes en múltiples formatos.

## Vista Principal

### Filtros Avanzados

#### Sección de Filtros

Panel expandible con opciones de filtrado:

**Selección de Período**:

- Mes actual (predeterminado)
- Últimos 12 meses (selección individual)
- Período personalizado (rango de fechas)

**Filtro por Usuario**:

- Ver todos los usuarios
- Filtrar por usuario específico
- Muestra nombre completo del usuario

**Botón Aplicar Filtros**:

- Actualiza todos los gráficos y métricas
- Muestra periodo y filtros activos

### Paneles de Estadísticas

#### Tarjetas de Resumen (4 principales)

1. **Total de Reparaciones**

   - Número total en el período
   - Crecimiento mensual en porcentaje

2. **Ingresos Totales**

   - Suma de reparaciones completadas
   - Estimación basada en costos

3. **Total de Clientes**

   - Clientes registrados en el período
   - Nuevos vs. recurrentes

4. **Tasa de Completación**
   - Porcentaje de reparaciones finalizadas
   - Indicador de eficiencia

## Pestañas de Análisis

### Pestaña: General

#### Gráfico de Reparaciones Mensuales (Barras)

- Últimos 7 meses visualizados
- Tres series de datos:
  - Total de reparaciones
  - Completadas
  - Canceladas
- Interactivo con tooltips

#### Gráfico de Actividad Semanal (Líneas)

- Últimos 7 días
- Muestra:
  - Reparaciones iniciadas
  - Reparaciones completadas
- Comparación diaria

#### Distribución por Tipo de Equipo (Pie Chart)

- Top 5 tipos de electrodomésticos
- Porcentajes del total
- Colores diferenciados
- Click para detalles

### Pestaña: Por Cliente

Análisis específico por cliente:

- Clientes con más servicios
- Ticket promedio por cliente
- Clientes frecuentes vs. ocasionales
- Distribución geográfica (si aplica)

### Pestaña: Por Técnico

Desempeño individual:

- Reparaciones por técnico
- Tiempo promedio de servicio
- Tasa de completación individual
- Eficiencia comparativa

### Pestaña: Financiero

Análisis de ingresos:

- Ingresos por período
- Costo promedio de reparación
- Distribución de ingresos por tipo de servicio
- Proyección de ingresos

## Sistema de Exportación

### Sección de Exportación General

#### Tipos de Datos Exportables

1. **Tickets**

   - ID, cliente, cédula, fecha
   - Usuario que creó
   - Notas del ticket

2. **Reparaciones**

   - ID, cliente, electrodoméstico
   - Modelo, falla reparada
   - Fechas de inicio y fin
   - Estado actual

3. **Entregas**

   - ID, cliente, fecha de entrega
   - Usuario que entregó
   - Monto pagado
   - Notas de entrega

4. **Clientes**
   - ID, nombre, cédula
   - Teléfonos de contacto
   - Usuario que registró
   - Fecha de registro

#### Formatos de Exportación

- **PDF**: Documento imprimible con tablas formateadas
- **Excel**: Archivo .xlsx con datos tabulados
- **Word**: Documento .docx editable

#### Proceso de Exportación

1. Seleccionar tipo de datos
2. Elegir formato de exportación
3. Los datos exportados respetan los filtros aplicados (período, usuario)
4. Click en "Exportar"
5. Descarga automática del archivo
6. Nombre del archivo incluye fecha y tipo

### Sección de Reportes por Usuario

Panel especializado para analizar actividad individual:

#### Tipos de Reportes

1. **Tickets por Usuario**

   - Todos los tickets creados por un usuario específico
   - Incluye información del cliente
   - Muestra username del usuario

2. **Reparaciones por Usuario**

   - Detalles de reparación creados
   - Cliente y fecha de trabajo
   - Costos asociados

3. **Entregas por Usuario**
   - Entregas realizadas por el usuario
   - Montos recaudados
   - Fechas de entrega

#### Filtros Específicos para Reportes de Usuario

- **Seleccionar Usuario**: Lista de todos los usuarios activos
- **Rango de Fechas**: Período personalizado
  - Fecha de inicio
  - Fecha de fin
- **Tipo de Reporte**: Dropdown con opciones
- **Formato**: PDF, Excel o Word

#### Uso del Reporte por Usuario

1. Expandir sección "Reportes por Usuario"
2. Seleccionar usuario específico
3. Elegir tipo de reporte
4. Definir rango de fechas (opcional)
5. Seleccionar formato de exportación
6. Click en "Generar Reporte"
7. El archivo se descarga con:
   - Nombre del usuario en el filename
   - Período incluido
   - Datos filtrados específicamente

## Gráficos Detallados

### Características de los Gráficos

Todos los gráficos son interactivos y ofrecen:

- **Tooltips**: Información al pasar el mouse
- **Leyendas**: Explicación de colores y series
- **Responsivos**: Se adaptan al tamaño de pantalla
- **Animaciones**: Transiciones suaves al cargar
- **Colores diferenciados**: Paleta profesional

### Gráfico de Barras (Reparaciones Mensuales)

- Eje X: Meses
- Eje Y: Cantidad de reparaciones
- Barras agrupadas por categoría
- Grid para facilitar lectura

### Gráfico de Líneas (Actividad Semanal)

- Eje X: Días de la semana
- Eje Y: Cantidad
- Líneas suavizadas
- Puntos marcadores en cada día

### Gráfico Circular (Distribución de Equipos)

- Segmentos proporcionales
- Etiquetas con porcentajes
- Colores vibrantes diferenciados
- Leyenda lateral

### Gráfico de Área (Ingresos)

- Visualización de tendencia
- Área sombreada bajo la curva
- Comparación de períodos

## Filtrado Dinámico

### Actualización en Tiempo Real

- Los filtros afectan:
  - Todas las tarjetas de resumen
  - Todos los gráficos
  - Datos disponibles para exportación

### Persistencia de Filtros

- Los filtros se mantienen al cambiar de pestaña
- Se resetean solo al limpiar explícitamente
- Indicador visual de filtros activos

## Vista Móvil

### Adaptación Responsive

En dispositivos móviles:

- **Tarjetas de estadísticas**: Vista en columna única
- **Gráficos**: Tamaño optimizado para pantalla pequeña
- **Tablas**: Scroll horizontal habilitado
- **Filtros**: Panel colapsable para ahorrar espacio
- **Exportación**: Botones adaptados al ancho de pantalla

### Componente MobileStatsView

Vista especializada para móviles con:

- Navegación por tabs simplificada
- Gráficos compactos pero legibles
- Acceso rápido a funciones principales

## Formato de Archivos Exportados

### PDF

- **Título**: Tipo de reporte y período
- **Tabla**: Datos formateados con bordes
- **Pie de página**: Fecha de generación y página
- **Fuente**: Arial o similar, tamaño legible

### Excel

- **Hoja 1**: Datos tabulados
- **Encabezados**: En negrita
- **Formato**: Fechas y números correctamente tipados
- **Anchos**: Columnas auto-ajustadas
- **Filtros**: Habilitados en primera fila

### Word

- **Tabla**: Bordes visibles
- **Formato**: Profesional y limpio
- **Estilos**: Consistentes en todo el documento

## Mejores Prácticas

### Para Administradores

- ✅ Revisar estadísticas semanalmente
- ✅ Comparar períodos similares para análisis de tendencias
- ✅ Exportar reportes mensuales para archivo
- ✅ Analizar desempeño por técnico regularmente
- ✅ Identificar tipos de equipos más comunes
- ✅ Usar datos para toma de decisiones

### Para Generación de Reportes

- ✅ Definir claramente el período de análisis
- ✅ Aplicar filtros antes de exportar
- ✅ Verificar que los datos exportados sean correctos
- ✅ Nombrar archivos de forma descriptiva
- ✅ Archivar reportes mensualmente

## Consejos

💡 **Período**: Use "Mes actual" para seguimiento diario y "Personalizado" para análisis específicos

💡 **Exportación**: Exporte en Excel para análisis adicional en hojas de cálculo

💡 **Filtros**: Combine filtro de período + usuario para evaluaciones de desempeño

💡 **Comparación**: Use los gráficos mensuales para identificar tendencias estacionales

💡 **Reportes por Usuario**: Útiles para evaluaciones de personal y cálculo de comisiones

## Solución de Problemas

### Los gráficos no muestran datos

- **Causa**: No hay datos en el período seleccionado
- **Solución**: Amplíe el rango de fechas o cambie a "Todos"

### Error al exportar

- **Causa**: Datos vacíos o filtros muy restrictivos
- **Solución**: Verifique que hay datos con los filtros actuales

### El reporte por usuario está vacío

- **Causa**: El usuario no ha registrado actividad en el período
- **Solución**: Verifique el rango de fechas o seleccione otro usuario

### Los números no coinciden con expectativas

- **Causa**: Filtros activos están limitando los datos
- **Solución**: Revise los filtros aplicados en la parte superior
