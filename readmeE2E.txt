# Proyecto E2E con Cypress - Demoblaze

Este proyecto automatiza un flujo end-to-end (E2E) en la página Demoblaze:
- Agregar productos al carrito
- Validar que los productos estén cargados
- Realizar un pedido (checkout)
- Completar formulario de compra
- Validar confirmación
- Cerrar modal y volver a Home

## Requisitos previos
1. Tener instalado Node.js (v14+ recomendado)
2. Tener instalado npm o yarn
3. Clonar el repositorio de pruebas o copiar los archivos .cy.js

## Instalación
1. Instalar dependencias de Cypress:
   npm install cypress --save-dev
2. Ejecutar Cypress:
   npx cypress open

## Ejecución
- Abrir el runner de Cypress y seleccionar el archivo demoblaze.cy.js
- El flujo simula un usuario real comprando productos
- El script maneja modales, SweetAlerts y validaciones de URL

## Estructura del proyecto
- cypress/e2e/demoblaze.cy.js: contiene el test E2E principal
- cypress.config.js: configuración de Cypress
- readme.txt: instrucciones de instalación y ejecución
- conclusiones.txt: aprendizajes y conclusiones del proyecto

## Notas técnicas
- Se utilizan esperas implícitas de Cypress y validaciones de URL
- Para los modales (Bootstrap y SweetAlert), se valida visibilidad en lugar de existencia
- Se fuerza el click ({force: true}) en elementos que pueden estar cubiertos por otros
- El flujo contempla volver a Home en caso de quedarse en /cart.html

## Créditos
Autor: Carlos Rivadeneira  
Fecha: Agosto 2025