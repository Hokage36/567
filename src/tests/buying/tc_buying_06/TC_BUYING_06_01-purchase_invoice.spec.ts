import { masterData } from '../../../framework/data/master-data';
import { test } from '../../../framework/fixtures/app.fixture';
import {
  expectPurchaseInvoiceSubmitted,
} from '../../../framework/helpers/erpnext-assertions';
import { tomorrowErpDate } from '../../../framework/utils/date';

test('TC_BUYING_06_01-Lap hoa don mua hang va sinh but toan tu dong', async ({
  purchaseOrderPage,
  purchaseInvoicePage,
  page,
  purchaseReceiptPage,
}) => {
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

  await purchaseReceiptPage.openFromPurchaseOrder();
  await purchaseReceiptPage.saveAndSubmit();
  await purchaseReceiptPage.dismissMessageDialogIfPresent();

  const purchaseReceiptName = purchaseReceiptPage.currentDocumentName();

  await purchaseInvoicePage.openFromPurchaseReceipt();
  await purchaseInvoicePage.saveAndSubmit();

  const purchaseInvoiceName = purchaseInvoicePage.currentDocumentName();
  await expectPurchaseInvoiceSubmitted(page, {
    itemCode: masterData.itemCode,
    purchaseInvoiceName,
    purchaseOrderName,
    purchaseReceiptName,
  });
});




