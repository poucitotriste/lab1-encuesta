# Encuesta de la clase · Laboratorios 1 y 2

Proyecto individual de Aguirre Leonel, desarrollado con React y Vite.

El Laboratorio 1 organiza la interfaz mediante componentes, props y children. El Laboratorio 2 incorpora eventos, estado compartido, controles controlados y progreso de respuestas.

## Ejecutar el proyecto

Se requiere Node.js y npm compatibles con la versión de Vite del proyecto.

Desde la carpeta que contiene `package.json`:

```bash
npm install
npm run dev
```

Abrir la dirección local que muestra Vite.

Para revisar el código y generar la compilación:

```bash
npm run lint
npm run build
```

## Componentes

| Componente | Responsabilidad |
|---|---|
| Header | Recibe `answered` y `total` para mostrar el progreso. |
| Footer | Muestra el pie de página. |
| Panel | Recibe `title` y `children`; genera su identificador con `useId`. |
| RegisterForm | Presenta los campos de nombre, correo y carrera. |
| QuestionCard | Muestra el enunciado, el progreso y los controles recibidos como `children`. |
| ChoiceOption | Recibe `questionId`, `option`, `checked` y `onAnswer`. |
| TextAnswer | Recibe `questionId`, `value` y `onAnswer`. |
| AdminQuestionForm | Presenta los controles para preparar una pregunta. |

## Datos y composición

Las tres preguntas originales del kit están en `src/data/questions.js`.

`App` organiza Registro, Preguntas y Administración mediante tres instancias de `Panel`. Las opciones se escriben explícitamente, sin utilizar `.map()` ni rutas.

## Eventos y estado

`App` mantiene un único estado `answers`, inicialmente vacío. Cada respuesta se guarda utilizando el identificador de su pregunta como clave.

Las actualizaciones utilizan la forma funcional de `setAnswers` y el operador spread para crear un objeto nuevo conservando las otras respuestas.

Los datos bajan mediante props:

- `checked` controla los radios.
- `value` controla el campo de texto.
- `answered` y `total` permiten mostrar el progreso en `Header`.

Los cambios se comunican a `App` mediante `onAnswer(questionId, value)`.

El contador se calcula a partir de las respuestas actuales, sin utilizar otro estado. Los textos vacíos o compuestos solamente por espacios no cuentan como respuesta.

El botón “Borrar mis respuestas” reemplaza el estado por un objeto vacío. Esto limpia los controles y reinicia el contador. El botón está deshabilitado cuando no hay preguntas respondidas.

## Accesibilidad

Los controles tienen etiquetas asociadas mediante `htmlFor`.

Cada pregunta utiliza `fieldset` y `legend`. La ayuda del correo y el progreso de cada pregunta se relacionan mediante `aria-describedby`.

`Panel` utiliza `useId` para generar identificadores únicos. Cada sección se vincula con su título mediante `aria-labelledby`.

El contador del encabezado utiliza `aria-live="polite"` para anunciar sus actualizaciones.

## Comprobación con Elements · 03-12

Para revisar las actualizaciones del DOM:

1. Abrir Elements y localizar el párrafo del contador.
2. Responder las preguntas y observar la actualización de su texto.
3. Cambiar una respuesta existente y comprobar que el total no aumenta.
4. Vaciar la respuesta de texto y comprobar que disminuye el contador.
5. Pulsar el botón de borrado y comprobar que se limpian los controles.
6. Revisar en Accessibility que las secciones se llamen Registro, Preguntas y Administración.

React actualiza el DOM para reflejar los cambios del estado, conservando los elementos que puede reutilizar.

## Alcance

Los tres paneles permanecen apilados.

La interacción implementada corresponde a las respuestas de la encuesta. Los formularios de registro y administración conservan su presentación del Laboratorio 1.

Las respuestas se mantienen en memoria mientras la aplicación está abierta; no se guardan en una base de datos ni en almacenamiento persistente.

## Uso de IA

Se utilizó ChatGPT como apoyo para explicar eventos, el uso de React DevTools. También se solicitó orientación para las comprobaciones, la estructura de GitHub, la ejecución y redacción de los commits.

Los cambios se incorporaron por etapas, comprobando el comportamiento de los controles, el contador y el borrado de respuestas.