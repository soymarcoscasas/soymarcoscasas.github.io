import type { Privacy } from "@/lib/types";

export const privacy: Privacy = {
  notice: [
    { label: "Responsable", text: "Marcos Casas." },
    { label: "Finalidad", text: "Responder a tu mensaje." },
    { label: "Legitimación", text: "Tu consentimiento, al marcar la casilla." },
    {
      label: "Destinatarios",
      text: "Web3Forms, el servicio que me reenvía el formulario por correo, con servidores en Estados Unidos.",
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
        "Solo los que escribes en el formulario de contacto: nombre, correo electrónico y mensaje.",
        "Al enviarlo, Web3Forms recibe además datos técnicos de la conexión, como la dirección IP. Según su documentación, sus registros del servidor pueden contener datos personales y se borran periódicamente, cada dos meses.",
      ],
    },
    {
      title: "Para qué se usan",
      paragraphs: ["Para leer tu mensaje y responderte."],
    },
    {
      title: "Base jurídica",
      paragraphs: [
        "Tu consentimiento (artículo 6.1.a del Reglamento General de Protección de Datos), que das al marcar la casilla antes de enviar el formulario. Puedes retirarlo en cualquier momento escribiendo a soymarcoscasas@gmail.com.",
      ],
    },
    {
      title: "Cuánto tiempo se conservan",
      paragraphs: [
        "Los mensajes llegan a mi correo y los conservo [CONFIRMAR: plazo de conservación].",
        "Según su documentación, Web3Forms no guarda los envíos. [CONFIRMAR: comprobar en el panel de Web3Forms si el plan gratuito guarda un historial de envíos y durante cuánto tiempo.]",
      ],
    },
    {
      title: "Destinatarios y transferencias internacionales",
      paragraphs: [
        "Web3Forms [CONFIRMAR: nombre legal de la empresa] recibe el mensaje y lo reenvía a mi correo. Según su documentación, sus servidores están en Estados Unidos (región US-East), por lo que hay una transferencia internacional de datos. [CONFIRMAR: garantía que aplica Web3Forms a esa transferencia.]",
        "Mi correo de destino es una cuenta de Gmail, un servicio de Google. [CONFIRMAR: cómo describir esta transferencia.]",
      ],
    },
    {
      title: "Alojamiento de la web",
      paragraphs: [
        "Esta web está alojada en GitHub Pages, un servicio de GitHub. [CONFIRMAR: qué datos de los visitantes registra GitHub Pages, según la declaración de privacidad de GitHub.]",
      ],
    },
    {
      title: "Cookies",
      paragraphs: ["Esta web no instala cookies ni usa herramientas de analítica o rastreo."],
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
