const siteData = {
  services: [
    {
      icon: "TK",
      title: "TikTok y Reels",
      description: "Edicion con ritmo rapido, cortes al beat y efectos tendencia para maximizar visualizaciones."
    },
    {
      icon: "CC",
      title: "Subtitulos animados",
      description: "Textos llamativos estilo viral que aumentan retencion, accesibilidad y claridad."
    },
    {
      icon: "YT",
      title: "YouTube Shorts",
      description: "Adaptacion de contenido largo a formato vertical sin perder el mensaje principal."
    },
    {
      icon: "LP",
      title: "Landing pages",
      description: "Paginas rapidas y enfocadas en convertir visitas en clientes con llamadas claras."
    },
    {
      icon: "CT",
      title: "Catalogos digitales",
      description: "Portafolios visuales para productos, menus, servicios, trabajos y casos de exito."
    },
    {
      icon: "WA",
      title: "Contacto directo",
      description: "Integracion de WhatsApp, email, redes sociales, mapa y formularios simples."
    }
  ],
  webFeatures: [
    {
      icon: "01",
      title: "Secciones ampliables",
      description: "Agrega bloques de servicios, beneficios, FAQ, testimonios o procesos desde data.js."
    },
    {
      icon: "02",
      title: "Paginas internas",
      description: "La pagina pages.html sirve como base para listar nuevas paginas y enlazarlas."
    },
    {
      icon: "03",
      title: "Portafolio filtrable",
      description: "Los catalogos se organizan por tipo para mostrar video, web o catalogo."
    }
  ],
  catalogs: [
    {
      title: "Catalogo de Reels Virales",
      type: "video",
      description: "Muestra paquetes de edicion, estilos de subtitulos, ejemplos de hooks y formatos de entrega.",
      tag: "Video",
      status: "Editable"
    },
    {
      title: "Catalogo Web Local",
      type: "web",
      description: "Ideal para bares, peluquerias, tiendas y autonomos que necesitan presencia online rapida.",
      tag: "Web",
      status: "3 paginas"
    },
    {
      title: "Menu Digital QR",
      type: "catalogo",
      description: "Catalogo para restaurantes con categorias, productos destacados y boton de contacto.",
      tag: "Catalogo",
      status: "QR ready"
    },
    {
      title: "Portfolio Marca Personal",
      type: "catalogo",
      description: "Seccion visual para casos de exito, servicios premium, recursos y colaboraciones.",
      tag: "Catalogo",
      status: "Nuevo"
    },
    {
      title: "Tienda Visual",
      type: "web",
      description: "Catalogo de productos con fichas, precios, llamadas a WhatsApp y posibilidad de pago online.",
      tag: "Web",
      status: "Escalable"
    },
    {
      title: "Shorts Educativos",
      type: "video",
      description: "Paquete para transformar clases, podcasts o directos en clips verticales de alto impacto.",
      tag: "Video",
      status: "Popular"
    }
  ],
  process: [
    {
      title: "Envias material",
      description: "Clips, textos, productos, referencias visuales y objetivo del proyecto."
    },
    {
      title: "Definimos estructura",
      description: "Elegimos secciones, paginas, catalogos y llamadas a la accion."
    },
    {
      title: "Diseno y edicion",
      description: "Trabajo el contenido con una linea visual turquesa y esmeralda."
    },
    {
      title: "Revision rapida",
      description: "Ajustamos textos, orden, precios, imagenes y detalles finales."
    },
    {
      title: "Entrega final",
      description: "Recibes una web preparada para publicar, ampliar y compartir."
    }
  ],
  pricing: [
    {
      title: "Basico",
      price: "299€",
      note: "landing esencial",
      items: ["Una pagina principal", "Boton WhatsApp", "Secciones basicas", "Adaptada a moviles"]
    },
    {
      title: "Digital",
      price: "499€",
      note: "recomendado",
      featured: true,
      items: ["Todo lo del Basico", "Portafolio de catalogos", "Formulario de contacto", "Diseno personalizado"]
    },
    {
      title: "Premium",
      price: "699€",
      note: "presencia completa",
      items: ["Hasta 3 paginas", "Catalogos avanzados", "SEO inicial", "Soporte de lanzamiento"]
    }
  ],
  testimonials: [
    {
      title: "Laura M.",
      description: "Mis Reels se ven mas profesionales y ahora tengo una pagina donde enviar a los clientes."
    },
    {
      title: "Carlos R.",
      description: "El catalogo digital me ahorro muchas conversaciones repetidas por WhatsApp."
    },
    {
      title: "Ana V.",
      description: "La estructura es clara, rapida y puedo seguir agregando servicios sin rehacer la web."
    }
  ],
  faq: [
    {
      question: "Puedo agregar mas paginas despues?",
      answer: "Si. La estructura incluye pages.html y datos separados para que puedas sumar paginas nuevas, servicios o catalogos."
    },
    {
      question: "El portafolio sirve para productos?",
      answer: "Si. Puedes usarlo para productos, menus, trabajos, casos de exito, paquetes o servicios."
    },
    {
      question: "Se puede cambiar la marca?",
      answer: "Si. Cambia textos, enlaces y colores principales desde index.html, styles.css y data.js."
    },
    {
      question: "Esta lista para publicar?",
      answer: "Es una web estatica. Puedes subirla a hosting, Netlify, Vercel o cualquier servidor simple."
    }
  ],
  pages: [
    {
      title: "Servicios",
      description: "Pagina interna para detallar edicion de video, diseno web, catalogos y mantenimiento.",
      href: "#"
    },
    {
      title: "Catalogos",
      description: "Pagina para mostrar productos o trabajos por categorias, filtros y fichas visuales.",
      href: "#"
    },
    {
      title: "Portfolio",
      description: "Pagina para casos de exito, antes/despues, videos destacados y webs entregadas.",
      href: "#"
    },
    {
      title: "Contacto",
      description: "Pagina con formulario, WhatsApp, redes, horario, mapa y preguntas frecuentes.",
      href: "#"
    }
  ]
};
