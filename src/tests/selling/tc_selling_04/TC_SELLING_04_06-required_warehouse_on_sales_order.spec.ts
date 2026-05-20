import { test } from '../../../framework/fixtures/app.fixture';
import { masterData } from '../../../framework/data/master-data';
import { tomorrowErpDate } from '../../../framework/utils/date';
import { expectDraftOrUnsavedDocument } from '../../../framework/helpers/selling-test-helpers';
import { sellingNewDocumentUrlPatterns } from '../../../framework/helpers/selling-test-helpers';

test('TC_SELLING_04_06-Khong cho luu don ban hang khi thieu kho hang', async ({ page, salesOrderPage }) => {
  await salesOrderPage.fillSalesOrderForm({
    customerName: masterData.customerName,
    deliveryDate: tomorrowErpDate(),
    itemCode: masterData.itemCode,
    quantity: masterData.defaultQuantity,
  });

  await salesOrderPage.attemptSaveAndSubmit();

  await salesOrderPage.expectMessageDialog(/cÄ‚Â¡Ă‚ÂºĂ‚Â§n nhÄ‚Â¡Ă‚ÂºĂ‚Â­p kho giao\/nhÄ‚Â¡Ă‚ÂºĂ‚Â­n|kho giao\/nhÄ‚Â¡Ă‚ÂºĂ‚Â­n|AKS001/i);
  await expectDraftOrUnsavedDocument(page, salesOrderPage, 'Sales Order', sellingNewDocumentUrlPatterns.salesOrder);
});



