import { masterData } from '../../../framework/data/master-data';
import { test } from '../../../framework/fixtures/app.fixture';
import {
  expectPurchaseOrderSubmitted,
  expectPurchaseReceiptSubmitted,
} from '../../../framework/helpers/erpnext-assertions';
import { tomorrowErpDate } from '../../../framework/utils/date';

test('TC_BUYING_05_01-Nhan hang tu don mua hang va cap nhat ton kho', async ({ purchaseOrderPage, purchaseReceiptPage, page }) => {
  test.setTimeout(180000);

  await purchaseOrderPage.createPurchaseOrder({
    supplierName: masterData.supplierName,
    itemCode: masterData.itemCode,
    quantity: masterData.defaultQuantity,
    scheduleDate: tomorrowErpDate(),
    stockUom: masterData.stockUom,
    warehouseName: masterData.warehouseName,
  });

  const purchaseOrderName = purchaseOrderPage.currentDocumentName();
  await expectPurchaseOrderSubmitted(page, {
    purchaseOrderName,
    supplierName: masterData.supplierName,
  });

  await purchaseReceiptPage.openFromPurchaseOrder();
  await purchaseReceiptPage.saveAndSubmit();
  await purchaseReceiptPage.dismissMessageDialogIfPresent();

  const purchaseReceiptName = purchaseReceiptPage.currentDocumentName();
  await expectPurchaseReceiptSubmitted(page, {
    expectedQty: masterData.defaultQuantity,
    itemCode: masterData.itemCode,
    purchaseOrderName,
    purchaseReceiptName,
    warehouseName: masterData.warehouseName,
  });
});




