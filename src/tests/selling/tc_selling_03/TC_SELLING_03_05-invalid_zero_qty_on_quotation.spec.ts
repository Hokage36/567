import { expect } from '../../../framework/fixtures/app.fixture';
import { test } from '../../../framework/fixtures/app.fixture';
import {
  expectDraftOrUnsavedDocument, mutateCurrentFormSellingDocument, openQuotationDraft } from '../../../framework/helpers/selling-test-helpers';
import { sellingInvalidValues, sellingNewDocumentUrlPatterns } from '../../../framework/helpers/selling-test-helpers';

test('TC_SELLING_03_05-Khong cho luu bao gia khi so luong bang 0', async ({ page, quotationPage }) => {
  await openQuotationDraft({
    page,
    quotationPage,
  });

  await mutateCurrentFormSellingDocument(page, {
    firstItem: {
      qty: sellingInvalidValues.zeroQuantity,
    },
  });

  const submitted = await quotationPage.attemptSaveAndSubmit();

  expect(submitted).toBeFalsy();
  await expectDraftOrUnsavedDocument(page, quotationPage, 'Quotation', sellingNewDocumentUrlPatterns.quotation);
});



