# Subir el proyecto a GitHub desde macOS

> Hazlo dentro de la carpeta extraída de `SistemaMatriculas_Render.zip`, no dentro de la copia original que ya funciona localmente.

## 1. Preparar Git

Abre Terminal y comprueba:

```bash
git --version
```

Si macOS solicita instalar Command Line Developer Tools, acepta y espera a que termine.

## 2. Entrar a la carpeta del proyecto

En Terminal escribe `cd ` (con un espacio) y arrastra la carpeta `SistemaMatriculas` desde Finder. Presiona Enter.

Comprueba que estás en la raíz del proyecto:

```bash
ls
```

Debes ver `package.json`, `render.yaml`, `backend`, `frontend` y `database`.

## 3. Inicializar el repositorio

```bash
git init -b main
git add .
git status
```

Antes de continuar, revisa que `backend/.env` NO aparezca entre los archivos preparados. La copia de despliegue no debe contener credenciales reales; el `.gitignore` está configurado para excluir `.env`.

Si todo está correcto:

```bash
git commit -m "Preparar sistema de matrículas para despliegue"
```

## 4. Crear el repositorio remoto

1. Abre https://github.com/new
2. Nombre sugerido: `sistema-matriculas`
3. Selecciona **Private** o **Public** según te convenga. Para Render ambas opciones pueden funcionar si autorizas el repositorio.
4. No marques la creación de README, `.gitignore` ni licencia porque ya existen en el proyecto.
5. Crea el repositorio.

GitHub mostrará una URL similar a `https://github.com/TU-USUARIO/sistema-matriculas.git`. Copia la URL real y ejecuta:

```bash
git remote add origin https://github.com/TU-USUARIO/sistema-matriculas.git
git push -u origin main
```

Sustituye la URL de ejemplo por la dirección exacta de tu repositorio.

## 5. Comprobar

Actualiza la página del repositorio en GitHub. Debes ver los archivos y carpetas del proyecto, incluyendo `render.yaml` y las guías. No debe aparecer ningún `.env` real.

No compartas contraseñas de GitHub, tokens ni credenciales de TiDB en el chat ni en capturas.
