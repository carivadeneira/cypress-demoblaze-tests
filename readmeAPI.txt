# Pruebas API Demoblaze con Cypress

## Requisitos previos
- Node.js (>=16)
- npm (>=8)
- Cypress (>=12)

## Instalación
1. Clonar el repositorio del proyecto:
   git clone <URL_DEL_REPO>
   cd <nombre_proyecto>

2. Instalar dependencias:
   npm install

## Ejecución de pruebas API
Las pruebas se encuentran en:
cypress/e2e/api_demoblaze.cy.js

Ejecutar en modo headless:
   npx cypress run --spec "cypress/e2e/api_demoblaze.cy.js"

Abrir en modo interactivo (GUI):
   npx cypress open

## Estructura del proyecto
cypress/
 └── e2e/
      └── api_demoblaze.cy.js   # Casos de prueba de signup/login
readme.txt
conclusiones.txt
package.json

## Casos cubiertos
1. Signup – crear un usuario nuevo
   - POST /signup con usuario único
   - Validación de status 200 y mensaje de éxito

2. Signup – usuario ya existente
   - POST /signup con usuario ya registrado
   - Validación de status 200 y mensaje de error esperado

3. Login – credenciales correctas
   - POST /login con usuario y password válidos
   - Validación de status 200 y presencia de token

4. Login – credenciales incorrectas
   - POST /login con password incorrecto
   - Validación de status 200 y mensaje de error correspondiente

## Notas
- El endpoint de Demoblaze responde siempre con código 200, incluso en errores.
- Se valida el contenido del body para distinguir éxito o fallo.
- Para evitar conflictos en signup, se genera un nombre de usuario único por ejecución (ejemplo: cypress_user_<timestamp>).