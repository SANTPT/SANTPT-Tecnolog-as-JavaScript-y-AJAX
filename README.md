# Lab: JavaScript & AJAX

Este proyecto es una aplicación web interactiva diseñada para la asignatura **Desarrollo de Aplicaciones en Red**. Implementa diversos ejercicios prácticos utilizando tecnologías de JavaScript Vanilla y peticiones AJAX asíncronas con una interfaz de usuario moderna basada en un diseño de libreta y notas adhesivas.

## Estructura del Proyecto

A continuación se muestra el árbol de directorios del proyecto:

```text
Actividad 2 Tecnologías JavaScript y AJAX/
├── index.html         # Estructura e interfaz de usuario de la aplicación
├── script.js          # Lógica de procesamiento y peticiones AJAX (sin comentarios)
└── styles.css         # Diseño visual, animaciones y diseño responsivo
```

---

## Características

### 1. Sección JavaScript (Ejercicios Interactivos)
* **EJ 01 - Detector de palíndromo**: Permite verificar en tiempo real si una frase o palabra ingresada es un palíndromo, ignorando espacios, acentos y mayúsculas/minúsculas.
* **EJ 02 - Comparación de números**: Compara dos números y resalta visualmente cuál de los dos es mayor, o si son iguales.
* **EJ 03 - Vocales de una frase**: Extrae y muestra las vocales que aparecen en la frase introducida en tiempo real, mostrándolas mediante etiquetas visuales.
* **EJ 04 - Frecuencia de vocales**: Realiza un conteo exacto de la frecuencia de aparición de cada vocal en la frase de entrada.

### 2. Sección AJAX (Peticiones Asíncronas)
* **Petición por URL**: Permite realizar solicitudes `GET` a través del objeto `XMLHttpRequest`.
* **Cabeceras HTTP**: Muestra las cabeceras devuelvas por el servidor en la respuesta.
* **Código de Estado**: Indica el código de estado HTTP (`status` y `statusText`) del resultado de la petición.
* **Contenido de Respuesta**: Muestra el cuerpo del contenido descargado (con un límite de visualización de hasta 3000 caracteres).
* **Control de errores**: Maneja errores de red y de CORS, ofreciendo indicaciones al usuario para realizar pruebas en entornos externos.

### 3. Notas Adhesivas (Post-its Interactivos)
* **Notas Libres**: Un block de notas editable en el que los cambios se guardan automáticamente en el almacenamiento local del navegador (`localStorage`).
* **Fecha y Hora**: Reloj dinámico que se actualiza en tiempo real mostrando la fecha actual y la hora en formato HH:MM.
* **Seguimiento de Tareas**: Listas de tareas pendientes (Checklists) para la parte de JavaScript y AJAX que se pueden marcar/desmarcar y editar, persistiendo sus estados mediante `localStorage`.

---

## Tecnologías Utilizadas

* **HTML5**: Estructura semántica de la página.
* **CSS3**: Diseño visual personalizado, tipografía moderna importada de Google Fonts (*Caveat*, *Nunito*, *Space Mono*), maquetación tipo libreta, transiciones y efectos de interacción.
* **JavaScript **: Manipulación del DOM, lógica de algoritmos, almacenamiento local (`localStorage`) y peticiones AJAX (`XMLHttpRequest`).

---

##  Autores
Este proyecto ha sido desarrollado por:
- [Santiago Patiño Torres](https://www.linkedin.com/in/ingsantpatino/)
- [Brandon Elder Patiño Torres](https://www.linkedin.com/in/brandon-e-patino/)

---

## Enlaces del Proyecto

* **Repositorio en GitHub**: [https://github.com/SANTPT/SANTPT-Tecnolog-as-JavaScript-y-AJAX](https://github.com/SANTPT/SANTPT-Tecnolog-as-JavaScript-y-AJAX)
* **Demostración en Vivo (GitHub Pages)**: [https://santpt.github.io/SANTPT-Tecnolog-as-JavaScript-y-AJAX/](https://santpt.github.io/SANTPT-Tecnolog-as-JavaScript-y-AJAX/)