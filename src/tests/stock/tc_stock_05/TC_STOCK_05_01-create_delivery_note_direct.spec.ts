import { masterData } from '../../../framework/data/master-data';
import { expectDeliveryNoteSubmitted } from '../../../framework/helpers/erpnext-assertions';
import { test } from '../../../framework/fixtures/app.fixture';

test('TC_STOCK_05_01-Tao phieu giao hang', async ({ deliveryNotePage, page, stockEntryPage }) => {
  test.setTimeout(180000);

  await stockEntryPage.createStockEntry({
    stockEntryType: masterData.stockEntryType,
    itemCode: masterData.itemCode,
    quantity: masterData.stockReconciliationQuantity,
    warehouseName: masterData.warehouseName,
  });
  await stockEntryPage.submit();
  await stockEntryPage.dismissMessageDialogIfPresent();

  await deliveryNotePage.createDeliveryNote({
    customerName: masterData.customerName,
    itemCode: masterData.itemCode,
    warehouseName: masterData.warehouseName,
    quantity: masterData.defaultQuantity,
    stockUom: masterData.stockUom,
  });

  await deliveryNotePage.submit();

  const deliveryNoteName = deliveryNotePage.currentDocumentName();
  await expectDeliveryNoteSubmitted(page, {
    deliveryNoteName,
    expectedQty: -Number(masterData.defaultQuantity),
    itemCode: masterData.itemCode,
    warehouseName: masterData.warehouseName,
  });
});


