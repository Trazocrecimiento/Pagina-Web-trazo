---
title: "Clínica dental multi-sede: de mensajes dispersos a una agenda conectada"
sector: "Salud"
tipo: "Arquitectura de referencia"
resumen: "Cómo se estructura una operación comercial para una clínica con dos sedes que recibe oportunidades por WhatsApp, web y referidos."
contexto: "Una clínica dental con dos sedes, equipo comercial y recepción compartida. Las consultas llegaban por WhatsApp, formularios y llamadas; cada persona usaba su propio calendario y no existía una vista única de prioridades ni de seguimiento."
sistema: "Un sistema que conecta captación, respuesta, calificación, agenda, recordatorio y seguimiento posterior en una sola base operativa, con reglas claras para el equipo y automatizaciones supervisadas."
arquitectura:
  - "Sitio y formularios de diagnóstico conectados al CRM mediante API REST."
  - "Bandeja omnicanal con WhatsApp y correo, más agenda propia por sede, servicio y profesional."
  - "Reserva pública con reglas de disponibilidad y gestión de citas mediante enlace seguro."
  - "Secuencias de recordatorio y tareas de seguimiento con supervisión humana."
  - "Tablero de conversión para revisar origen de leads, citas y oportunidades."
resultado: "Criterio de éxito esperado: reducir el tiempo de primera respuesta, disminuir citas no atendidas y hacer visible cada oportunidad hasta su cierre. La arquitectura está diseñada para medir estos indicadores durante la implementación; no corresponde a un cliente real ni a métricas auditadas."
aprendizajes:
  - "Ordenar primero los datos base (contactos, sedes, servicios) evita automatizaciones frágiles."
  - "La IA debe sugerir y preparar borradores; la aprobación humana sostiene la calidad."
  - "La agenda y el CRM son una misma conversación: separarlos vuelve a crear puntos ciegos."
orden: 1
destacado: true
---

Una arquitectura de referencia no es un testimonio: describe cómo se compone el sistema para un tipo de operación y sirve como punto de partida para un diagnóstico propio.
