import { masterData } from '../../../framework/data/master-data';
import { test } from '../../../framework/fixtures/app.fixture';
import {
  expectDeliveryNoteSubmitted,
  expectSalesOrderSubmitted,
} from '../../../framework/helpers/erpnext-assertions';
import { tomorrowErpDate } from '../../../framework/utils/date';

test('TC_SELLING_05_01-Giao hang tu don ban hang va cap nhat xuat kho', async ({ salesOrderPage, deliveryNotePage, page }) => {
  test.setTimeout(180000);

  await salesOrderPage.createSalesOrder({
    customerName: masterData.customerName,
    deliveryDate: tomorrowErpDate(),
    itemCode: masterData.itemCode,
    quantity: masterData.defaultQuantity,
    warehouseName: masterData.warehouseName,
  });

  const salesOrderName = salesOrderPage.currentDocumentName();
  await expectSalesOrderSubmitted(page, {
    customerName: masterData.customerName,
    salesOrderName,
  });

  await deliveryNotePage.openFromSalesOrder();
  await deliveryNotePage.saveAndSubmit();

  const deliveryNoteName = deliveryNotePage.currentDocumentName();
  await expectDeliveryNoteSubmitted(page, {
    deliveryNoteName,
    expectedQty: -Number(masterData.defaultQuantity),
    itemCode: masterData.itemCode,
    salesOrderName,
    warehouseName: masterData.warehouseName,
  });
});




