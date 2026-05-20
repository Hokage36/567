import { masterData } from '../../../framework/data/master-data';
import { test } from '../../../framework/fixtures/app.fixture';
import { expectStockReconciliationSubmitted } from '../../../framework/helpers/erpnext-assertions';

test('TC_STOCK_04_01-Tao kiem ke chot kho', async ({ stockReconciliationPage, page }) => {
  const { appliedQuantity } = await stockReconciliationPage.createStockReconciliation({
    purpose: masterData.stockReconciliationPurpose,
    itemCode: masterData.itemCode,
    warehouseName: masterData.warehouseName,
    quantity: masterData.stockReconciliationQuantity,
    valuationRate: masterData.valuationRate,
  });

  await stockReconciliationPage.submit();

  const stockReconciliationName = stockReconciliationPage.currentDocumentName();
  await expectStockReconciliationSubmitted(page, {
    appliedQuantity,
    itemCode: masterData.itemCode,
    stockReconciliationName,
    valuationRate: masterData.valuationRate,
    warehouseName: masterData.warehouseName,
  });
});


