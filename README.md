# Chequeo Ley 21.719

Cuestionario gratuito de Los Digitales Studio para que una pyme conozca qué le falta frente a la Ley 21.719.

- `preguntas.js`: preguntas, acciones y artículos.
- `evaluacion.js`: cálculo del puntaje.
- `base.js`: guarda contactos en MySQL (`chequeo_21719_contactos`) con las variables `DB_*` del hosting.
- Borrado automático: al iniciar y cada 24 horas elimina los contactos con más de 12 meses.
- `/salud`: comprueba la aplicación y la conexión a la base.

Uso local: `npm install`, `npm test`, `npm start`. Si tu MySQL local no usa TLS, define `DB_SIN_TLS=1`.
Despliegue: subir a `main` y pulsar Update Preview en GoDaddy.
