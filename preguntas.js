// Contenido del chequeo. Artículos: Ley 19.628 según el texto que introduce la Ley 21.719.
// Orden de la lista = prioridad en caso de empate.
module.exports = [
  {
    id: "consentimiento", area: "Formularios y consentimiento", articulo: "Artículo 12", peso: 3,
    pregunta: "Cuando alguien deja sus datos en tu formulario, ¿marca una casilla que explica para qué los vas a usar?",
    ayuda: "La casilla debe venir vacía. Si pides el correo para cotizar y además envías promociones, son dos usos distintos.",
    accion: "Agrega a cada formulario una casilla sin marcar por cada uso de los datos, con una frase que diga para qué son."
  },
  {
    id: "politica", area: "Política de privacidad", articulo: "Artículo 14 ter", peso: 3,
    pregunta: "¿Tu sitio tiene una política de privacidad que describe lo que tu negocio hace de verdad con los datos?",
    ayuda: "Una plantilla copiada que no menciona tus herramientas ni tus usos cuenta como «En parte».",
    accion: "Reescribe la política con tus datos reales: qué recoges, para qué, con quién lo compartes y cómo te contactan."
  },
  {
    id: "solicitudes", area: "Solicitudes de las personas", articulo: "Artículo 11", peso: 3,
    pregunta: "Si un cliente te pide ver, corregir o borrar sus datos, ¿sabes quién responde y cómo?",
    ayuda: "La ley da 30 días corridos para responder, prorrogables una sola vez por otros 30.",
    accion: "Define un correo para estas solicitudes, una persona responsable y un registro con la fecha de cada una."
  },
  {
    id: "seguridad", area: "Accesos y seguridad", articulo: "Artículo 14 quinquies", peso: 3,
    pregunta: "¿Cada persona entra con su propia clave a los sistemas donde guardas datos de clientes?",
    ayuda: "Piensa en el CRM, el correo, las planillas compartidas y el WhatsApp del negocio.",
    accion: "Elimina las claves compartidas, activa la verificación en dos pasos y retira los accesos de quienes ya no trabajan contigo."
  },
  {
    id: "sensibles", area: "Datos sensibles", articulo: "Artículo 16", peso: 3, noAplica: "No manejo ese tipo de datos",
    pregunta: "Si manejas datos de salud, biométricos u otros datos sensibles, ¿pides una autorización expresa?",
    ayuda: "Aplica, por ejemplo, a consultas, centros de estética, gimnasios con ficha de salud o control de acceso por huella.",
    accion: "Separa estos datos del resto, limita quién los ve y pide una autorización expresa antes de recogerlos."
  },
  {
    id: "inventario", area: "Inventario de datos", articulo: null, peso: 2,
    pregunta: "¿Tienes una lista de qué datos de clientes guardas y en qué lugares están?",
    ayuda: "Incluye planillas, CRM, correo, WhatsApp, formularios del sitio y fichas en papel.",
    accion: "Haz una planilla con cada fuente de datos, qué contiene, para qué la usas y quién tiene acceso. Es la base para ordenar todo lo demás."
  },
  {
    id: "prueba", area: "Registro de autorizaciones", articulo: "Artículo 12", peso: 2,
    pregunta: "¿Podrías mostrar cuándo y para qué te autorizó cada contacto de tu base?",
    ayuda: "Sirve la fecha del formulario, el texto que aceptó y el canal por el que llegó.",
    accion: "Guarda fecha, origen y texto aceptado junto a cada contacto, y separa los contactos antiguos que no tengan respaldo."
  },
  {
    id: "baja", area: "Baja de comunicaciones", articulo: "Artículo 12", peso: 2, noAplica: "No envío comunicaciones",
    pregunta: "¿Quien recibe tus correos o mensajes puede darse de baja con facilidad?",
    ayuda: "La autorización se puede retirar en cualquier momento.",
    accion: "Incluye un enlace de baja en cada correo y una forma de salir de las listas de WhatsApp, y comprueba que funcionen."
  },
  {
    id: "incidentes", area: "Filtraciones y pérdidas", articulo: "Artículo 14 sexies", peso: 2,
    pregunta: "Si mañana se filtra tu base de clientes, ¿tienes claro qué hacer y a quién avisar?",
    ayuda: "También cuenta un teléfono robado o una planilla enviada por error.",
    accion: "Escribe una página con los pasos: quién decide, cómo se corta el acceso, qué se registra y cómo se avisa a la Agencia."
  },
  {
    id: "proveedores", area: "Proveedores", articulo: "Artículo 15 bis", peso: 2, noAplica: "Nadie externo accede a los datos",
    pregunta: "¿Los externos que ven datos de tus clientes tienen por escrito qué pueden hacer con ellos?",
    ayuda: "Por ejemplo, quien lleva tu contabilidad, tus campañas, tu sitio o tus despachos.",
    accion: "Agrega a cada contrato una cláusula sobre qué datos recibe el proveedor, para qué y qué hace con ellos al terminar."
  },
  {
    id: "extranjero", area: "Herramientas en el extranjero", articulo: "Artículo 27", peso: 1,
    pregunta: "¿Sabes en qué países guardan los datos las herramientas que usas?",
    ayuda: "Muchos servicios de correo, formularios, CRM y almacenamiento operan fuera de Chile.",
    accion: "Anota el país y las condiciones de datos de cada herramienta, e indícalo en tu política de privacidad."
  },
  {
    id: "menores", area: "Datos de menores", articulo: "Artículo 16 quáter", peso: 2, noAplica: "No recojo datos de menores",
    pregunta: "Si recoges datos de niños, ¿pides la autorización de su madre, padre o representante?",
    ayuda: "Suele ocurrir en talleres, colegios, clubes, consultas y tiendas infantiles.",
    accion: "Pide la autorización a la persona adulta responsable y recoge solo los datos que necesitas para el servicio."
  }
];
