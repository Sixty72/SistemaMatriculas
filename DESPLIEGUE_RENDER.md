# Publicar Sistema de Matrículas en Render + TiDB Cloud

Esta copia está preparada para desplegar el frontend React como Static Site y el backend Express como Web Service. La base de datos permanece compatible con MySQL y se aloja en TiDB Cloud Starter.

## Antes de comenzar

- Crear una cuenta en GitHub, Render y TiDB Cloud.
- No subir archivos `.env` reales. El repositorio ignora estos archivos; solo se incluye `.env.example`.
- Mantener una copia local del proyecto que ya funciona.

## 1. Base de datos TiDB Cloud

1. Crear una instancia **TiDB Cloud Starter** y elegir **MySQL Compatible** (no PostgreSQL Compatible).
2. En el panel de la instancia, abrir **Connect** y seleccionar conexión **Public**.
3. Guardar los datos de conexión: host, puerto, usuario y contraseña. Starter requiere TLS; esta aplicación ya lo activa con `DB_SSL=true`.
4. Crear la base de datos `sistema_matriculas` desde el SQL Editor:

   ```sql
   CREATE DATABASE IF NOT EXISTS sistema_matriculas;
   ```

5. Seleccionar esa base de datos y ejecutar el contenido de `database/sistema_matriculas.sql`. Si el editor no acepta todo el archivo de una vez, ejecutar sus instrucciones por bloques, empezando por `CREATE DATABASE` / `USE` y después tablas e inserts.
6. Comprobar que existan `estudiantes`, `cursos` y `matriculas` y los datos de prueba.

En el formulario de conexión, TiDB muestra el usuario exacto (puede incluir un prefijo de la instancia). Copiarlo literalmente en `DB_USER`; no inventarlo ni sustituirlo por `root`.

## 2. Subir a GitHub

1. Crear un repositorio nuevo, por ejemplo `sistema-matriculas`.
2. Subir el contenido de esta carpeta (la que contiene `package.json` y `render.yaml`) a la raíz del repositorio.
3. Verificar que `backend/.env` no se encuentre en los archivos pendientes. El archivo `.gitignore` ignora `.env`.
4. Subir `backend/.env.example`, que contiene solo valores ilustrativos.

## 3. Crear los servicios en Render

1. En Render, seleccionar **New > Blueprint** y conectar el repositorio.
2. Render detectará `render.yaml` y mostrará dos servicios: `sistema-matriculas-api` y `sistema-matriculas-web`.
3. En la creación inicial, completar las variables marcadas como secretas (`sync: false`) cuando Render las solicite. Para la API:
   - `DB_HOST`: host de TiDB.
   - `DB_USER`: usuario exacto de TiDB.
   - `DB_PASSWORD`: contraseña de TiDB.
   - `CORS_ORIGIN`: URL pública del frontend, por ejemplo `https://sistema-matriculas-web.onrender.com` (usar la URL real asignada por Render).
4. En el servicio estático, configurar `VITE_API_URL` con la URL pública del backend, por ejemplo `https://sistema-matriculas-api.onrender.com` (usar la URL real asignada por Render).
5. Confirmar que `DB_PORT=4000`, `DB_NAME=sistema_matriculas` y `DB_SSL=true`.
6. Desplegar ambos servicios. Si se crean primero y aún no se conocen las URL asignadas, se pueden añadir después en **Environment** y volver a desplegar el frontend/API según corresponda.

## 4. Pruebas

- Abrir `https://<api-real>.onrender.com/api/health`; debe responder un JSON indicando que la API funciona.
- Abrir la URL pública del frontend.
- Verificar que carguen estudiantes y cursos.
- Registrar una matrícula de prueba.
- Consultar `SELECT * FROM matriculas;` en TiDB Cloud SQL Editor.
- Intentar repetir la misma combinación estudiante/curso/semestre y confirmar que se rechaza.

## 5. Importante sobre el plan gratuito

Los Static Sites de Render no se duermen por inactividad. Los Web Services gratuitos se suspenden tras 15 minutos sin tráfico y tardan alrededor de un minuto en reactivarse cuando reciben otra solicitud. Por ello, conviene abrir la API y el sitio antes de la revisión.

TiDB Cloud Starter tiene cuotas gratuitas y límites de uso. Mantener el gasto mensual configurado en cero para no autorizar consumo de pago; al agotar la cuota gratuita, el servicio puede limitar o rechazar conexiones. Revisar los límites vigentes en la consola y documentación de TiDB.

## Variables esperadas en Render

| Servicio | Variable | Valor |
|---|---|---|
| API | `DB_HOST` | Host entregado por TiDB |
| API | `DB_PORT` | `4000` |
| API | `DB_USER` | Usuario entregado por TiDB |
| API | `DB_PASSWORD` | Contraseña generada en TiDB |
| API | `DB_NAME` | `sistema_matriculas` |
| API | `DB_SSL` | `true` |
| API | `CORS_ORIGIN` | URL pública del frontend |
| Frontend | `VITE_API_URL` | URL pública del backend |

Nunca incluyas contraseñas en el repositorio ni las compartas en una captura pública.
