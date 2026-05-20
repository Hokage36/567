import { test } from '../../../framework/fixtures/app.fixture';
import { masterData } from '../../../framework/data/master-data';
import { tomorrowErpDate } from '../../../framework/utils/date';
import { expectDraftOrUnsavedDocument } from '../../../framework/helpers/selling-test-helpers';
import { sellingNewDocumentUrlPatterns } from '../../../framework/helpers/selling-test-helpers';

test('TC_SELLING_04_05-Khong cho luu don ban hang khi thieu ma hang', async ({ page, salesOrderPage }) => {
  await salesOrderPage.fillSalesOrderForm({
    customerName: masterData.customerName,
    deliveryDate: tomorrowErpDate(),
    quantity: masterData.defaultQuantity,
    warehouseName: masterData.warehouseName,
  });

  await salesOrderPage.attemptSaveAndSubmit();

  await salesOrderPage.expectMissingFieldDialog();
  await expectDraftOrUnsavedDocument(page, salesOrderPage, 'Sales Order', sellingNewDocumentUrlPatterns.salesOrder);
});



