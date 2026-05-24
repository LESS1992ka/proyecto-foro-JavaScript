# Análisis de Funciones JavaScript - Contador Interactivo

## Funciones identificadas en el código

### 1. `document.getElementById(id)`
- **Tipo**: Método del DOM API
- **Función**: Selecciona un elemento HTML por su atributo `id`
- **Uso en el código**: Obtiene referencias al botón y al display del contador
- **Referencia**: Mohedano, Saiz y Salazar (2013, pp. 41-134)

### 2. `addEventListener(tipo, callback)`
- **Tipo**: Método del EventTarget API
- **Función**: Registra un evento en un elemento específico
- **Uso en el código**: Vincula el evento `click` al botón
- **Referencia**: Rubiales (2021, pp. 354-500)

### 3. Arrow Function `() => {}`
- **Tipo**: Sintaxis ES6 (ECMAScript 2015)
- **Función**: Define funciones anónimas de forma concisa
- **Uso en el código**: Callback del evento click
- **Ventaja**: Manejo léxico de `this`
- **Referencia**: Frisbie (2019, pp. 1-30)

### 4. `textContent`
- **Tipo**: Propiedad del Node API
- **Función**: Lee/escribe contenido textual de un nodo
- **Uso en el código**: Actualiza el valor mostrado
- **Ventaja sobre innerHTML**: Mayor seguridad (anti-XSS)
- **Referencia**: Mohedano, Saiz y Salazar (2013)

## Diagrama de flujo de la interacción