import { masterData } from '../../../framework/data/master-data';
import { test } from '../../../framework/fixtures/app.fixture';
import {
  expectSalesInvoiceSubmitted,
} from '../../../framework/helpers/erpnext-assertions';
import { tomorrowErpDate } from '../../../framework/utils/date';

test('TC_SELLING_06_01-Lap hoa don ban hang va sinh but toan tu dong', async ({
  salesOrderPage,
  deliveryNotePage,
  salesInvoicePage,
  page,
  stockEntryPage,
}) => {
  test.setTimeout(180000);

  await stockEntryPage.createStockEntry({
    stockEntryType: masterData.stockEntryType,
    itemCode: masterData.itemCode,
    quantity: masterData.stockReconciliationQuantity,
    warehouseName: masterData.warehouseName,
  });
  await stockEntryPage.submit();

  await salesOrderPage.createSalesOrder({
    customerName: masterData.customerName,
    deliveryDate: tomorrowErpDate(),
    itemCode: masterData.itemCode,
    quantity: masterData.defaultQuantity,
    rate: masterData.itemRate,
    warehouseName: masterData.warehouseName,
  });

  const salesOrderName = salesOrderPage.currentDocumentName();

  await deliveryNotePage.openFromSalesOrder();
  await deliveryNotePage.saveAndSubmit();

  const deliveryNoteName = deliveryNotePage.currentDocumentName();
  await deliveryNotePage.dismissMessageDialogIfPresent();

  await salesInvoicePage.openFromDeliveryNote();
  await salesInvoicePage.saveAndSubmit();

  const salesInvoiceName = salesInvoicePage.currentDocumentName();
  await expectSalesInvoiceSubmitted(page, {
    deliveryNoteName,
    itemCode: masterData.itemCode,
    salesInvoiceName,
    salesOrderName,
  });
});






