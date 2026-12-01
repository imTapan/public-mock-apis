<template>
  <UContainer class="max-w-3xl py-16">
    <UPageHeader
      headline="Demo APIs"
      title="REST endpoints for frontend demos"
      description="Five static datasets with search, sort, and pagination. CORS is open."
    >
      <template #links>
        <UButton
          v-for="api in apis"
          :key="api.id"
          :to="`#${api.id}`"
          :label="api.title"
          color="neutral"
          variant="outline"
          size="sm"
        />
        <UColorModeButton />
      </template>
    </UPageHeader>

    <div class="flex flex-col gap-6 mt-8">
      <UCard>
        <template #header>
          <h2 class="font-semibold">Base URL</h2>
        </template>
        <UButton
          :label="baseUrl"
          color="neutral"
          variant="subtle"
          class="font-mono"
          icon="i-lucide-copy"
          trailing
          @click="copy(baseUrl)"
        />
      </UCard>

      <UCard>
        <template #header>
          <h2 class="font-semibold">Query parameters</h2>
          <p class="text-sm text-muted mt-1">
            All endpoints accept the same query string. <UKbd>sortOrder</UKbd>
            defaults to <UKbd>asc</UKbd>, except transactions
            (<UKbd>desc</UKbd>).
          </p>
        </template>
        <UTable :data="paramRows" :columns="paramColumns" />
      </UCard>

      <UCard>
        <template #header>
          <h2 class="font-semibold">Response</h2>
        </template>
        <ProsePre class="my-0">{{ responseShape }}</ProsePre>
      </UCard>

      <UCard v-for="api in apis" :id="api.id" :key="api.id" class="scroll-mt-6">
        <template #header>
          <div class="flex items-center justify-between gap-4">
            <h2 class="font-semibold">{{ api.title }}</h2>
            <UBadge :label="`${api.count} records`" color="neutral" variant="subtle" />
          </div>
          <p class="text-sm text-muted mt-1">{{ api.summary }}</p>
        </template>

        <div class="flex flex-col gap-5">
          <div class="flex items-center gap-2 font-mono text-sm">
            <UBadge label="GET" color="neutral" />
            {{ api.path }}
          </div>

          <div>
            <h3 class="text-xs font-semibold uppercase text-muted mb-2">Status values</h3>
            <div class="flex flex-wrap gap-1.5">
              <UBadge v-for="s in api.statuses" :key="s" :label="s" variant="subtle" />
              <UBadge
                v-for="t in api.types || []"
                :key="t"
                :label="`type: ${t}`"
                color="neutral"
                variant="outline"
              />
            </div>
          </div>

          <div>
            <h3 class="text-xs font-semibold uppercase text-muted mb-2">Search</h3>
            <div class="flex flex-wrap gap-1.5">
              <UBadge v-for="f in api.search" :key="f" :label="f" color="neutral" variant="subtle" />
            </div>
          </div>

          <div>
            <h3 class="text-xs font-semibold uppercase text-muted mb-2">
              Sort
              <span class="normal-case font-normal">· default {{ api.defaultSort }}</span>
            </h3>
            <div class="flex flex-wrap gap-1.5">
              <UBadge v-for="f in api.sort" :key="f" :label="f" color="neutral" variant="subtle" />
            </div>
          </div>

          <div>
            <h3 class="text-xs font-semibold uppercase text-muted mb-2">Example</h3>
            <UButton
              :label="baseUrl + api.example"
              color="neutral"
              variant="subtle"
              class="font-mono break-all text-left"
              icon="i-lucide-copy"
              trailing
              @click="copy(baseUrl + api.example)"
            />
          </div>

          <ProsePre class="my-0">{{ api.response }}</ProsePre>
        </div>
      </UCard>
    </div>

    <USeparator class="mt-10" />
    <footer class="py-4 text-sm">
      <ULink to="https://github.com/imTapan" target="_blank" class="text-muted">
        github.com/imTapan
      </ULink>
    </footer>
  </UContainer>
</template>
<script setup>
const baseUrl = "https://re-demoapi.netlify.app";

const toast = useToast();
const copy = async (text) => {
  await navigator.clipboard.writeText(text);
  toast.add({ title: "Copied", description: text, color: "success" });
};
const paramColumns = [
  { accessorKey: "parameter", header: "Parameter" },
  { accessorKey: "type", header: "Type" },
  { accessorKey: "default", header: "Default" },
  { accessorKey: "description", header: "Description" },
];
const paramRows = [
  { parameter: "search", type: "string", default: "—", description: "Case-insensitive filter" },
  { parameter: "currentPage", type: "number", default: "1", description: "Page number" },
  { parameter: "perPage", type: "number", default: "5", description: "Items per page" },
  { parameter: "sortField", type: "string", default: "varies", description: "Field to sort by" },
  { parameter: "sortOrder", type: "string", default: "asc", description: "asc or desc" },
];
const responseShape = `{
  "items": [],
  "meta": {
    "total": 0,
    "currentPage": 1,
    "perPage": 5
  }
}`;
const apis = [
  {
    id: "users",
    title: "Users",
    path: "/api/users",
    count: 150,
    summary: "Accounts with role, plan, location, and activity fields.",
    statuses: ["active", "inactive", "pending", "suspended"],
    search: [
      "name",
      "email",
      "phone",
      "status",
      "role",
      "department",
      "plan",
      "tags",
      "city",
      "country",
    ],
    sort: [
      "name",
      "email",
      "age",
      "status",
      "role",
      "department",
      "plan",
      "joinDate",
      "rating",
      "loginCount",
    ],
    defaultSort: "name asc",
    example:
      "/api/users?search=active&currentPage=1&perPage=5&sortField=age&sortOrder=desc",
    response: `{
  "items": [
    {
      "id": "USR-00001",
      "name": "Tina Thompson",
      "firstName": "Tina",
      "lastName": "Thompson",
      "email": "tinathompson@hotmail.com",
      "phone": "(424) 253-9869",
      "age": 24,
      "status": "active",
      "role": "Editor",
      "department": "Finance",
      "plan": "Enterprise",
      "isVerified": false,
      "joinDate": "2025-12-08",
      "lastLogin": "2026-07-26T22:25:40.740Z",
      "loginCount": 249,
      "location": {
        "country": "United Kingdom",
        "city": "London",
        "timezone": "Europe/London"
      },
      "device": "Desktop",
      "referralSource": "Direct",
      "tags": ["vip"],
      "rating": 4.2,
      "avatarUrl": "https://i.pravatar.cc/150?u=tinathompson@hotmail.com1",
      "bio": "Editor in Finance at a enterprise tier account, based in London."
    }
  ],
  "meta": { "total": 150, "currentPage": 1, "perPage": 5 }
}`,
  },
  {
    id: "cars",
    title: "Cars",
    path: "/api/cars",
    count: 120,
    summary: "Vehicle inventory with dealer, mileage, and feature data.",
    statuses: ["available", "reserved", "sold"],
    search: [
      "make",
      "model",
      "color",
      "status",
      "bodyType",
      "fuelType",
      "vin",
      "stockNumber",
      "dealer",
    ],
    sort: [
      "make",
      "model",
      "year",
      "price",
      "mileage",
      "status",
      "listedDate",
      "rating",
    ],
    defaultSort: "make asc",
    example:
      "/api/cars?search=available&currentPage=1&perPage=5&sortField=price&sortOrder=desc",
    response: `{
  "items": [
    {
      "id": "CAR-0001",
      "make": "Jeep",
      "model": "Renegade",
      "year": 2024,
      "color": "Yellow",
      "bodyType": "Wagon",
      "status": "sold",
      "price": 58500,
      "mileage": 23200,
      "fuelType": "Gasoline",
      "transmission": "Manual",
      "doors": 4,
      "vin": "XVGTABSNK8CLPTVGD",
      "stockNumber": "STK-00001",
      "mpg": { "city": 37, "highway": 45 },
      "electricRangeMiles": null,
      "features": ["Backup Camera", "Premium Sound System"],
      "rating": 4.4,
      "imageUrl": "https://source.unsplash.com/collection/car/1",
      "dealer": {
        "name": "Northgate Vehicle Sales",
        "city": "Seattle",
        "state": "WA"
      },
      "listedDate": "2026-07-08"
    }
  ],
  "meta": { "total": 120, "currentPage": 1, "perPage": 5 }
}`,
  },
  {
    id: "products",
    title: "Products",
    path: "/api/products",
    count: 130,
    summary: "Catalog items with pricing, stock, and warehouse fields.",
    statuses: ["in_stock", "low_stock", "out_of_stock", "discontinued"],
    search: [
      "name",
      "sku",
      "brand",
      "category",
      "subcategory",
      "status",
      "color",
      "tags",
    ],
    sort: [
      "name",
      "brand",
      "price",
      "stockQty",
      "rating",
      "status",
      "dateAdded",
    ],
    defaultSort: "name asc",
    example:
      "/api/products?search=electronics&currentPage=1&perPage=5&sortField=price&sortOrder=asc",
    response: `{
  "items": [
    {
      "id": "PROD-00001",
      "sku": "ELE-00001",
      "barcode": "244289688895",
      "name": "Apple Ceramic Laptops",
      "brand": "Apple",
      "category": "Electronics",
      "subcategory": "Laptops",
      "price": 1083.04,
      "salePrice": 671.48,
      "onSale": true,
      "discountPct": 38,
      "currency": "USD",
      "status": "in_stock",
      "stockQty": 232,
      "color": "Red",
      "rating": 5,
      "reviewCount": 2072,
      "tags": ["trending", "new-arrival"],
      "shipping": "Same-Day",
      "dateAdded": "2022-09-01",
      "imageUrl": "https://source.unsplash.com/collection/product/1",
      "warehouseLocation": "WH-3-C11"
    }
  ],
  "meta": { "total": 130, "currentPage": 1, "perPage": 5 }
}`,
  },
  {
    id: "invoices",
    title: "Invoices",
    path: "/api/invoices",
    count: 100,
    summary: "Billing records with line items, tax, and payment status.",
    statuses: ["paid", "pending", "overdue", "refunded", "void"],
    search: [
      "invoiceNumber",
      "customerName",
      "customerEmail",
      "status",
      "currency",
      "paymentMethod",
      "poNumber",
    ],
    sort: [
      "invoiceNumber",
      "issueDate",
      "dueDate",
      "total",
      "balanceDue",
      "status",
    ],
    defaultSort: "issueDate asc",
    example:
      "/api/invoices?search=paid&currentPage=1&perPage=5&sortField=total&sortOrder=desc",
    response: `{
  "items": [
    {
      "id": "INVOICE-00001",
      "invoiceNumber": "INV-2026-00001",
      "customerName": "Rachel Lopez",
      "customerEmail": "rachel.lopez@business.co",
      "status": "paid",
      "issueDate": "2024-08-29",
      "dueDate": "2024-09-05",
      "paidDate": "2024-09-10",
      "netTerms": "Net 7",
      "currency": "EUR",
      "currencySymbol": "€",
      "lineItems": [
        {
          "description": "Web Design Package",
          "quantity": 7,
          "unitPrice": 876.4,
          "total": 6134.8
        }
      ],
      "subtotal": 10357,
      "taxRate": 0.07,
      "taxAmount": 724.99,
      "discountPct": null,
      "discountAmount": null,
      "total": 11081.99,
      "amountPaid": 11081.99,
      "balanceDue": 0,
      "paymentMethod": "Credit Card",
      "isRecurring": false,
      "poNumber": null
    }
  ],
  "meta": { "total": 100, "currentPage": 1, "perPage": 5 }
}`,
  },
  {
    id: "transactions",
    title: "Transactions",
    path: "/api/transactions",
    count: 200,
    summary: "Bank activity with merchant, account, and signed amounts.",
    statuses: ["posted"],
    types: ["debit", "credit"],
    search: [
      "merchant",
      "category",
      "type",
      "status",
      "refNumber",
      "paymentChannel",
      "location",
      "account",
    ],
    sort: ["date", "amount", "merchant", "category", "type", "status"],
    defaultSort: "date desc",
    example:
      "/api/transactions?search=debit&currentPage=1&perPage=5&sortField=amount&sortOrder=desc",
    response: `{
  "items": [
    {
      "id": "TXN-00121",
      "refNumber": "TXN00000121",
      "date": "2026-08-09",
      "postedDate": "2026-08-09",
      "merchant": "Amtrak",
      "category": "Transportation",
      "type": "debit",
      "amount": 145.41,
      "signedAmount": -145.41,
      "status": "posted",
      "account": {
        "type": "Checking",
        "name": "Rewards Credit Card",
        "number": "****8462"
      },
      "paymentChannel": "Card Payment",
      "location": "Online",
      "balanceAfter": 2171.7,
      "isRecurring": false,
      "notes": null
    }
  ],
  "meta": { "total": 200, "currentPage": 1, "perPage": 5 }
}`,
  },
];

useHead({
  title: "Demo API Documentation",
  meta: [
    {
      name: "description",
      content:
        "Static REST APIs for users, cars, products, invoices, and transactions.",
    },
  ],
});
</script>

