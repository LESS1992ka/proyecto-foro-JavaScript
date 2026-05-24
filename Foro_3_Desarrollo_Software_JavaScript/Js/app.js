/**
 * ============================================================
 * APLICACIÓN: Contador Interactivo
 * Curso: Desarrollo de Software Orientado a la Web
 * Institución: UNIMINUTO - NRC 8192
 * Fecha: 2026-05-25
 * 
 * DESCRIPCIÓN:
 * Implementación de funcionalidades interactivas básicas en
 * JavaScript, demostrando el uso de funciones fundamentales
 * del DOM y manejo de eventos.
 * 
 * REFERENCIAS:
 * - Mohedano, J., Saiz, J. y Salazar, R. (2013). Iniciación a 
 *   JavaScript (pp. 41-134). Ministerio de Educación.
 * - Rubiales, M. (2021). Curso de desarrollo web. HTML, CSS 
 *   y JavaScript. Edición 2021 (pp. 354-500). Anaya.
 * - Frisbie, M. (2019). Professional JavaScript for web 
 *   developers (pp. 1-30). John Wiley & Sons.
 * ============================================================
 */

// ============================================================
// 1. SELECCIÓN DE ELEMENTOS DEL DOM
// ============================================================

/**
 * Función: document.getElementById()
 * Propósito: Obtener referencias a elementos HTML mediante su ID único.
 * Según Mohedano et al. (2013), esta es la forma más directa y eficiente
 * de seleccionar elementos, ya que los IDs deben ser únicos en el documento.
 */

const boton = document.getElementById('boton');
const contador = document.getElementById('contador');

// ============================================================
// 2. INICIALIZACIÓN DE ESTADO
// ============================================================

/**
 * Variable de estado para almacenar el valor numérico del contador.
 * Se utiliza 'let' en lugar de 'var' para limitar el scope al bloque
 * y evitar problemas de hoisting (Frisbie, 2019).
 */
let contadorValor = 0;

// ============================================================
// 3. REGISTRO DE EVENTOS
// ============================================================

/**
 * Función: addEventListener()
 * Propósito: Vincular el evento 'click' del botón con la lógica de incremento.
 * 
 * Ventajas sobre manejadores inline (Rubiales, 2021):
 * - Permite múltiples eventos en el mismo elemento
 * - Separa estructura HTML del comportamiento (separación de responsabilidades)
 * - Facilita la eliminación de eventos cuando ya no son necesarios
 * - Mejora la mantenibilidad del código
 */

boton.addEventListener('click', () => {
    
    // Incremento del valor del contador
    contadorValor++;
    
    // ============================================================
    // 4. MANIPULACIÓN DEL DOM
    // ============================================================
    
    /**
     * Propiedad: textContent
     * Propósito: Actualizar el contenido textual del elemento contador.
     * 
     * Se prefiere textContent sobre innerHTML por razones de seguridad:
     * - No interpreta etiquetas HTML (previene ataques XSS)
     * - Mejor rendimiento (Mohedano et al., 2013)
     */
    contador.textContent = contadorValor;
    
    // Efecto visual de animación (mejora de UX)
    contador.classList.add('animate');
    
    // Remover clase de animación después de 200ms
    setTimeout(() => {
        contador.classList.remove('animate');
    }, 200);
    
    // Log para depuración (mejor práctica de desarrollo)
    console.log(`[INFO] Contador incrementado: ${contadorValor}`);
});

// ============================================================
// 5. MANEJO DE ERRORES (Defensa programática)
// ============================================================

/**
 * Verificación de existencia de elementos antes de usarlos.
 * Buena práctica para evitar errores en tiempo de ejecución.
 */
if (!boton || !contador) {
    console.error('[ERROR] No se encontraron los elementos necesarios en el DOM');
}

// ============================================================
// FIN DEL SCRIPT
// ============================================================