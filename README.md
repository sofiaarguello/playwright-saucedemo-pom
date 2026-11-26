# E2E Test Automation Framework - SauceDemo

Suite de pruebas automatizadas End-to-End (E2E) desarrollada con **Playwright** y **TypeScript** bajo el patrón de diseño **Page Object Model (POM)** sobre la aplicación web SauceDemo.

## Stack Tecnológico
* **Framework:** Playwright
* **Lenguaje:** TypeScript
* **Patrón de diseño:** Page Object Model (POM)
* **CI/CD:** GitHub Actions (ejecución automática en cada push)
* **Navegadores:** Chromium, Firefox y WebKit

## Estructura del Proyecto
* `.github/workflows/`: Pipeline de integración continua (CI)
* `pages/`: Page Objects (`LoginPage.ts`, `InventoryPage.ts`, `CheckoutPage.ts`)
* `tests/`: Casos de prueba y aserciones (`login.spec.ts`, `cart.spec.ts`)
* `playwright.config.ts`: Configuración global y reportes HTML

## Cobertura de Casos de Prueba
* **TC01:** Login exitoso con credenciales válidas (`standard_user`).
* **TC02:** Validación de mensaje de error con usuario bloqueado (`locked_out_user`).
* **TC03:** Agregar producto al carrito y actualización del contador.
* **TC04:** Flujo completo de compra E2E (selección de producto, carrito, datos de envío y confirmación de orden).

## Ejecución Local
1. Clonar el repositorio: `git clone https://github.com/Sofiaarguello/playwright-saucedemo-pom.git`
2. Instalar dependencias: `npm install`
3. Ejecutar las pruebas: `npx playwright test`
4. Abrir el reporte HTML: `npx playwright show-report`
