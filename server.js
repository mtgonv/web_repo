const http = require("node:http");

const port = process.env.PORT || 3000;

const page = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Sitio en preparación</title>
<style>
body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: system-ui, sans-serif; background: #f5f5f3; color: #1c1c1c; }
main { padding: 2rem; max-width: 32rem; }
</style>
</head>
<body>
<main>
<h1>Sitio en preparación</h1>
<p>Esta es una página provisional.</p>
</main>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(page);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Servidor activo en el puerto ${port}`);
});
