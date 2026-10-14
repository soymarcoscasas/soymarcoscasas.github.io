import type { Privacy } from "@/lib/types";

export const privacy: Privacy = {
  notice: [
    { label: "Responsable", text: "Marcos Casas." },
    { label: "Finalidad", text: "Responder a tu mensaje." },
    { label: "Legitimación", text: "Tu consentimiento, al marcar la casilla." },
    {
      label: "Destinatarios",
      text: "Web3Forms (Web3Creative, India), el servicio que me reenvía el formulario por correo, y los proveedores que usa, algunos fuera de la Unión Europea.",
    },
    {
      label: "Antispam",
      text: "hCaptcha (Intuition Machines, Estados Unidos). Solo se carga al marcar la casilla y analiza datos como tu IP y cómo usas el ratón o el teclado; puede poner cookies técnicas.",
    },
    {
      label: "Derechos",
      text: "Acceder, rectificar y suprimir tus datos, entre otros, como explico en la política de privacidad.",
    },
  ],
  updated: "[CONFIRMAR: fecha de publicación]",
  sections: [
    {
      title: "Responsable",
      paragraphs: [
        "Marcos Casas. Correo de contacto: soymarcoscasas@gmail.com.",
        "[CONFIRMAR: si hay que añadir más datos de identificación, como NIF o dirección postal.]",
      ],
    },
    {
      title: "Qué datos se recogen",
      paragraphs: [
        "Los que escribes en el formulario de contacto: nombre, correo electrónico y mensaje. Si marcas la casilla de aceptación, hCaptcha recoge además los datos que explico en «Verificación antispam (hCaptcha)».",
        "Al enviarlo, Web3Forms recibe además datos técnicos de la conexión, como la dirección IP y el tipo de navegador. Según su política de privacidad, sus registros del servidor se borran periódicamente, y para filtrar el spam envía tu dirección IP y tu correo a CleanTalk y Akismet.",
      ],
    },
    {
      title: "Para qué se usan",
      paragraphs: ["Para leer tu mensaje y responderte."],
    },
    {
      title: "Base jurídica",
      paragraphs: [
        "Tu consentimiento (artículo 6.1.a del Reglamento General de Protección de Datos), que das al marcar la casilla antes de enviar el formulario. Esa misma casilla autoriza la carga de hCaptcha. Puedes retirarlo en cualquier momento escribiendo a soymarcoscasas@gmail.com.",
      ],
    },
    {
      title: "Cuánto tiempo se conservan",
      paragraphs: [
        "Los mensajes llegan a mi correo y los conservo [CONFIRMAR: plazo de conservación].",
        "Según su política de privacidad y su contrato de tratamiento de datos (ambos del 13 de julio de 2026), Web3Forms conserva los envíos un máximo de tres años, salvo que el plan aplique un plazo menor, y lo que se ve en su panel depende del plan. [CONFIRMAR: comprobar en el panel de Web3Forms si el plan gratuito guarda un historial de envíos y durante cuánto tiempo.]",
      ],
    },
    {
      title: "Destinatarios y transferencias internacionales",
      paragraphs: [
        "Web3Forms es un servicio de Web3Creative, que opera desde la India. Recibe tu mensaje y lo reenvía a mi correo como encargado del tratamiento, según su contrato de tratamiento de datos.",
        "Para ello usa estos proveedores: Amazon Web Services (alojamiento, base de datos y envío de correo, en las regiones que configura), Cloudflare (red de distribución global), Hetzner (Alemania y Finlandia), CleanTalk y Akismet (filtro de spam, Estados Unidos y global) y Microsoft Clarity (Estados Unidos y global). Según Web3Forms, Clarity solo funciona dentro de su panel de control, para quien tiene sesión iniciada, y no en su web pública; registra interacciones como clics y desplazamientos y puede capturar lo que se ve en pantalla.",
        "Las transferencias de datos desde el Espacio Económico Europeo se hacen con las cláusulas contractuales tipo de la Comisión Europea (Decisión (UE) 2021/914), incluidas en ese contrato.",
        "Mi correo de destino es una cuenta de Gmail. Según la política de privacidad de Google, el responsable de los datos de sus servicios para los usuarios del Espacio Económico Europeo es Google Ireland Limited. Para las transferencias fuera del Espacio Económico Europeo, Google LLC está adherida al Marco de Privacidad de Datos UE-EE. UU. y usa cláusulas contractuales tipo cuando no hay otra garantía aplicable. [CONFIRMAR: si basta con esta descripción del uso de Gmail.]",
      ],
    },
    {
      title: "Verificación antispam (hCaptcha)",
      paragraphs: [
        "Al marcar la casilla de aceptación se carga hCaptcha, un servicio de Intuition Machines, Inc. (Estados Unidos) que comprueba que quien envía el formulario es una persona y no un programa automático. Antes de marcar la casilla no se carga.",
        "Según su política de privacidad, hCaptcha recoge datos como la dirección IP, el tipo de navegador y de dispositivo, el sistema operativo, la fecha y hora, y datos de interacción como movimientos del ratón, desplazamientos, pulsaciones de teclas y toques. Según su página sobre el RGPD, no conserva datos personales a largo plazo y guarda registros limitados, sobre todo direcciones IP, durante un tiempo limitado en centros de datos de Europa y, si procede, de Estados Unidos.",
        "hCaptcha puede instalar estas cookies técnicas en su propio dominio: hmt_id (estadísticas técnicas anónimas y accesibilidad, hasta 30 días); INGRESSCOOKIE, __cfduid, __cflb, session y sessionid (reparto de carga, hasta 30 días); hc_accessibility (solo para usuarios de su programa de accesibilidad, hasta 30 días), y __cf_bm (seguridad, hasta 1 día). hCaptcha considera que son cookies exentas de consentimiento según el RGPD.",
        "Para las transferencias desde el Espacio Económico Europeo, hCaptcha usa cláusulas contractuales tipo y está adherida al Marco de Privacidad de Datos UE-EE. UU.",
        "Este formulario usa la clave pública compartida que Web3Forms ofrece en su plan gratuito, así que hCaptcha presta el servicio a Web3Forms. [CONFIRMAR: la lista de subencargados del contrato de tratamiento de datos de Web3Forms no incluye a hCaptcha; aclarar con Web3Forms cómo se regula esta relación.]",
      ],
    },
    {
      title: "Alojamiento de la web",
      paragraphs: [
        "Esta web está alojada en GitHub Pages, un servicio de GitHub. Según la documentación de GitHub, cuando alguien visita un sitio de GitHub Pages, su dirección IP se registra y se guarda por motivos de seguridad, tenga o no una sesión iniciada en GitHub. [CONFIRMAR: durante cuánto tiempo; la documentación de GitHub Pages no lo indica.]",
      ],
    },
    {
      title: "Cookies",
      paragraphs: [
        "Esta web no instala cookies propias ni usa herramientas de analítica o rastreo. Solo si marcas la casilla del formulario, hCaptcha puede instalar las cookies técnicas descritas en «Verificación antispam (hCaptcha)».",
      ],
    },
    {
      title: "Tus derechos",
      paragraphs: [
        "Puedes pedir el acceso, la rectificación o la supresión de tus datos, la limitación de su tratamiento, oponerte a él o solicitar su portabilidad escribiendo a soymarcoscasas@gmail.com.",
        "Si crees que no se han respetado tus derechos, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).",
      ],
    },
  ],
};
