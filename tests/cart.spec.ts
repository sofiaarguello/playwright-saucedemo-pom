import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Flujo de Carrito y Compra E2E - SauceDemo', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('TC03 - Agregar producto al carrito y actualizar contador', async () => {
    await inventoryPage.addBackpackToCart();

    await expect(inventoryPage.cartBadge).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('TC04 - Completar compra E2E exitosamente', async ({ page }) => {
    await inventoryPage.addBackpackToCart();
    await inventoryPage.goToCart();

    // Validamos que el producto correcto esté en el carrito
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

    await checkoutPage.proceedToCheckout();
    await checkoutPage.fillShippingInformation('Sofia', 'Arguello', '2000');
    await checkoutPage.finishOrder();

    // Validamos el mensaje de orden completada
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});

