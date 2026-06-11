# Cuestionario de la Actividad 10: “Caza errores”

## Datos del estudiante

- Nombre completo:
- Grupo:
- Fecha:
- Nombre del proyecto revisado:

---

# Parte A. Reconocimiento de sintaxis y estructura HTML

Responde con tus propias palabras. Cuando sea necesario, copia el fragmento de código corregido.

## 1. Estructura básica

¿Cuáles son las partes mínimas que debe tener un archivo HTML para que el navegador lo interprete correctamente?

**Respuesta:**
lo primero es que debe de tener <!DOCTYPE html> que le indica al navegador que el documento esta escrito en html y ayuda a iterprestarlo de manera correcta, luego esta la etiqueta <html>es la etiqueta principal que contiene todo el documento tambine puede incluir el idioma <head>
Contiene información importante de la página que no se ve directamente, como:

<meta charset="UTF-8"> → permite mostrar correctamente letras, tildes y símbolos.
<title> → define el nombre que aparece en la pestaña del navegador y por utimo esta <body> que contiene toda la parte visible de la pagina textos, imágenes, botones, formularios, enlaces,

---

## 2. Etiquetas y cierre correcto

Explica qué puede ocurrir en una página web cuando una etiqueta HTML queda mal cerrada o mal anidada.

**Respuesta:**
Cuando las etiquetas HTML están mal cerradas o mal organizadas, el navegador puede interpretar el código de forma errónea, causando problemas en el diseño, el funcionamiento y la estructura de la página web. Por eso es importante revisar que todas las etiquetas estén correctamente cerradas y anidadas en el orden adecuado. 


---

## 3. Rutas de archivos

En el proyecto, algunos recursos no cargan correctamente. Explica qué es una ruta de archivo y por qué una ruta incorrecta puede impedir que aparezca una imagen, un estilo o un script.

**Respuesta:**
una ruta de archivo, es el leguaje del codigo nos indiga como llegar al archivo y la manera de encontralo dentro de todos los archivos que este contenga, una ruta incorrecta nos lleva a no encontrar el archivo por que no va estar, en los archivos indicados por la mima ruta 

---

## 4. Enlace de CSS

Observa este fragmento:

```html
<link rel="stylesheet" href="css/style.css">
```

Si el archivo real se llama `styles.css`, ¿cuál es el error y cómo se corrige?

**Respuesta:**

el error esque los dos archivos tienen nombre diferente, la correccion del error es que los dos archivos tengan el mismo nombre 
---

## 5. Atributos HTML

Explica para qué sirven los atributos src  href, id, class y alt.
**Respuesta:**

src : Se usa para indicar la ruta o ubicación de un archivo que se va a cargar, como imágenes, videos o scripts.
Href :Se utiliza para indicar la dirección de un enlace (URL)
Id :Sirve para darle un identificador único a un elemento HTML. No debe repetirse en la misma página.
Class :Permite asignar una clase a uno o varios elementos, para aplicar estilos o funciones a varios elementos al mismo tiempo.
Alt : Se usa dentro de la etiqueta <img> para agregar un texto alternativo que describa la imagen.
src	Define la ruta de un archivo
href	Define la dirección de un enlace
id	Identifica un elemento único
class	Agrupa elementos con el mismo estilo
alt	Describe una imagen



---

# Parte B. Reconocimiento de errores frecuentes en CSS

## 6. Selectores CSS

¿Cuál es la diferencia entre un selector de clase y un selector de identificador?

Incluye un ejemplo de cada uno.
La diferencia entre un selector de clase (class) y un selector de identificador (id) está en cómo se usan y cuántas veces pueden repetirse dentro de una página web.

Selector de clase (class)

Se utiliza para aplicar estilos a varios elementos al mismo tiempo. Una misma clase puede repetirse en diferentes partes del HTML.
Ejemplo en HTML:

<p class="texto">Primer párrafo</p>
<p class="texto">Segundo párrafo</p>

Ejemplo en CSS:

.texto {
    color: blue;
}

**Respuesta:**


---

## 7. Clases mal escritas

Si en HTML aparece:

```html
<div class="hero-contnet">
```

pero en CSS aparece:

```css
.hero-content {
  max-width: 600px;
}
```

¿Qué problema se genera y cómo se corrige?

**Respuesta:**

el problema es que la palabra contnet esta escrita de manera difente en los dos archivos, la solucion esque en los dos quede de de manera corecta 
---

## 8. Propiedades inválidas

Observa este fragmento:

```css
.menu-grid {
  display: grips;
}
```

¿Qué error tiene y cuál debe ser la corrección?

**Respuesta:**
El valor grips no existe en CSS. Probablemente se quiso escribir grid se debe cambiar la palabra para que el sistema  la reconozca 


---

## 9. Variables CSS

Observa este fragmento:

```css
.primary {
  background: linear-gradient(135deg, var(--dorado), var(--coral));
}
```

Si la variable `--dorado` no existe, ¿qué efecto puede tener en el diseño? ¿Cómo lo diagnosticarías?

**Respuesta:**

por que el color dorado esta en español y la maquina entiende es ingles, se debe de llamr el color por gold
---

## 10. Diseño responsive

¿Qué función cumple una media query en CSS? Explica qué error tiene este ejemplo:

```css
@media (max-wdith: 760px) {
  .menu-grid {
    grid-template-columns: 1fr;
  }
}
```

**Respuesta:**

La palabra max-wdith está mal escrita. La forma correcta es max-width
---

# Parte C. Diagnóstico técnico

## 11. Herramientas del navegador

Menciona tres herramientas o pestañas del navegador que puedes usar para diagnosticar errores y explica para qué sirve cada una.

**Respuesta:**

1. Console (Consola)

La pestaña Console sirve para mostrar errores del código JavaScript, CSS o HTML.

¿Para qué sirve?

Detectar errores de programación.
Ver mensajes de advertencia.
Probar código JavaScript en tiempo real.

Ejemplo:
Si un botón no funciona por un error en JavaScript, la consola mostrará el problema y la línea donde ocurre.
2. Elements (Elementos o Inspeccionar)

La pestaña Elements permite ver y modificar el HTML y CSS de la página en tiempo real.

¿Para qué sirve?

Revisar la estructura HTML.
Cambiar estilos CSS temporalmente.
Identificar errores de diseño o posicionamiento.

Ejemplo:
Puedes cambiar colores, tamaños o márgenes para probar cómo se vería la página antes de editar el archivo real.
3. Network (Red)

La pestaña Network sirve para ver los archivos que carga la página web, como imágenes, CSS, JavaScript o fuentes.

¿Para qué sirve?

Detectar archivos que no cargan.
Ver tiempos de carga de la web.
Identificar enlaces rotos o errores 404.

Ejemplo:
Si una imagen no aparece, puedes revisar en Network si el archivo fue encontrado o si tiene una ruta incorrecta.

En conclusión

Las pestañas Console, Elements y Network son fundamentales para encontrar errores en una página web, ya que permiten revisar el código, modificar elementos y verificar la carga de archivos para mejorar el funcionamiento del sitio.
---

## 12. Error 404

¿Qué significa que en la pestaña Network/Red aparezca un error 404 al cargar un archivo CSS, JS o una imagen?

**Respuesta:**

Un error 404 en la pestaña Network/Red significa que el navegador no pudo encontrar el archivo solicitado (CSS, JavaScript, imagen, etc.) porque la ruta o el nombre del archivo es incorrecto o el archivo no existe en la ubicación indicada.
Un error 404 significa “archivo no encontrado”. Generalmente ocurre por rutas incorrectas, nombres mal escritos o archivos eliminados, y puede afectar el diseño y funcionamiento de la página web.
---

## 13. Consola del navegador

¿Para qué sirve la consola del navegador durante la corrección de un proyecto web?

**Respuesta:**

La consola del navegador (Console) sirve para detectar, revisar y corregir errores en un proyecto web durante el desarrollo. Es una herramienta muy importante porque muestra mensajes de error y advertencias que ayudan a encontrar problemas en el código.

¿Para qué sirve la consola del navegador?

Detectar errores de JavaScript
Muestra errores en el código y la línea donde ocurren.

Ejemplo:
Si un botón no funciona, la consola puede indicar un error como:

Uncaught ReferenceError: boton is not defined

Esto significa que hay una variable mal definida o inexistente.

Ver advertencias y errores de archivos
Ayuda a identificar problemas como archivos CSS, JavaScript o imágenes que no cargan correctamente.
Probar código en tiempo real
Permite escribir y ejecutar pequeñas líneas de JavaScript para hacer pruebas sin modificar el archivo original.
Depurar el funcionamiento de la página
Facilita encontrar por qué ciertas funciones, botones o formularios no responden como deberían.
Ejemplo práctico

Si una página no cambia de color al hacer clic en un botón, la consola puede mostrar el error exacto y ayudarte a saber qué parte del código necesita corrección.

En conclusión

La consola del navegador es una herramienta fundamental para diagnosticar errores, revisar el funcionamiento del código y corregir problemas rápidamente, haciendo más fácil el desarrollo y mantenimiento de un proyecto web.
---

## 14. Método de corrección

¿Por qué no es recomendable corregir todos los errores al mismo tiempo sin probar cada cambio?

**Respuesta:**
No es recomendable corregir todos los errores al mismo tiempo sin probar cada cambio porque puede hacer más difícil identificar qué modificación solucionó el problema o cuál generó nuevos errores.

¿Por qué es importante probar cada cambio?
Permite identificar errores nuevos
A veces, al corregir un problema se puede crear otro sin darse cuenta. Si haces cambios uno por uno, es más fácil saber cuál causó el error.
Facilita encontrar la causa del problema
Si corriges todo al mismo tiempo y algo sigue fallando, será difícil saber qué parte del código está causando el inconveniente.
Evita dañar partes que ya funcionaban
Un cambio en HTML, CSS o JavaScript puede afectar otras secciones de la página. Probar cada ajuste ayuda a verificar que todo siga funcionando correctamente.
Hace el proceso de depuración más ordenado
Trabajar paso a paso permite revisar el proyecto de forma organizada y reducir confusiones.
En conclusión

Corregir los errores uno por uno y probar cada cambio ayuda a detectar problemas más rápido, evita errores adicionales y permite mantener un proyecto web más estable y organizado.

---

# Parte D. Documentación y buenas prácticas

## 15. Bitácora técnica

¿Qué información debe contener una buena bitácora de errores?

**Respuesta:**
Una buena bitácora de errores debe contener información clara y organizada sobre los problemas encontrados en un proyecto web y las soluciones aplicadas. Esto ayuda a llevar un control del trabajo y facilita futuras correcciones.

Información que debe contener una bitácora de errores

Descripción del error
Explicar claramente qué problema se encontró.

Ejemplo:
La imagen del producto no carga en la página principal.

Ubicación del error
Indicar en qué parte del proyecto ocurre el problema.

Ejemplo:
Archivo index.html, sección de productos.

Posible causa del error
Identificar qué pudo haber generado el problema.

Ejemplo:
Ruta incorrecta de la imagen.

Solución aplicada
Explicar qué cambio se realizó para corregir el error.

Ejemplo:
Se corrigió la ruta de la imagen en el atributo src.

Resultado de la prueba
Verificar si el error fue solucionado o sigue ocurriendo.

Ejemplo:
La imagen ya carga correctamente.

Fecha y responsable (opcional)
Registrar cuándo se encontró el error y quién lo corrigió

---

## 16. Buenas prácticas

Escribe cinco buenas prácticas que aplicarías en tus próximos proyectos HTML y CSS para evitar errores similares.

**Respuesta:**

1.1. Organizar bien el código
Mantener el código HTML y CSS ordenado, con buena indentación y comentarios cuando sea necesario.
2.2. Verificar etiquetas y propiedades
Revisar que las etiquetas HTML estén bien cerradas y que las propiedades CSS estén correctamente escritas.
3.3. Probar el proyecto constantemente
Hacer pruebas después de cada cambio importante, en lugar de corregir todo al mismo tiempo.
4.4. Usar herramientas del navegador
Revisar frecuentemente las pestañas Console, Elements y Network para detectar errores de código, diseño o archivos que no cargan.
Beneficio:
Ayuda a solucionar problemas más rápido.
5.5. Aplicar diseño responsive
Usar media queries para que la página funcione correctamente en celulares, tablets y computadores.

---

## 17. Reflexión final

Después de corregir el proyecto, responde:

- ¿Qué error fue el más difícil de encontrar?
- ¿Qué aprendiste sobre la relación entre HTML, CSS y JavaScript?
- ¿Qué harías diferente al crear tu próximo proyecto web?

**Respuesta:**


