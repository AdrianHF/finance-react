/**
 * @file styles.js
 * @component styles
 * @description Centraliza los estilos CSS-in-JS, generadores dinámicos e inyecciones globales de la aplicación.
 *
 * Funcionalidades Clave:
 * - Proporciona objetos de estilos estáticos para tarjetas, tablas, inputs y botones.
 * - Incluye generadores dinámicos para badges de estado y barras de progreso.
 * - Define estilos personalizados con estética inspirada en hojas de cálculo (Excel).
 * - Centraliza reglas tipográficas, de espaciado y colores institucionales.
 * - Exporta inyecciones CSS crudas para resetear elementos nativos (spinners numéricos).
 *
 * @returns {Object} Colección de objetos de estilo y funciones generadoras CSS-in-JS.
 *
 * @public:  getStatusBadgeStyle, tabButtonStyle, tabButtonStyleBuckets, mobileTabButtonStyle, textButtonStyle, excelDropdownStyle, excelCardStyle, excelThStyle, excelTdStyle, excelTrStyle, bucketLabelStyle, metricsHeaderContainer, sectionTitleStyle, placeholderCardStyle, tableCardStyle, thStyle, tdStyle, trHoverStyle, emptyDashStyle, infoIconStyle, progressBarTrackStyle, progressBarFillStyle, numberInputResetCSS
 */

/**
 * @fileoverview Modulo de estilos centralizados de la aplicacion (CSS-in-JS).
 * Contiene objetos de estilos en linea, funciones generadoras de estilo dinámico 
 * e inyecciones CSS globales para asegurar consistencia visual y reutilizacion.
 */

/**
 * Objeto de reglas CSS-in-JS para react.
 * @typedef {Object.<string, string|number>} CSSProperties
 */

/**
 * Genera el estilo visual para los badges de estado de productos/transacciones.
 *
 * @param {'PAGADO'|'POR PAGAR'|'NO DISPONIBLE AUN'|'PRODUCTO INACTIVO'|'NO APLICA'|string} status - Estado actual del elemento.
 * @returns {CSSProperties} Objeto de estilos dinámicos para el badge.
 */
export const getStatusBadgeStyle = (status) => {
  /** @type {CSSProperties} */
  const baseBadgeStyle = {
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '10px',
    fontWeight: '600',
    textTransform: 'uppercase',
    display: 'inline-block',
    textAlign: 'center',
    whiteSpace: 'nowrap',
  };
  switch (status) {
    case 'PAGADO':
      return { ...baseBadgeStyle, backgroundColor: '#c9e7d3', color: '#588157' };
    case 'POR PAGAR':
      return { ...baseBadgeStyle, backgroundColor: '#e9e4ab', color: '#8d402a' };
    case 'NO DISPONIBLE AUN':
      return { ...baseBadgeStyle, backgroundColor: '#f1f5f9', color: '#475569' };
    case 'PRODUCTO INACTIVO':
      return { ...baseBadgeStyle, backgroundColor: '#e2e8f0', color: '#94a3b8' };
    case 'NO APLICA':
      return { ...baseBadgeStyle, backgroundColor: '#cbd5e1', color: '#475569', fontStyle: 'italic' };
    default:
      return { ...baseBadgeStyle, backgroundColor: '#f8f0f0', color: '#8d402a' };
  }
};

/**
 * Estilo para los botones de navegacion en la barra lateral (Sidebar principal).
 *
 * @param {boolean} isActive - Indica si el tab correspondiente esta seleccionado.
 * @returns {CSSProperties} Estilos del boton del sidebar.
 */
export const tabButtonStyle = (isActive) => ({
  width: '100%',
  textAlign: 'left',
  padding: '13px 24px',
  border: 'none',
  borderRadius: '0',
  fontSize: '15px',
  cursor: 'pointer',
  color: '#ffffff',
  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
  fontWeight: isActive ? '600' : 'normal',
  transition: 'background 0.2s',
  margin: 0,
  display: 'block',
  borderLeft: isActive ? '3px solid #465c73' : '3px solid transparent',
});

/**
 * Estilo para los botones de navegacion de Buckets/Proyectos en la barra lateral.
 *
 * @param {boolean} isActive - Indica si la pestaña del bucket esta activa.
 * @returns {CSSProperties} Estilos con esquema de color naranja/coral.
 */
export const tabButtonStyleBuckets = (isActive) => ({
  width: '100%',
  textAlign: 'left',
  padding: '13px 24px',
  border: 'none',
  borderRadius: '0',
  fontSize: '15px',
  cursor: 'pointer',
  color: '#ffffff',
  backgroundColor: isActive ? '#465c73' : 'transparent',
  fontWeight: isActive ? '600' : 'normal',
  transition: 'background 0.2s',
  margin: 0,
  display: 'block',
  borderLeft: isActive ? '3px solid #ffffff' : '3px solid transparent',
});

/**
 * Estilo para los botones de la barra de navegacion inferior en dispositivos moviles.
 *
 * @param {boolean} isActive - Indica si la opcion del menu movil esta seleccionada.
 * @returns {CSSProperties} Estilos optimizados para interaccion tactil y diseño flex.
 */
export const mobileTabButtonStyle = (isActive) => ({
  flex: 1,
  height: '100%',
  background: 'none',
  border: 'none',
  color: isActive ? '#ffffff' : '#cbd5e1',
  fontSize: '10px',
  fontWeight: isActive ? '700' : '400',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  cursor: 'pointer',
  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
});

/**
 * Estilo para botones de texto o toggle (ej: "TODOS LOS PAGOS" vs "MES ACTUAL").
 *
 * @param {boolean} isHighlighted - Controla si el boton se muestra resaltado o neutro.
 * @returns {CSSProperties} Estilos para botones de alternancia.
 */
export const textButtonStyle = (isHighlighted) => ({
  backgroundColor: isHighlighted ? '#465c73' : '#ffffff',
  color: isHighlighted ? '#ffffff' : '#465c73',
  border: '1px solid #465c73',
  borderRadius: '0px',
  padding: '6px 14px',
  fontSize: '13px',
  fontWeight: '500',
  cursor: 'pointer',
  transition: 'all 0.2s',
  outline: 'none',
});

/**
 * Estilos para selectores desplegables con estetica similar a Excel.
 * @type {CSSProperties}
 */
export const excelDropdownStyle = {
  padding: '6px 13px',
  fontSize: '13px',
  fontFamily: 'ui-monospace, monospace',
  fontWeight: '500',
  color: '#465c73',
  backgroundColor: '#ffffff',
  border: '1px solid #465c73',
  borderRadius: '0px',
  cursor: 'pointer',
  outline: 'none',
};

/**
 * Contenedor tipo tarjeta para las tablas con vista inspirada en hojas de calculo.
 * @type {CSSProperties}
 */
export const excelCardStyle = {
  backgroundColor: '#ffffff',
  borderRadius: '0px',
  border: '1px solid #465c73',
  boxShadow: 'none',
  overflow: 'hidden',
};

/**
 * Estilos para encabezados (`<th>`) de tablas estilo Excel.
 * @type {CSSProperties}
 */
export const excelThStyle = {
  padding: '10px 14px',
  fontSize: '11px',
  fontFamily: 'ui-monospace, monospace',
  fontWeight: '700',
  color: '#465c73',
  borderBottom: '2px solid #465c73',
  borderRight: '1px dashed #cbd5e1',
  cursor: 'pointer',
  textAlign: 'left',
  userSelect: 'none',
  whiteSpace: 'nowrap',
};

/**
 * Estilos para celdas de datos (`<td>`) de tablas estilo Excel.
 * @type {CSSProperties}
 */
export const excelTdStyle = {
  padding: '10px 14px',
  fontSize: '13px',
  fontFamily: 'ui-monospace, monospace',
  color: '#334155',
  borderBottom: '1px solid #e2e8f0',
  borderRight: '1px dashed #e2e8f0',
  whiteSpace: 'nowrap',
};

/**
 * Estilos base para las filas (`<tr>`) en vistas tipo Excel.
 * @type {CSSProperties}
 */
export const excelTrStyle = {
  borderBottom: '1px solid #e2e8f0',
  backgroundColor: '#ffffff',
};

/**
 * Estilos para etiquetas pequenas de Buckets / Categorias monetarias.
 * @type {CSSProperties}
 */
export const bucketLabelStyle = {
  backgroundColor: '#ffffff',
  padding: '2px 6px',
  borderRadius: '0px',
  border: '1px dashed #465c73',
  fontSize: '11px',
  fontFamily: 'ui-monospace, monospace',
};

/**
 * Contenedor flex superior para organizar metricas y resumenes financieros.
 * @type {CSSProperties}
 */
export const metricsHeaderContainer = {
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: '20px',
  paddingBottom: '15px',
  borderBottom: '1px solid #f1f5f9',
};

/**
 * Estilos para titulos de seccion dentro del dashboard.
 * @type {CSSProperties}
 */
export const sectionTitleStyle = {
  color: '#465c73',
  fontSize: '15px',
  fontWeight: '500',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
};

/**
 * Estilos para tarjetas en estado vacio o sin datos cargados (Placeholders).
 * @type {CSSProperties}
 */
export const placeholderCardStyle = {
  backgroundColor: '#ffffff',
  border: '1px dashed #465c73',
  borderRadius: '0px',
  padding: '40px 20px',
  textAlign: 'center',
  color: '#465c73',
};

/**
 * Contenedor estandar con sombra ligera para tarjetas de tablas.
 * @type {CSSProperties}
 */
export const tableCardStyle = {
  backgroundColor: '#ffffff',
  borderRadius: '0px',
  border: '1px solid #465c73',
  boxShadow: 'none',
};

/**
 * Estilos por defecto para encabezados de tabla estandar (`<th>`).
 * @type {CSSProperties}
 */
export const thStyle = {
  padding: '13px 14px',
  fontSize: '11px',
  fontFamily: 'ui-monospace, monospace',
  fontWeight: '600',
  color: '#465c73',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  textAlign: 'left',
  borderBottom: '3px solid #465c73',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};

/**
 * Estilos por defecto para celdas de tabla estandar (`<td>`).
 * @type {CSSProperties}
 */
export const tdStyle = {
  padding: '13px 14px',
  fontSize: '13px',
  fontFamily: 'ui-monospace, monospace',
  color: '#334155',
  borderBottom: '1px solid #e2e8f0',
  whiteSpace: 'nowrap',
};

/**
 * Transicion dinamica para el comportamiento hover de filas en tablas.
 * @type {CSSProperties}
 */
export const trHoverStyle = {
  transition: 'background-color 0.15s',
};

/**
 * Estilo visual para representar valores nulos o guiones vacios (`—`).
 * @type {CSSProperties}
 */
export const emptyDashStyle = {
  color: '#94a3b8',
  fontStyle: 'italic',
};

/**
 * Estilo circular para el icono tooltip de informacion (`i`).
 * @type {CSSProperties}
 */
export const infoIconStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '14px',
  height: '14px',
  borderRadius: '50%',
  backgroundColor: '#cbd5e1',
  color: '#ffffff',
  fontSize: '10px',
  fontStyle: 'italic',
  fontWeight: '700',
  cursor: 'help',
  userSelect: 'none',
};

/**
 * Contenedor/Pista base para barras de progreso de liquidez o pago.
 * @type {CSSProperties}
 */
export const progressBarTrackStyle = {
  width: '100%',
  height: '8px',
  borderRadius: '4px',
  backgroundColor: '#e2e8f0',
  overflow: 'hidden',
};

/**
 * Genera el estilo del relleno dinamico de la barra de progreso segun el porcentaje completado.
 *
 * @param {number} porcentaje - Porcentaje completado (0 a 100).
 * @returns {CSSProperties} Estilos del relleno con color dinamico (azul si esta en progreso, verde si llego al 100%).
 */
export const progressBarFillStyle = (porcentaje) => ({
  height: '100%',
  width: `${Math.min(100, Math.max(0, porcentaje))}%`,
  backgroundColor: porcentaje >= 100 ? '#588157' : '#465c73',
  borderRadius: '0px',
  transition: 'width 0.3s ease',
});

/**
 * Regla CSS raw para resetear y ocultar las flechas incrementales (spinners) 
 * en inputs de tipo numerico en navegadores WebKit y Gecko.
 *
 * @type {string}
 * @example
 * // Uso en JSX mediante un tag <style>:
 * <style>{numberInputResetCSS}</style>
 */
export const numberInputResetCSS = `
  input[type="number"]::-webkit-inner-spin-button,
  input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  input[type="number"] {
    -moz-appearance: textfield; /* Para Firefox */
  }
`;