# Lunaria

[English](README.md) · **Español** · [Italiano](README.it.md)

Lunaria es una app de Android para una sola persona: la pareja de alguien que tiene ciclo menstrual. Registras los periodos de ella, los días en que tuvieron relaciones y el ánimo que notas. Cada día la app la ubica en una escala de 🧸 (mimos) a 🔥 (algo más picante) y te da un consejo concreto.

Funciona sin conexión, sin cuenta, servidor, analítica ni IA. Tu pareja no instala nada.

Está en español, inglés e italiano. Elige el idioma según la zona horaria del teléfono y puedes cambiarlo en Ajustes.

## Instalación

Lunaria funciona solo en teléfonos Android. No está en Play Store, así que se instala desde un archivo. Sigue estos pasos en el teléfono.

1. **Descarga la app:** [lunaria-1.3.0.apk](https://github.com/albedimaria/lunaria/releases/download/v1.3.0/lunaria-1.3.0.apk) (114 MB). Es el archivo adjunto a la [versión 1.3.0](https://github.com/albedimaria/lunaria/releases/tag/v1.3.0), la última que incluye la app. Las versiones siguientes llegan al teléfono como actualizaciones.
2. **Abre el archivo** desde la notificación de descarga del navegador o desde la app Archivos.
3. **Permite la instalación desde el navegador.** La primera vez, Android avisa que el teléfono no tiene permitido instalar apps desconocidas de esta fuente. Toca **Configuración**, activa **Confiar en esta fuente**, vuelve atrás y toca **Instalar**. Los nombres pueden cambiar un poco según la marca del teléfono.
4. **Si Google Play Protect propone analizar la app,** acepta y espera el resultado. Play Protect lo pide con las apps que todavía no conoce. Déjalo activado y, si indica que la app es dañina, no la instales: [abre un reporte](https://github.com/albedimaria/lunaria/issues) con el texto del mensaje.
5. **Abre Lunaria con conexión a internet.** La primera vez, la versión 1.3.0 está en italiano. Déjala abierta un minuto para que descargue la actualización, ciérrala desde las apps recientes y ábrela de nuevo: ya estará en español.
6. **Lee la página sobre el consentimiento y responde la única pregunta:** el día en que empezó su último periodo. Si no lo recuerdas, toca «No recuerdo» y registra el próximo cuando llegue.

Después de instalarla puedes quitarle el permiso al navegador: Configuración → Apps → Acceso especial de apps → Instalar apps desconocidas.

**Las actualizaciones** llegan solas. La app las descarga cuando la abres y las aplica la próxima vez que la abres. Si ya tienes una versión anterior, instala el archivo encima: tus datos se conservan.

<p>
  <img src="docs/screenshots/today.png" width="200" alt="Hoy: el grabado de la lunaria dentro del cuadrante de los días del ciclo, el consejo y los próximos tres días">
  <img src="docs/screenshots/phase.png" width="200" alt="La hoja que explica la fase actual">
  <img src="docs/screenshots/quiz.png" width="200" alt="La pregunta de hoy: una pregunta de opción múltiple en Hoy">
  <img src="docs/screenshots/history.png" width="200" alt="Historial: un año de ciclos y ovulaciones">
</p>
<p>
  <img src="docs/screenshots/calendar.png" width="200" alt="Calendario con días registrados, previstos y de ovulación, y el resumen del mes">
  <img src="docs/screenshots/insights.png" width="200" alt="Lo que noté: regularidad del ciclo y ánimos que se repiten">
  <img src="docs/screenshots/stats.png" width="200" alt="Estadísticas: la duración de cada ciclo y del periodo">
  <img src="docs/screenshots/report.png" width="200" alt="Informe del ciclo: duración, periodo, previsión, ánimos y señales">
</p>
<p>
  <img src="docs/screenshots/library.png" width="200" alt="Biblioteca: la búsqueda y los artículos sobre lo básico">
  <img src="docs/screenshots/article.png" width="200" alt="Un artículo de la biblioteca">
  <img src="docs/screenshots/hormones.png" width="200" alt="Las curvas de las hormonas en el ciclo, con el día actual marcado">
</p>

<img src="docs/screenshots/widgets.jpg" width="600" alt="El widget de la pantalla de inicio en dos tamaños, con cuadrante, consejo y termómetro">

*Capturas del emulador con datos de ejemplo, en la versión italiana.*

## Funciones

- **Hoy:** un cuadrante con una semilla por cada día del ciclo alrededor de la planta de la fase, el termómetro en la fila superior y el consejo del día, que puedes calificar, con su motivo según la fase. Después vienen los próximos tres días. Toca el nombre de la planta para leer sobre la fase. En la barra inferior registras periodo, relaciones y ánimo.
- **Calendario:** periodos registrados, ovulación, relaciones, señales y un emoji del ánimo en cada día, con el resumen del mes debajo. Los días previstos se atenúan según su probabilidad. Mantén presionado un día para registrar o quitar una relación. Toca un día futuro, hasta 180 días, para ver la fase, el termómetro, la probabilidad del periodo y la confiabilidad del pronóstico. El resumen del mes sugiere los mejores días para una salida.
- **Ella:** tus notas sobre ella (comida, flores, lo que la anima, provisiones, fechas importantes), lo que la app notó, las estadísticas y el historial. Algunos consejos usan las notas cuando existen.
- **Su ficha:** cinco preguntas para responder juntos y una elección entre compañía y espacio. En los días difíciles sus respuestas aparecen en «Hoy, explicado».
- **Biblioteca:** 33 artículos sobre menstruación, dolor y enfermedades, molestias premenstruales, fertilidad y anticoncepción, sexo, productos, sueño, comida y movimiento, con búsqueda y marcadores. Incluye un glosario y 16 creencias comparadas con los estudios. Cada artículo indica sus fuentes y la fecha de revisión. Ningún médico ha revisado los textos. Se abre desde Ella.
- **La pregunta de hoy:** una pregunta de opción múltiple en Hoy, de una colección de 66. La respuesta llega con una explicación y el artículo para leer.
- **Hoy, explicado:** una página que cambia con el día del ciclo, con 18 textos en total. Cuenta qué pasa en el cuerpo, cómo podría sentirse, qué ayuda y qué viene después, y se adapta a la duración de sus ciclos. Se abre desde Hoy.
- **Fases del ciclo:** una guía para leer dentro de la app. Cada fase tiene su página: qué es, hormonas, cuerpo, ánimo, deseo cuando cambia y cuándo consultar a un médico. Se abre desde Ella, desde la fase en Hoy y desde cualquier día del calendario. Los datos vienen del Manual MSD, el NHS, la Office on Women's Health de Estados Unidos y estudios citados en la guía.
- **Curva de las hormonas:** el patrón típico de FSH, estrógenos, LH y progesterona en la duración de sus ciclos, con el día de hoy marcado. La app no mide sus hormonas. Las curvas están en la guía y en la página de cada fase.
- **Tus consejos:** los escribes y escoges el nivel del termómetro. Entran en la colección al día siguiente. Si marcas un consejo como hecho, la app muestra el ánimo del día después. Con datos suficientes compara esos días con los demás, como simple conteo.
- **Ideas de regalo:** anotas lo que ella menciona. Las ideas vuelven a aparecer en Hoy tres semanas antes de una fecha importante.
- **Señales:** cólicos, dolor de cabeza, cansancio, sueño inquieto, hinchazón, náuseas, dolor de espalda, senos adoloridos, acné y antojos, en la hoja del ánimo y en la del día. Cada una tiene una página con causas, duración habitual, qué ayuda y cuándo consultar a un médico.
- **Lo que noté:** regularidad del ciclo, duración del periodo, el ánimo que se repite en cada fase y los ciclos más largos o más cortos de lo habitual. Con pocos datos la sección queda vacía.
- **Estadísticas:** una gráfica con la duración de cada ciclo, los días de periodo y el promedio.
- **Resumen del ciclo:** duración, ánimos, señales y pronóstico de un ciclo terminado, comparados con los anteriores. Aparece en Hoy durante los primeros tres días del ciclo nuevo y se abre desde Ella o desde el historial.
- **Rangos habituales:** una nota cuando los ciclos salen de los 21 a 35 días o el periodo pasa de 7, con las posibles causas y sin diagnóstico. Con un anticonceptivo hormonal no aparece.
- **Qué funcionó:** los consejos que salieron bien, agrupados por fase.
- **Historial:** todos los ciclos en una lista, con los días de diferencia frente al pronóstico, o un año completo de un vistazo.
- **Predicción:** un promedio ponderado de los últimos 8 ciclos, con un margen calculado a partir de tus datos. Sin historial supone 28 días, 5 de ellos de periodo. Ubica la ovulación 14 días antes del siguiente periodo y muestra la ventana fértil como información.
- **Anticonceptivo hormonal:** una opción en Ajustes que quita la ovulación y las fases. El termómetro sigue entonces los ánimos registrados.
- **Termómetro:** cada fase tiene un valor inicial. Después de 3 ciclos completos la app sigue los ánimos registrados, según la posición en el ciclo y el día de la semana.
- **Consejos:** una colección fija, organizada por nivel del termómetro y fase, con algunos consejos para el sábado y el domingo. Los que calificas como útiles vuelven con más frecuencia, los demás con menos.
- **Notificaciones:** locales, máximo 3 por semana, programadas para 45 días y enviadas a la hora que eliges. Avisan de un cambio de nivel, del periodo que llega en 2 días con las provisiones de tus notas, de un retraso con el botón «Ya empezó», de una fecha importante en 3 días y de las ideas de regalo 14 días antes de una fecha. El texto nunca menciona el día del ciclo ni la fase. En Ajustes están la versión discreta y la notificación diaria, las dos desactivadas al inicio.
- **Desbloqueo con huella:** opcional, desactivado al inicio.
- **Widget:** una versión pequeña del cuadrante con el consejo y el termómetro, en tamaño cuadrado o en una fila de 4×1.
- **Primer inicio:** una página que invita a hablarlo con ella y después una sola pregunta sobre el inicio del último periodo.
- **Idiomas:** español, inglés e italiano. La opción automática sigue la zona horaria (países hispanohablantes e Italia), luego el idioma del teléfono y luego el inglés. No usa la ubicación ni pide permisos.

Fuera del proyecto: modo para la pareja, sincronización, intensidad de los síntomas, temperatura basal, iOS y Play Store.

## Aspecto

La dirección es un nocturno botánico en negro tinta, ocre y violeta lunaria. En el centro de Hoy está el grabado de la planta de la fase: amapola, lunaria, belladona, mandrágora y acónito. Los títulos y consejos usan IM Fell English; los textos pequeños y los números, Libre Caslon Text.

Los grabados son láminas de dominio público de Wikimedia Commons, recoloreadas en ocre. [CREDITS.md](CREDITS.md) indica la fuente y la licencia de cada lámina y tipografía.

## Para desarrollar

Expo SDK 58, TypeScript, expo-router, expo-sqlite, expo-notifications y react-native-android-widget. La lógica de dominio está en `src/domain/`, en TypeScript puro con pruebas de Jest. Los textos de los tres idiomas están en `src/content/`.

Necesitas Node 22, una cuenta de Expo y `eas-cli`.

```sh
npm install
npx tsc --noEmit
npx jest
eas build -p android --profile preview
```

Las secciones [Build](README.md#build) y [Updates](README.md#updates) del README en inglés explican la compilación, las actualizaciones y la clave de firma.

## Privacidad

Tus datos se quedan en el teléfono, en una base de datos SQLite local. La única solicitud de red es la búsqueda de actualizaciones de expo-updates. Cada semana la app guarda una copia en el teléfono y conserva las últimas 4; desde Ajustes restauras la más reciente. Para pasar a un teléfono nuevo, exporta un archivo JSON desde Ajustes e impórtalo allí. **Borrar todos los datos**, en Ajustes, vacía la app y las copias semanales.

## Licencia

MIT. Consulta [LICENSE](LICENSE).
