# Sistema de Matrículas Académicas

Proyecto académico basado en el archivo `Controlpractico.pdf`.

Incluye:
- MySQL: tablas `estudiantes`, `cursos` y `matriculas`, claves primarias y foráneas.
- Express: endpoints para listar/registrar estudiantes, listar cursos y registrar/listar/eliminar matrículas.
- React + Vite + Tailwind CSS: navegación, formulario de matrícula, listas y tabla de resultados.
- Postman: colección con ejemplos de todas las rutas.

## 1. Requisitos

- Node.js 18 o superior y npm.
- XAMPP con MySQL/MariaDB activo.
- Navegador web.
- Opcional: Postman para probar la API.

## 2. Preparar la base de datos en XAMPP

1. Inicia XAMPP y activa **MySQL** (también puedes activar Apache para abrir phpMyAdmin).
2. Abre `http://localhost/phpmyadmin`.
3. Entra en la pestaña **Importar**.
4. Selecciona `database/sistema_matriculas.sql` y pulsa **Importar** o **Continuar**.
5. Comprueba que aparece la base de datos `sistema_matriculas` con las tres tablas.

El archivo SQL también inserta tres estudiantes y tres cursos de prueba. La tabla `matriculas` inicia vacía.

> Configuración habitual de XAMPP: usuario `root`, contraseña vacía y puerto `3306`. Si tu MySQL tiene otra contraseña o puerto, edita `backend/.env`.

## 3. Instalar y ejecutar el proyecto

Abre una terminal dentro de la carpeta `SistemaMatriculas` (la carpeta donde está este README) y ejecuta:

```bash
npm install
npm run dev
```

El comando inicia simultáneamente:
- Backend Express: `http://localhost:3000`
- Frontend React: `http://localhost:5173`

Abre **http://localhost:5173** en el navegador.

El archivo `backend/.env` ya contiene valores locales típicos de XAMPP. Si no coincide con tu instalación, modifícalo antes de ejecutar. No subas ese archivo con contraseñas reales a repositorios públicos.

Para detener ambos servidores, vuelve a la terminal y pulsa `Ctrl + C`.

## 4. Cómo probar el sistema

1. En **Estudiantes**, revisa la lista o registra un estudiante nuevo.
2. En **Cursos**, revisa los cursos de prueba cargados desde SQL.
3. En **Matrículas**, elige un estudiante, un curso y el semestre (por ejemplo, `2026-II`).
4. Pulsa **Registrar matrícula**. La fecha y el estado `Matriculado` los asigna automáticamente MySQL.
5. La matrícula aparecerá en la tabla. El botón **Eliminar** utiliza el endpoint DELETE.
6. Intenta registrar de nuevo al mismo estudiante en el mismo curso y semestre: el backend responderá con un mensaje de matrícula duplicada.

## 5. Endpoints implementados

| Método | Endpoint | Función |
|---|---|---|
| GET | `/api/estudiantes` | Listar estudiantes |
| POST | `/api/estudiantes` | Registrar estudiante |
| GET | `/api/cursos` | Listar cursos |
| POST | `/api/matriculas` | Registrar matrícula |
| GET | `/api/matriculas` | Listar matrículas |
| DELETE | `/api/matriculas/:id` | Eliminar matrícula |

La API también incluye `GET /api/health` para comprobar que el servidor responde.

### Ejemplo de JSON para registrar estudiante

```json
{
  "nombres": "María",
  "apellidos": "Condori",
  "codigo": "EST004",
  "correo": "maria@gmail.com"
}
```

### Ejemplo de JSON para registrar matrícula

```json
{
  "estudiante_id": 1,
  "curso_id": 1,
  "semestre": "2026-II"
}
```

No se envían `fecha` ni `estado`: la base de datos genera la fecha actual y asigna `Matriculado` como estado inicial.

## 6. Probar con Postman

1. Abre Postman.
2. Pulsa **Import**.
3. Selecciona `postman/SistemaMatriculas.postman_collection.json`.
4. Ejecuta primero **Verificar API** y luego las solicitudes de consulta o registro.
5. La colección incluye un ejemplo DELETE para el ID 1. Cambia ese ID por uno que exista antes de ejecutarlo.

Para un registro válido, usa `Content-Type: application/json` y el JSON indicado arriba.

## 7. Regla contra matrículas duplicadas

La base de datos tiene esta restricción:

```sql
UNIQUE (estudiante_id, curso_id, semestre)
```

Significa que la combinación de estudiante, curso y semestre no puede repetirse. El backend captura el error `ER_DUP_ENTRY` y devuelve HTTP 409 (conflicto), con un mensaje entendible para el usuario.

## 8. Estructura del proyecto

```text
SistemaMatriculas/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── routes/
│   ├── .env
│   └── server.js
├── database/sistema_matriculas.sql
├── frontend/
│   ├── src/components/Navbar.jsx
│   ├── src/pages/Estudiantes.jsx
│   ├── src/pages/Cursos.jsx
│   ├── src/pages/Matriculas.jsx
│   ├── src/lib/api.js
│   └── ...configuración de Vite y Tailwind
├── postman/SistemaMatriculas.postman_collection.json
├── package.json
└── README.md
```

## 9. Solución de problemas frecuentes

**Error de conexión con MySQL / `ECONNREFUSED`:**
- Comprueba que MySQL está iniciado en XAMPP.
- Revisa `DB_HOST`, `DB_PORT`, `DB_USER` y `DB_PASSWORD` en `backend/.env`.
- En phpMyAdmin confirma que existe la base `sistema_matriculas`.

**`Unknown database 'sistema_matriculas'`:** importa el archivo SQL del paso 2.

**El frontend abre, pero no carga datos:** comprueba que la terminal del backend muestre `Conexión con MySQL establecida correctamente` y `API disponible en http://localhost:3000`.

**Puerto ocupado:** cambia `API_PORT` en `backend/.env` si el puerto 3000 está ocupado. Si cambias el puerto de la API, actualiza también el `target` del proxy en `frontend/vite.config.js`.

**Comandos no encontrados:** ejecuta `node -v` y `npm -v`. Si acabas de instalar Node.js, cierra y vuelve a abrir la terminal.

## 10. Correspondencia con el enunciado

- Se crean las tres tablas y sus relaciones.
- Se insertan estudiantes y cursos de prueba.
- Se impiden matrículas duplicadas en el mismo curso y semestre.
- La API valida que estudiante y curso existan.
- La fecha de matrícula y el estado inicial se generan automáticamente.
- React usa `useState`, `useEffect` y `fetch`.
- Los estudiantes y cursos se muestran en select; las matrículas se muestran en una tabla.
- Tailwind CSS da estilo a la interfaz y se muestran mensajes de éxito o error.

**Nota sobre cursos:** el enunciado solo solicita `GET /api/cursos`, no solicita un endpoint POST para cursos. Por eso se consultan en la página Cursos y los registros de prueba se cargan desde el SQL.


## Publicación en internet

Para desplegar una copia pública con Render y una base de datos MySQL-compatible alojada en TiDB Cloud, sigue la guía `DESPLIEGUE_RENDER.md`. Esa copia está preparada para producción y no incluye credenciales locales.
