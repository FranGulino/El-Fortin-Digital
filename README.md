# El Fortín Digital — Historial en Cancha 🚀

| Inicio & Vista General | Ecosistema del Hincha |
| :---: | :---: |
| **Portal Tricolor** <br> *Acceso centralizado al historial en cancha, próximos encuentros y estado de asistencia del socio.* | **Características de la Plataforma** <br><br> 🟢 **Autenticación Segura:** Sesiones con Clerk Auth integradas al flujo relacional.<br><br>⚫ **Base de Datos Serverless:** Persistencia robusta y ágil en Neon PostgreSQL.<br><br>🏆 **Ranking de Fidelidad:** Tabla de posiciones interactiva en tiempo real entre todos los hinchas registrados.<br><br>🏟️ **Viajes de Visitante:** Registro de viajes y partidos presenciales afuera del Fortín, sumando para tu rango de socio.<br><br>🟢 **Diseño UI Premium:** Modo oscuro inmersivo con Tailwind CSS diseñado a medida para el Villero. |
| <img width="1752" height="3700" alt="cvm-historial-en-cancha vercel app_ (2)" src="https://github.com/user-attachments/assets/5a44dbf7-941d-4da0-bb52-507b57aa7e18" /> | <img width="1752" height="3700" alt="Vista Principal - Parte 2" src="https://github.com/user-attachments/assets/522e92cd-6b74-41d4-a93c-c5dfc3d5b900" /> |
| **Fixture Federal A** <br> *Filtros avanzados por sede/resultado, buscador semántico y registro condicional según la localía de cada partido.* | **Perfil del Hincha & Carnet** <br> *Carnet digital único generado por hash, métricas de racha en cancha y ranking de fidelidad.* |
| <img width="1752" height="2482" alt="Fixture Federal A - Partidos" src="https://github.com/user-attachments/assets/eb5817fc-46f6-471b-91c4-2771bde334a8" /> | <img width="1752" height="4942" alt="Perfil del Hincha y Carnet Digital" src="https://github.com/user-attachments/assets/0c7b7db8-3814-4055-8af5-4158e4a382e4" /> |

---

## 🛠️ Tech Stack (Ecosistema Tecnológico)

- **Framework:** Next.js (App Router) con TypeScript para garantizar tipado estricto y excelente performance en la renderización del servidor.
- **Inteligencia Artificial:** API de Google Gemini (SDK `@google/generative-ai`) para el motor del chatbot.
- **Base de Datos:** PostgreSQL administrado y hospedado de forma elástica en la nube mediante Neon Database.
- **ORM:** Prisma ORM para el modelado relacional de datos, control de las tablas y consultas de bases de datos.
- **Autenticación:** Clerk Auth para la gestión segura de sesiones de usuarios y vinculación única de perfiles de hinchas con su ID de socio.
- **Estilos:** Tailwind CSS con una paleta de colores personalizada que respeta fielmente la identidad del Club (verde bosque, blanco y negro antracita).
- **Despliegue:** Vercel.

---

## 🧠 Desafíos Técnicos Resueltos & Arquitectura

### 1. Integración de IA Contextualizada (Patrón RAG con Gemini)
En lugar de implementar un chatbot con respuestas preprogramadas o dejar que la IA simule datos libres de internet, implementamos un flujo de **Generación Aumentada por Recuperación (RAG)**:
- El backend en `app/api/chat/route.ts` intercepta la sesión del usuario a través de Clerk y consulta en tiempo real la base de datos de Neon DB para extraer estadísticas del hincha (su racha de asistencia actual) y la fecha de los partidos del fixture.
- Esta información se inyecta dinámicamente en el *System Prompt* de Gemini junto a un filtro sanitario institucional de Villa Mitre que impide que el bot invente datos o hable de temas ajenos al club, garantizando respuestas precisas, seguras y contextualizadas.

### 2. Adaptación Dinámica de UI en Base a Reglas de Negocio (Localía)
Uno de los puntos clave de UX fue
