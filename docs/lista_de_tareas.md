## 1. BACKLOG GENERAL DEL PROYECTO

## Flujo completo del sistema

## 1. Explorar catálogo

El cliente elige un modelo existente y revisa sus opciones.

## 2. Personalizar producto

El chat guía al cliente mediante preguntas y recopila sus requisitos.

## 3. Revisar solicitud

El diseñador revisa los datos y solicita aclaraciones si son necesarias.

H

Se realizan las modificaciones, se presenta la propuesta y el cliente la aprueba.

## 4. Preparar y aprobar diseño

## 5. Fabricación y seguimiento

Se verifica el material, se imprime y se actualiza el estado del pedido.

## 6. Entrega al cliente

Empaquetado, envío y confirmación de entrega. Fase final.


## 2. TAREAS DEL CLIENTE

## F1. Arquitectura inicial de la plataforma

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
|   | F1.1 Definir la estructura general de la aplicación | Carpetas, componentes y páginas principales definidos. |
| F1.2 | Configurar el proyecto frontend | Aplicación creada y ejecutándose localmente. |
|   |   | F1.3 Definir las rutas de navegación Rutas para inicio, catálogo, producto, carrito y seguimiento. |
| F1.4 | Crear el diseño base de la interfaz | Tipografía, colores, botones, formularios y estilos comunes. |
| F1.5 | Crear la barra de navegación | Accesos al catálogo, carrito, cuenta y pedidos. |
| F1.6 | Crear el pie de página | Información de contacto, ayuda y políticas básicas. |
|   | F1.7 Diseñar la versión adaptable | Interfaz utilizable en computadora y celular. |
| F1.8 |   | Crear pantallas de carga y error Mensajes cuando se cargan datos o falla una petición. |

## F2. Categorías y catálogo de productos

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
| F2.1 | Definir las categorías iniciales | Lista de categorías acordada por el equipo. |
| F2.2 | Definir los campos de cada producto | Nombre, descripción, imágenes, precio base y opciones de personalización. |
| F2.3 |   | Diseñar la página del catálogo Distribución de las tarjetas de productos. |
| F2.4 | Crear la tarjeta reutilizable de producto | Componente con imagen, nombre, precio y acceso al detalle. |
|   | F2.5 Mostrar las categorías disponibles | El usuario puede identificar los tipos de productos. |
| F2.6 | Filtrar el catálogo por categoría | Solo se muestran los productos de la categoría seleccionada. |
| F2.7 | Crear la búsqueda de productos | El usuario puede buscar por nombre o palabra clave. |
|   | F2.8 Mostrar los productos disponibles | El catálogo indica qué modelos se pueden solicitar. |
| F2.9 | Conectar el catálogo con el servidor | Los productos se cargan desde la fuente de datos del sistema. |
|   | F2.10 Mostrar un catálogo vacío o con error | Se informa si no existen resultados o si falla la carga. |


## F3. Pantalla de detalle del producto

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
| F3.1 | Crear la página individual del producto | Cada modelo tiene una pantalla propia. |
|   | F3.2 Mostrar imágenes y descripción | El cliente entiende qué producto está seleccionando. |
|   | F3.3 Mostrar precio base o indicación de cotización | Se aclara si el precio es fijo o requiere revisión. |
|   | F3.4 Mostrar dimensiones y características | Se presentan las medidas y restricciones disponibles. |
|   | F3.5 Mostrar materiales compatibles | Se indican los materiales que el producto puede utilizar. |
|   |   | F3.6 Mostrar las opciones de personalización El usuario ve qué características puede modificar. |
| F3.7 | Crear controles de personalización | Por ejemplo, tamaño, color, texto o accesorios, según el modelo. |
| F3.8 | Validar los campos obligatorios | No se puede continuar con información indispensable faltante. |
|   |   | F3.9 Añadir acceso a personalización asistida El cliente puede iniciar el chat de requerimientos. |
|   | F3.10 Conectar el producto seleccionado con el chat | El chat recibe el identificador del producto y sus opciones. |

## F4. Chat de requerimientos y personalización

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
|   | F4.1 Diseñar la pantalla del chat | Área de conversación, campo de texto y controles de respuesta. |
|   | F4.2 Mostrar el mensaje inicial del asistente | El cliente entiende para qué sirve el chat. |
|   | F4.3 Mostrar preguntas del cuestionario | Las preguntas aparecen de forma ordenada. |
| F4.4 | Crear respuestas mediante opciones | El cliente puede elegir opciones sin escribir todo. |
| F4.5 | Permitir respuestas de texto libre | El cliente puede describir una necesidad particular. |
|   | F4.6 Mostrar el progreso del cuestionario | Se informa qué parte de los requerimientos falta completar. |
| F4.7 | Validar respuestas obligatorias | Se solicita completar la información necesaria. |
| F4.8 | Permitir revisar las respuestas | El cliente puede comprobar los datos proporcionados. |
| F4.9 | Permitir corregir respuestas | El cliente puede modificar información antes de enviar. |
|   | F4.10 Mostrar un resumen de requerimientos | Se presenta el conjunto de características solicitadas. |
|   | F4.11 Confirmar el envío de la solicitud | El cliente sabe que sus respuestas se enviaron correctamente. |
|   | F4.12 Mostrar errores de comunicación | Se informa si el chat no pudo guardar o enviar la información. |


## Como mínimo, el cuestionario debería recopilar:

- \- Producto del catálogo que se desea modificar.

- \- Objetivo o uso previsto de la pieza.

- \- Tamaño o dimensiones deseadas.

- \- Color y acabado.

- \- Material o preferencia de material, si el cliente conoce esta información.

- \- Modificaciones específicas respecto al modelo original.

- \- Imágenes de referencia o archivos adicionales, si aplican.

- \- Restricciones importantes y comentarios adicionales.

## F5. Carrito de compra

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
| F5.1 | Crear la pantalla del carrito | El cliente puede ver los productos seleccionados. |
| F5.2 | Añadir productos al carrito | Se conserva el producto y su configuración. |
|   | F5.3 Mostrar las personalizaciones | Cada elemento muestra sus opciones elegidas. |
|   | F5.4 Modificar la cantidad | Se puede cambiar el número de unidades. |
| F5.5 | Eliminar productos | Se puede retirar un producto del carrito. |
| F5.6 | Calcular el subtotal | Se calcula con los precios disponibles. |
|   | F5.7 Mostrar los costos pendientes de cotización | Se diferencia el precio estimado del precio confirmado. |
| F5.8 | Validar el carrito antes de continuar | No se envían productos sin la información necesaria. |
| F5.9 | Conservar el carrito durante la navegación | El carrito no se vacía al cambiar de pantalla. |
|   | F5.10 Conectar el carrito con el servidor | Los productos y configuraciones se envían correctamente. |
|   | F5.11 Crear el resumen previo al envío | El cliente revisa el pedido antes de generar la solicitud. |
|   | F5.12 Confirmar la creación de la solicitud | Se muestra el folio o identificador del pedido. |


## F6. Cuenta y seguimiento del cliente

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
|   | F6.1 Definir si el sistema requiere registro | Decidir si los pedidos necesitan una cuenta. |
| F6.2 | Crear formulario de registro | El cliente puede crear una cuenta, si se incluye esta función. |
| F6.3 | Crear formulario de inicio de sesión | El cliente puede acceder a su información. |
| F6.4 | Crear la pantalla de solicitudes | Se listan los pedidos del cliente. |
|   | F6.5 Mostrar el estado de cada solicitud | El cliente identifica en qué etapa se encuentra. |
|   | F6.6 Mostrar el detalle de la solicitud | Se consultan el producto, las respuestas y las fechas. |
|   | F6.7 Mostrar preguntas del diseñador | Se visualizan solicitudes de aclaración. |
|   | F6.8 Permitir responder aclaraciones | El cliente puede completar los requerimientos faltantes. |
|   | F6.9 Mostrar la propuesta de diseño | El cliente puede revisar la propuesta cuando esté disponible. |
|   | F6.10 Permitir aprobar o solicitar cambios | El cliente responde formalmente a la propuesta. |
|   | F6.11 Mostrar el historial de estados | Se puede consultar cómo avanzó el pedido. |
|   | F6.12 Mostrar avisos de cambios importantes | El cliente recibe información cuando su solicitud avanza o requiere atención. |

## 3. TAREAS DEL SERVIDOR — BACKEND

## B1. Arquitectura y base de datos

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
|   | B1.1 Definir la arquitectura del backend | Se acuerda cómo se organizan las rutas, servicios y datos. |
|   | B1.2 Configurar el proyecto backend | Servidor inicial funcionando localmente. |
|   | B1.3 Configurar variables de entorno | Credenciales y configuración fuera del código fuente. |
|   | B1.4 Configurar conexión a la base de datos | El backend puede leer y guardar información. |
|   | B1.5 Diseñar el modelo de usuarios | Datos básicos y roles de usuario. |
|   | B1.6 Diseñar el modelo de categorías | Cada categoría tiene identificador y nombre. |
|   | B1.7 Diseñar el modelo de productos | Se guardan los modelos base y sus características. |
|   | B1.8 Diseñar el modelo de opciones de personalización | Se definen las modificaciones permitidas por producto. |
|   | B1.9 Diseñar el modelo de solicitudes | Se guardan el cliente, producto, requerimientos y estado. |
|   | B1.10 Diseñar el modelo de mensajes | Se guardan las aclaraciones entre cliente y diseñador. |
|   | B1.11 Diseñar el modelo de propuestas de diseño | Se conservan las versiones enviadas al cliente. |
|   | B1.12 Diseñar el modelo de materiales | Se registran los materiales compatibles y sus características. |
|   | B1.13 Definir las relaciones entre tablas | Las solicitudes quedan relacionadas con sus productos, usuarios y mensajes. |
|   | B1.14 Crear migraciones o esquema inicial | La base de datos puede construirse de forma reproducible. |
|   | B1.15 Preparar datos de prueba | Existen productos y categorías para probar el sistema. |


## B2. Catálogo y productos

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
| B2.1 | Crear endpoint para listar categorías | El frontend puede consultar las categorías. |
| B2.2 | Crear endpoint para listar productos | El frontend recibe los productos disponibles. |
| B2.3 | Crear endpoint para consultar un producto | Se obtienen sus detalles mediante su identificador. |
| B2.4 |   | Crear endpoint para filtrar por categoría Se devuelven los productos correspondientes. |
| B2.5 | Crear búsqueda de productos | El servidor permite buscar por nombre o término. |
| B2.6 | Crear validaciones de los datos de producto | No se guardan productos con información inválida. |
| B2.7 | Definir cómo se almacenan imágenes y archivos | Se acuerda si se guardan en almacenamiento de archivos o un servicio externo. |
| B2.8 | Crear mecanismo para cargar productos iniciales | El equipo puede registrar los productos del catálogo. |
| B2.9 |   | Validar que un producto esté disponible No se aceptan solicitudes de modelos deshabilitados. |
|   | B2.10 Probar los endpoints del catálogo | Se verifica que devuelvan la información esperada. |

## B3. Chat y generación de requerimientos

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
| B3.1 | Definir el flujo de preguntas por categoría | Cada tipo de producto tiene preguntas pertinentes. |
| B3.2 | Definir campos obligatorios y opcionales | Se sabe qué datos se necesitan para continuar. |
| B3.3 | Crear estructura de los cuestionarios | Las preguntas y opciones se pueden representar en datos. |
| B3.4 | Crear endpoint para iniciar una conversación | Se genera una sesión asociada al producto. |
| B3.5 | Crear endpoint para obtener la siguiente pregunta | El servidor devuelve la pregunta correspondiente. |
| B3.6 | Crear endpoint para registrar respuestas | Las respuestas quedan asociadas a la sesión. |
| B3.7 | Validar el contenido de las respuestas | Se comprueba que tengan el formato requerido. |
| B3.8 | Controlar el avance del cuestionario | El flujo sabe qué preguntas faltan por responder. |
| B3.9 | Crear reglas para preguntas condicionales | Se hacen preguntas adicionales según las respuestas previas. |
|   | B3.10 Generar resumen de requerimientos | Se construye un registro legible de la solicitud. |
|   | B3.11 Detectar campos incompletos | Se identifican los datos necesarios que faltan. |
|   | B3.12 Guardar el cuestionario completado | La información persiste aunque se cierre la pantalla. |
|   | B3.13 Crear mecanismo para adjuntar referencias | Se relacionan archivos o imágenes con la solicitud, si se incluyen. |
|   | B3.14 Crear pruebas del cuestionario | Se comprueba que cada ruta de preguntas funcione correctamente. |


## B4. Carrito y creación de solicitudes

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
|   | B4.1 Definir el formato de un elemento del carrito | Incluye producto, cantidad y personalizaciones. |
| B4.2 | Validar los productos recibidos | El servidor comprueba que existan y estén disponibles. |
| B4.3 | Validar las opciones de personalización | Solo se aceptan opciones permitidas para el producto. |
| B4.4 | Calcular precios base en el servidor | El total no depende exclusivamente del cálculo del navegador. |
|   | B4.5 Definir el tratamiento de precios pendientes | Se distingue una cotización pendiente de un precio confirmado. |
|   | B4.6 Crear endpoint para generar una solicitud | Se registra el pedido o solicitud de cotización. |
|   | B4.7 Asociar la solicitud con el cliente | El pedido tiene un propietario verificable. |
|   | B4.8 Asociar los requerimientos del chat | La solicitud incluye las respuestas recopiladas. |
|   | B4.9 Generar un folio único | El cliente y el diseñador pueden identificar el pedido. |
|   | B4.10 Establecer el estado inicial | Toda solicitud nueva inicia en un estado definido. |
|   | B4.11 Crear endpoint para consultar una solicitud | Se puede recuperar el detalle autorizado. |
|   | B4.12 Crear endpoint para listar solicitudes del cliente | Se muestran solo las solicitudes que le corresponden. |
|   |   | B4.13 Probar la creación y consulta de pedidos Se verifica que no se pierdan datos entre módulos. |

## B5. Validación por parte del diseñador

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
|   | B5.1 Definir el rol de diseñador | Se distinguen sus permisos de los del cliente. |
| B5.2 | Crear la bandeja de solicitudes pendientes | El diseñador puede localizar los pedidos que debe revisar. |
|   | B5.3 Crear endpoint para consultar solicitudes asignadas | El diseñador accede a la información de su trabajo. |
|   | B5.4 Mostrar los requerimientos recibidos | El diseñador puede leer las respuestas del cliente. |
|   | B5.5 Permitir marcar información incompleta | La solicitud queda pendiente de aclaración. |
| B5.6 | Registrar una pregunta del diseñador | Se guarda la pregunta relacionada con el pedido. |
|   | B5.7 Notificar o mostrar la pregunta al cliente | El cliente sabe que debe proporcionar información. |
|   | B5.8 Permitir que el cliente responda | La respuesta queda asociada a la pregunta. |
| B5.9 | Actualizar el estado después de la respuesta | El pedido vuelve a la revisión correspondiente. |
|   | B5.10 Permitir aprobar los requerimientos iniciales | El diseñador indica que ya puede comenzar el trabajo. |
|   | B5.11 Permitir rechazar o pausar una solicitud | Se registra una razón y se evita avanzar indebidamente. |
|   | B5.12 Guardar quién realizó cada acción | Se mantiene la trazabilidad básica. |


## B6. Diseño, versiones y aprobación del cliente

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
|   |   | B6.1 Definir los estados del proceso de diseño Todos los participantes utilizan los mismos estados. |
| B6.2 | Crear registro de inicio del diseño | Se registra cuándo comienza el trabajo. |
|   | B6.3 Permitir registrar una propuesta de diseño | Se guarda la propuesta preparada por el diseñador. |
|   | B6.4 Definir cómo se almacenan los archivos de diseño | Los archivos se guardan de forma controlada. |
| B6.5 | Crear registro de versiones | Los cambios no sobrescriben necesariamente la versión anterior. |
|   | B6.6 Permitir enviar una versión al cliente | El cliente puede revisar la propuesta. |
| B6.7 | Registrar la aprobación del cliente | Se guarda qué versión aprobó y cuándo. |
|   | B6.8 Permitir solicitar modificaciones | El cliente puede explicar qué necesita cambiar. |
|   | B6.9 Crear una nueva versión después de cambios | La propuesta actualizada queda diferenciada. |
|   | B6.10 Impedir avanzar a fabricación sin aprobación | La orden de producción requiere una versión aprobada. |
|   | B6.11 Registrar el historial de modificaciones | Se conserva la trazabilidad del diseño. |

## b7. Materiales y fabricación

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
|   | B7.1 Definir el catálogo interno de materiales | Se registran materiales y sus características. |
| B7.2 | Registrar compatibilidad por producto | Se especifica qué materiales son adecuados para cada modelo. |
|   |   | B7.3 Definir criterios de selección de material Se consideran uso, resistencia, acabado y dimensiones. |
| B7.4 | Registrar el material propuesto | Se indica qué material se utilizará en la solicitud. |
|   | B7.5 Permitir revisión del material por el diseñador | Se puede corregir una selección inadecuada. |
|   | B7.6 Confirmar el material antes de fabricar | Se evita iniciar la impresión con datos sin validar. |
| B7.7 | Crear registro de orden de fabricación | La solicitud aprobada puede pasar a producción. |
| B7.8 | Registrar el inicio de impresión | Se actualiza el estado de fabricación. |
| B7.9 | Registrar la impresión finalizada | Se informa que la pieza terminó de imprimirse. |
|   | B7.10 Registrar control de calidad | Se indica si la pieza pasó la revisión. |
|   | B7.11 Registrar incidencias de fabricación | Se documentan defectos o necesidad de reimpresión. |

## B8. Estados y seguimiento de solicitudes

| ID | Estado o tarea | Resultado esperado |
| --- | --- | --- |
| B8.1 | Definir catálogo de estados | Existe una lista oficial de estados. |
| B8.2 | Crear estado «Solicitud recibida» | Se confirma que el pedido llegó al sistema. |
| B8.3 | Crear estado «En revisión» | El diseñador está validando los requerimientos. |


| B8.4 | Crear estado «Información requerida» | Se espera una respuesta del cliente. |
| --- | --- | --- |
| B8.5 | Crear estado «Requerimientos aprobados» | La información inicial es suficiente. |
| B8.6 | Crear estado «Diseño en proceso» | El diseñador está preparando la propuesta. |
| B8.7 | Crear estado «Esperando aprobación del cliente» | La propuesta fue enviada para revisión. |
| B8.8 | Crear estado «Cambios solicitados» | El cliente pidió modificaciones. |
| B8.9 | Crear estado «Diseño aprobado» | El cliente aprobó una versión concreta. |
|   | B8.10 Crear estado «En fabricación» | Comenzó la impresión. |
|   | B8.11 Crear estado «Control de calidad» | Se está revisando la pieza. |
|   | B8.12 Crear estado «Listo para entrega» | La pieza superó el control de calidad. |
|   | B8.13 Definir transiciones válidas | No se puede saltar de forma arbitraria entre estados. |
|   | B8.14 Guardar historial de estados | Cada cambio registra estado, fecha y responsable. |
|   | B8.15 Crear endpoint para consultar el seguimiento | El cliente puede ver el estado actual. |
|   | B8.16 Crear endpoint para cambiar el estado | Solo usuarios autorizados pueden hacerlo. |
|   | B8.17 Crear pruebas de transiciones | Se comprueba que el proceso respete el flujo acordado. |

## 4. PANEL DEL DISEÑADOR — FRONTEND INTERNO

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
| D1.1 | Crear pantalla de acceso del diseñador | El diseñador puede ingresar con su cuenta. |
| D1.2 | Crear panel principal | Se muestran solicitudes pendientes y tareas activas. |
| D1.3 | Crear lista de solicitudes recibidas | Se pueden identificar nuevos pedidos. |
| D1.4 | Crear filtros por estado | El diseñador encuentra las solicitudes que necesita atender. |
| D1.5 | Crear vista de detalle de solicitud | Se consultan el producto y todos sus requerimientos. |
|   | D1.6 Mostrar respuestas del cuestionario | El diseñador puede validar la información recopilada. |
| D1.7 | Crear formulario para pedir aclaraciones | Se pueden solicitar datos faltantes. |
| D1.8 | Crear vista de conversación | Se consultan las preguntas y respuestas del cliente. |
| D1.9 | Crear controles para aprobar o pausar requerimientos | Se registra la decisión del diseñador. |
|   | D1.10 Crear formulario para subir una propuesta | El diseñador comparte el resultado de su trabajo. |
|   | D1.11 Mostrar versiones de la propuesta | Se distingue la versión actual de las anteriores. |
|   | D1.12 Crear controles de aprobación y cambios | El equipo consulta la respuesta del cliente. |


|   | D1.13 Crear controles de material y fabricación | Se registra el material y se avanza el proceso. |
| --- | --- | --- |
|   | D1.14 Mostrar historial de estados | Se puede consultar el avance de la solicitud. |

## 5. INTEGRACIÓN, PRUEBAS Y ENTREGA

| ID | Tarea | Resultado esperado |
| --- | --- | --- |
|   | I1 Definir el contrato de la API | Frontend y backend acuerdan los nombres y formatos de los datos. |
|   | I2 Configurar el repositorio compartido | El equipo trabaja con control de versiones. |
|   | I3 Definir las ramas y reglas de integración | Se reducen los conflictos entre cambios. |
|   | I4 Configurar el entorno de desarrollo | Todos pueden ejecutar el proyecto. |
|   | I5 Conectar el frontend con el backend | Las pantallas consumen datos reales del servidor. |
|   | I6 Probar el catálogo completo | Los productos se cargan y muestran correctamente. |
|   | I7 Probar producto y personalización | Las opciones seleccionadas se conservan. |
|   | I8 Probar chat y cuestionario | Las respuestas llegan al servidor y se guardan. |
|   | I9 Probar carrito y creación de solicitud | El pedido se crea con sus datos completos. |
|   | I10 Probar revisión del diseñador | El diseñador puede pedir aclaraciones y recibir respuestas. |
|   | I11 Probar aprobación de requerimientos | La solicitud avanza correctamente. |
|   | I12 Probar propuesta y aprobación del diseño | El cliente puede revisar, aprobar o solicitar cambios. |
|   | I13 Probar estados y seguimiento | Los cambios se reflejan en ambas interfaces. |
|   | I14 Probar permisos de cliente y diseñador | Cada rol ve y modifica únicamente lo autorizado. |
|   | I15 Corregir errores de integración | Se solucionan los problemas encontrados. |
|   | I16 Realizar pruebas con usuarios de prueba | Se ejecuta el flujo desde el inicio hasta la aprobación. |
|   | I17 Preparar datos demostrativos | Hay productos, solicitudes y cuentas para la exposición. |
|   | I18 Preparar la versión de demostración | La plataforma puede ejecutarse de forma estable. |
|   | I19 Documentar instalación y ejecución | El profesor y los integrantes pueden reproducir el proyecto. |
|   | I20 Preparar el guion de demostración | Se explica el recorrido completo con un caso concreto. |
