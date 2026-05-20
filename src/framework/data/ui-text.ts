export const uiText = {
  common: {
    save: 'L\u01b0u',
    submit: 'G\u1eedi',
    confirm: '\u0110\u1ed3ng \u00fd',
    create: 'T\u1ea1o',
    unsavedLabelPattern: /Ch\u01b0a l\u01b0u/i,
    missingFieldPattern: /Thi\u1ebfu tr\u01b0\u1eddng|required|khuy\u1ebft b\u1eaft bu\u1ed9c|gi\u00e1 tr\u1ecb c\u00f2n thi\u1ebfu/i,
  },
  modules: {
    sales: 'B\u00e1n h\u00e0ng',
    buying: 'Mua h\u00e0ng',
    stock: 'Kho',
  },
  dialogs: {
    materialRequest: 'Ch\u1ecdn Y\u00eau c\u1ea7u nguy\u00ean li\u1ec7u',
    defaultWarehouse: 'Kho m\u1eb7c \u0111\u1ecbnh',
  },
  createMenu: {
    deliveryNote: 'Phi\u1ebfu giao h\u00e0ng',
    salesInvoice: 'H\u00f3a \u0111\u01a1n b\u00e1n h\u00e0ng',
    payment: 'Thanh to\u00e1n',
    purchaseReceipt: 'Bi\u00ean lai nh\u1eadn h\u00e0ng',
    purchaseInvoice: 'H\u00f3a \u0111\u01a1n mua h\u00e0ng',
  },
  createMenuPattern: {
    purchaseReturn: /purchase return|purchase.*return|mua.*(quay l\u1ea1i|tr\u1edf l\u1ea1i)|quay l\u1ea1i mua|tr\u1edf l\u1ea1i mua|return|tr\u1ea3 h\u00e0ng/i,
    salesReturn: /sales return|sales.*return|b\u00e1n.*(quay l\u1ea1i|tr\u1edf l\u1ea1i)|quay l\u1ea1i b\u00e1n|tr\u1edf l\u1ea1i b\u00e1n|return|tr\u1ea3 h\u00e0ng/i,
  },
} as const;
