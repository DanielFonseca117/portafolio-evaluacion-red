# Portafolio RED — Universidad de Santander

Sitio estático del trabajo sobre modelos de evaluación de recursos educativos digitales. No tiene base de datos ni inicio de sesión. El contenido publicado sale de `Investigacion_base_portafolio_RED.md`. Lo que esa investigación no cierra sigue marcado como **Pendiente de completar**.

No hay puntuaciones, autores inventados ni conclusiones definitivas. Los seis cruces de modelo y recurso son análisis iniciales.

## Ver el sitio en este computador

1. Abre la carpeta `portafolio-evaluacion-red`.
2. Haz doble clic en `index.html`.

Se abre en el navegador. El menú y los enlaces internos funcionan así, sin instalar nada.

Si el doble clic no muestra los estilos, abre una terminal en esta carpeta y ejecuta:

```bash
python -m http.server 8080
```

Luego entra a http://localhost:8080

## Páginas

| Archivo | Qué es |
|---|---|
| `index.html` | Portada: título, dos integrantes y datos del trabajo. Debajo, el contexto propuesto |
| `modelos.html` | Los seis modelos, con descripción, criterios, escala, metodología e instrumento |
| `seleccionando-modelos.html` | Tres modelos propuestos, seis análisis iniciales, comparación preliminar y espacio de video |
| `recursos.html` | Fracciones: Intro y Haz una Fracción |
| `rediseno.html` | Estructura reservada para el segundo entregable |
| `aplicacion.html` | Estructura reservada para el segundo entregable |
| `referencias.html` | Las ocho fuentes de la investigación, con las notas de verificación que trae el documento |

## Cómo completar un espacio

Busca en el archivo el texto `Pendiente de completar` y sustitúyelo por el dato real. En la portada faltan los dos integrantes, el profesor, el programa, la ciudad y la fecha.

El video de sustentación dura como máximo tres minutos. Cuando exista el archivo, en `seleccionando-modelos.html` sustituye el recuadro de la sección Video por:

```html
<video controls src="assets/video/sustentacion.mp4"></video>
```

Las capturas de la exploración inicial ya están en `assets/img/`. Si los integrantes toman otras, sustituyen el archivo y conservan el título y la fuente en el pie de la figura.

## Archivos de apoyo

- `css/styles.css` — todo el aspecto.
- `js/nav.js` — menú del celular, tecla Escape y foco del teclado.
- `favicon.svg` — icono de la pestaña. No es el escudo de la universidad.
- `Investigacion_base_portafolio_RED.md` — fuente de lo que el sitio afirma.
