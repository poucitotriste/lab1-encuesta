# Encuesta de la clase · Laboratorio 1

Aplicación desarrollada con React y Vite para la práctica de componentes, props, children y accesibilidad.

## Ejecutar el proyecto

Se requiere Node.js 22 actualizado y npm.

Desde la carpeta que contiene `package.json`:

```bash
npm install
npm run dev
```

Abre la dirección local que muestra Vite.

Para compilar y revisar el código:

```bash
npm run build
npm run lint
```

## Componentes

| Componente | Función |
|---|---|
| Header | Muestra el encabezado de la aplicación. |
| Footer | Muestra el pie de página. |
| Panel | Recibe id, title y children para organizar cada sección. |
| RegisterForm | Contiene nombre, correo y carrera. |
| QuestionCard | Recibe question, number, total y children. Muestra la pregunta y su progreso. |
| ChoiceOption | Recibe questionId y option. Muestra un radio con su etiqueta. |
| TextAnswer | Recibe questionId. Muestra un área de respuesta con etiqueta. |
| AdminQuestionForm | Contiene los campos para preparar una nueva pregunta. |

## Datos y composición

Las tres preguntas del kit se encuentran en `src/data/questions.js`.

`App.jsx` importa los datos y organiza Registro, Preguntas y Administración mediante tres instancias de `Panel`.

Las opciones y el campo de texto se entregan a `QuestionCard` mediante `children`. La función pura `formatProgress` genera el texto del progreso.

## Accesibilidad

Se utilizan elementos semánticos, etiquetas asociadas mediante `htmlFor` e identificadores únicos.

Cada pregunta utiliza `fieldset` y `legend`. El progreso y la ayuda del correo están asociados mediante `aria-describedby`.

## Alcance

Esta versión presenta las tres pantallas apiladas. Los formularios permiten introducir información mediante los controles nativos del navegador. El guardado, los eventos y el estado corresponden al Laboratorio 2.

## Uso de IA

Se utilizó ChatGPT como herramienta de apoyo para definir los estilos básicos en CSS, corregir errores de tipeo y ortografía, así como para gestionar el flujo de trabajo en GitHub y redactar los mensajes de los commits.

El proyecto se construyó por etapas, incorporando los datos del kit, integrando los componentes y registrando los avances mediante commits pequeños.