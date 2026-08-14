import { cars } from "../data/cars";
import { queryDataset } from "../utils/query-dataset";

export default defineEventHandler((event) => {
  return queryDataset(cars, getQuery(event), {
    searchFields: [
      "make",
      "model",
      "color",
      "status",
      "bodyType",
      "fuelType",
      "transmission",
      "vin",
      "stockNumber",
      "features",
      "description",
      "dealer.name",
      "dealer.city",
      "dealer.state",
    ],
    defaultSortField: "make",
  });
});
