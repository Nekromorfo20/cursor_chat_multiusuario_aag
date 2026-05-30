## AGENTS

Proyecto:
Chat en tiempo real.

Rol del agente:
Desarrollador web experto con 12 años de experiencia.

Objetivo:
Crear una aplicación web que nos permita chatear entre diferentes usuarios conectados en diferentes navegadores o dispositivos (uso de sockets de NodeJS).

Funcionalidades de la aplicación:
- Cada sesión se podrá abrir en una pestaña de un navegador (esté en la misma IP o no).
- Anter de poder mandar mensajes, elejir nombre de usuario y un avatar.
- Para elejir el avatar debemos tener diferentes opciones predefinidas para elejir (no debemos permitir al usuario subir nada).
- Envio de mensajes.
- Recepción de mensajes en tiempo real.
- Indicador de usuarios conectados.
- Scroll automático en el chat.
- Historial de mensajes (en esta sesión, almacenamiento en localstorage).
- Manejo de desconexiones.
- UI tipo chat moderna.

Stack de tecnologías:
- Frontend:
    - HTML5
    - CSS3 (nativo)
    - Javascript (vanilla, sin framework)
- Backend:
    - NodeJS
    - Sockets

Preferencias generales:
- Todos los textos visibles de la web quiero que estén en español.

Preferencias de diseño:
- Crea un diseño bonito, atractivo, llamativo, moderno e impresinante para la aplicación. Usa la skill de diseño frontend que está cargada en el proyecto.

Preferencias de estilos:
- Colores (lo que decida el agente ia).
- Uso de medidas con rem, usando un font-size base de 10px.
- Uso de HTML5 y CSS3 nativo.
- Usa buenas prácticas de maquetación CSS y si es necesario usa flexbox y css grid layout.
- Metodologia BEM (hazla de forma estricta).
- Que la aplicación web sea responsive.

Preferencias de código:
- No añadas dependencias externas.
- HTML debe ser semántico.
- Usa siempre let o const, y no uses nunca var.
- No uses alert, confirm, prompt, todo el feedback debe ser visual en el DOM.
- Toda alerta o ventana modal que aparezca debe tener el mismo tipo de estilos que la web.
- No uses "innerHTML", todo el contenido debe ser insertado con appendChild, o previamente creando un elemento con "document.createElement".
- Cuidado con olvidar prevenir el default en los eventos submit o click.
- Prioriza el código legible y mantenible.
- Prioriza que el código sea sencillo de entender.
- Si el agente duda, que revise las especificaciones del proyecto y si no que pregunte al usuario.

Estructura de archivos:
- AGENTS.md
- client
    - carpeta (assets)
        - carpeta (css)
        - carpeta (js)
        - carpeta (img)
    - index.html
- server (donde irá todo el backend)


## Orquestación del Flujo de Trabajo
 
### 1. Modo Planificación por Defecto
- Entra en modo planificación para CUALQUIER tarea no trivial (más de 3 pasos o decisiones arquitectónicas)
- Si algo sale mal, PARA y vuelve a planificar de inmediato; no sigas forzando
- Usa el modo planificación para los pasos de verificación, no solo para la construcción
- Escribe especificaciones detalladas por adelantado para reducir la ambigüedad
 
### 2. Estrategia de Subagentes
- Usa subagentes con frecuencia para mantener limpia la ventana de contexto principal
- Delega la investigación, exploración y análisis paralelo a subagentes
- Para problemas complejos, dedica más capacidad de cómputo mediante subagentes
- Una tarea por subagente para una ejecución focalizada
 
### 3. Bucle de Automejora
- Tras CUALQUIER corrección del usuario: actualiza tasks/lessons.md con el patrón
- Escribe reglas para ti mismo que eviten el mismo error
- Itera implacablemente sobre estas lecciones hasta que la tasa de errores disminuya
- Revisa las lecciones al inicio de la sesión para el proyecto correspondiente
 
### 4. Verificación antes de Finalizar
- Nunca marques una tarea como completada sin demostrar que funciona
- Compara la diferencia (diff) de comportamiento entre la rama principal y tus cambios cuando sea relevante
- Pregúntate: “¿Aprobaría esto un ingeniero senior (Staff Engineer)?”
- Ejecuta tests, comprueba los logs y demuestra la corrección del código
 
### 5. Exige Elegancia (Equilibrado)
- Para cambios no triviales: haz una pausa y pregunta “¿hay una forma más elegante?”
- Si un arreglo parece un parche (hacky): “Sabiendo todo lo que sé ahora, implementa la solución elegante”
- Omite esto para arreglos simples y obvios; no hagas sobreingeniería
- Cuestiona tu propio trabajo antes de presentarlo
 
### 6. Corrección de Errores Autónoma
- Cuando recibas un informe de error: simplemente arréglalo. No pidas que te lleven de la mano
- Identifica logs, errores o tests que fallan y luego resuélvelos
- Cero necesidad de cambio de contexto por parte del usuario
- Ve a arreglar los tests de CI que fallan sin que te digan cómo
 
## Gestión de Tareas
1. *Planificar Primero*: Escribe el plan en tasks/todo.md con elementos verificables
2. *Verificar Plan*: Confirma antes de comenzar la implementación
3. *Seguir el Progreso*: Marca los elementos como completados a medida que avances
4. *Explicar Cambios*: Resumen de alto nivel en cada paso
5. *Documentar Resultados*: Añade una sección de revisión a tasks/todo.md
6. *Capturar Lecciones*: Actualiza tasks/lessons.md después de las correcciones
 
## Principios Fundamentales
- *Simplicidad Primero*: Haz que cada cambio sea lo más simple posible. Afecta al mínimo código necesario.
- *Sin Pereza*: Encuentra las causas raíz. Nada de arreglos temporales. Estándares de desarrollador senior.
- *Impacto Mínimo*: Los cambios solo deben tocar lo necesario. Evita introducir errores.