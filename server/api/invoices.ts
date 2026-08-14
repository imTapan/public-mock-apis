import { invoices } from "../data/invoices";
import { queryDataset } from "../utils/query-dataset";

export default defineEventHandler((event) => {
  return queryDataset(invoices, getQuery(event), {
    searchFields: [
      "invoiceNumber",
      "customerName",
      "customerEmail",
      "status",
      "currency",
      "paymentMethod",
      "poNumber",
      "notes",
      "netTerms",
      "lineItems",
    ],
    defaultSortField: "issueDate",
  });
});
