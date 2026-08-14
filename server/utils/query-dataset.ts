type QueryValue = string | number | undefined | null;

interface DatasetQuery {
  search?: QueryValue;
  currentPage?: QueryValue;
  perPage?: QueryValue;
  sortField?: QueryValue;
  sortOrder?: QueryValue;
}

interface QueryOptions {
  searchFields: string[];
  defaultSortField: string;
  defaultSortOrder?: "asc" | "desc";
}

function getByPath(item: Record<string, unknown>, path: string): unknown {
  return path.split(".").reduce<unknown>((value, key) => {
    if (value && typeof value === "object") {
      return (value as Record<string, unknown>)[key];
    }
    return undefined;
  }, item);
}

function toSearchText(value: unknown): string {
  if (value == null) return "";
  if (Array.isArray(value)) return value.map(toSearchText).join(" ");
  if (typeof value === "object") {
    return Object.values(value as Record<string, unknown>)
      .map(toSearchText)
      .join(" ");
  }
  return String(value);
}

function compareValues(aVal: unknown, bVal: unknown, sortOrder: string): number {
  if (aVal == null && bVal == null) return 0;
  if (aVal == null) return 1;
  if (bVal == null) return -1;

  if (typeof aVal === "number" && typeof bVal === "number") {
    return sortOrder === "desc" ? bVal - aVal : aVal - bVal;
  }

  if (typeof aVal === "boolean" && typeof bVal === "boolean") {
    return sortOrder === "desc"
      ? Number(bVal) - Number(aVal)
      : Number(aVal) - Number(bVal);
  }

  return sortOrder === "desc"
    ? String(bVal).localeCompare(String(aVal))
    : String(aVal).localeCompare(String(bVal));
}

export function queryDataset<T>(
  items: T[],
  query: DatasetQuery,
  options: QueryOptions
) {
  const search = String(query.search || "").toLowerCase();
  const currentPage = parseInt(String(query.currentPage || ""), 10) || 1;
  const perPage = parseInt(String(query.perPage || ""), 10) || 5;
  const sortField = String(query.sortField || options.defaultSortField);
  const sortOrder = String(
    query.sortOrder || options.defaultSortOrder || "asc"
  ).toLowerCase();

  const asRecord = (item: T) => item as Record<string, unknown>;

  const filtered = search
    ? items.filter((item) =>
        options.searchFields.some((field) =>
          toSearchText(getByPath(asRecord(item), field))
            .toLowerCase()
            .includes(search)
        )
      )
    : items;

  const sorted = [...filtered].sort((a, b) =>
    compareValues(
      getByPath(asRecord(a), sortField),
      getByPath(asRecord(b), sortField),
      sortOrder
    )
  );

  const total = sorted.length;
  const start = (currentPage - 1) * perPage;

  return {
    items: sorted.slice(start, start + perPage),
    meta: {
      total,
      currentPage,
      perPage,
    },
  };
}
