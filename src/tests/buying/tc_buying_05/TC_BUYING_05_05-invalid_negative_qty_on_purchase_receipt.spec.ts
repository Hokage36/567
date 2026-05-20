import { test } from '../../../framework/fixtures/app.fixture';
import {
  buyingInvalidValues, mutateCurrentFormBuyingDocument, openPurchaseReceiptDraftFromPurchaseOrder } from '../../../framework/helpers/buying-test-helpers';
import { buyingNewDocumentUrlPatterns } from '../../../framework/helpers/buying-test-helpers';
import { expectDraftOrUnsavedDocument } from '../../../framework/helpers/buying-test-helpers';

test('TC_BUYING_05_05-Khong cho luu phieu nhan hang khi so luong am', async ({ purchaseReceiptPage, page, purchaseOrderPage }) => {
  test.setTimeout(180000);

  await openPurchaseReceiptDraftFromPurchaseOrder({
    purchaseReceiptPage,
    purchaseOrderPage,
  });

  await page.waitForURL(/\/app\/purchase-receipt\//, { timeout: 15000 });
  await purchaseReceiptPage.saveUntilSaved(/\/app\/purchase-receipt\/(?!new-purchase-receipt-)/);
  await mutateCurrentFormBuyingDocument(page, {
    firstItem: {
      qty: buyingInvalidValues.negativeQuantity,
    },
  });
  await purchaseReceiptPage.attemptSaveAndSubmit();

  await expectDraftOrUnsavedDocument(page, purchaseReceiptPage, 'Purchase Receipt', buyingNewDocumentUrlPatterns.purchaseReceipt);
});




