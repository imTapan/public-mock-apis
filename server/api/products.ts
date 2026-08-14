import { products } from "../data/products";
import { queryDataset } from "../utils/query-dataset";

export default defineEventHandler((event) => {
  return queryDataset(products, getQuery(event), {
    searchFields: [
      "name",
      "sku",
      "barcode",
      "brand",
      "category",
      "subcategory",
      "status",
      "color",
      "tags",
      "description",
      "shipping",
      "warehouseLocation",
    ],
    defaultSortField: "name",
  });
});
