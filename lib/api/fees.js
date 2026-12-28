// Fee API operations. The existing gateway remains the source of truth.
import api from '../api';

export const feeApi = {
  summary: () => api.getFees(),
  structure: () => api.getFeeStructure(),
  assign: (form) => api.assignFee(form),
  unpaidForStudent: (id) => api.getUnpaidFees(id),
  recordPayment: (form) => api.recordPayment(form),
};
