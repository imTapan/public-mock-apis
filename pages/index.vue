<template>
  <div class="page">
    <header class="header">
      <p class="eyebrow">Demo APIs</p>
      <h1>REST endpoints for frontend demos</h1>
      <p class="lede">
        Five static datasets with search, sort, and pagination. CORS is open.
      </p>
      <nav class="nav">
        <a v-for="api in apis" :key="api.id" :href="`#${api.id}`">
          {{ api.title }}
        </a>
      </nav>
    </header>

    <section class="card">
      <h2>Base URL</h2>
      <code>{{ baseUrl }}</code>
    </section>

    <section class="card">
      <h2>Query parameters</h2>
      <p class="hint">
        All endpoints accept the same query string.
        <code class="inline">sortOrder</code> defaults to
        <code class="inline">asc</code>, except transactions
        (<code class="inline">desc</code>).
      </p>
      <table>
        <thead>
          <tr>
            <th>Parameter</th>
            <th>Type</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>search</code></td>
            <td>string</td>
            <td>—</td>
            <td>Case-insensitive filter</td>
          </tr>
          <tr>
            <td><code>currentPage</code></td>
            <td>number</td>
            <td>1</td>
            <td>Page number</td>
          </tr>
          <tr>
            <td><code>perPage</code></td>
            <td>number</td>
            <td>5</td>
            <td>Items per page</td>
          </tr>
          <tr>
            <td><code>sortField</code></td>
            <td>string</td>
            <td>varies</td>
            <td>Field to sort by</td>
          </tr>
          <tr>
            <td><code>sortOrder</code></td>
            <td>string</td>
            <td>asc</td>
            <td><code>asc</code> or <code>desc</code></td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="card">
      <h2>Response</h2>
      <pre>{
  "items": [],
  "meta": {
    "total": 0,
    "currentPage": 1,
    "perPage": 5
  }
}</pre>
    </section>

    <section
      v-for="api in apis"
      :id="api.id"
      :key="api.id"
      class="card endpoint"
    >
      <div class="endpoint-head">
        <h2>{{ api.title }}</h2>
        <span class="count">{{ api.count }} records</span>
      </div>
      <p class="hint">{{ api.summary }}</p>
      <p class="path"><span class="method">GET</span> {{ api.path }}</p>

      <h3>Status values</h3>
      <p class="fields">
        {{ statusLine(api) }}
      </p>

      <h3>Search</h3>
      <p class="fields">{{ api.search.join(", ") }}</p>

      <h3>Sort</h3>
      <p class="fields">
        {{ api.sort.join(", ") }}
        <span class="muted">· default {{ api.defaultSort }}</span>
      </p>

      <h3>Example</h3>
      <code>{{ baseUrl }}{{ api.example }}</code>
      <pre>{{ api.response }}</pre>
    </section>

    <footer class="footer">
      <a href="https://github.com/imTapan" target="_blank" rel="noopener">
        github.com/imTapan
      </a>
    </footer>
  </div>
</template>

<script setup>
const baseUrl = "https://re-demoapi.netlify.app";

const statusLine = (api) => {
  const statuses = api.statuses.join(", ");
  return api.types ? `${statuses} · type: ${api.types.join(", ")}` : statuses;
};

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

<style scoped>
.page {
  max-width: 760px;
  margin: 0 auto;
  padding: 4rem 1.5rem 5rem;
  background: #fff;
  color: #171717;
  font-family:
    Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    sans-serif;
}

.header {
  margin-bottom: 2.5rem;
}

.eyebrow {
  margin: 0 0 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #737373;
}

h1 {
  margin: 0 0 0.75rem;
  font-size: 2rem;
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.2;
}

.lede {
  margin: 0 0 1.5rem;
  color: #525252;
  font-size: 1rem;
  line-height: 1.6;
}

.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.nav a {
  padding: 0.35rem 0.7rem;
  border: 1px solid #e5e5e5;
  border-radius: 999px;
  color: #171717;
  font-size: 0.8125rem;
  text-decoration: none;
}

.nav a:hover {
  background: #fafafa;
}

.card {
  margin-bottom: 1.25rem;
  padding: 1.5rem 0;
  border-top: 1px solid #ececec;
}

.card h2 {
  margin: 0 0 0.75rem;
  font-size: 1.05rem;
  font-weight: 600;
}

.card h3 {
  margin: 1.25rem 0 0.4rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #737373;
}

.hint {
  margin: 0 0 1rem;
  color: #525252;
  font-size: 0.9375rem;
  line-height: 1.5;
}

.endpoint {
  scroll-margin-top: 1.5rem;
}

.endpoint-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
}

code.inline {
  display: inline;
  margin: 0;
  padding: 0.05rem 0.3rem;
  word-break: normal;
}

.count {
  font-size: 0.8125rem;
  color: #737373;
  white-space: nowrap;
}

.path {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0 0.25rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.875rem;
}

.method {
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  background: #171717;
  color: #fff;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.fields {
  margin: 0;
  color: #404040;
  font-size: 0.875rem;
  line-height: 1.55;
}

.muted {
  color: #a3a3a3;
}

code {
  display: block;
  margin: 0 0 0.75rem;
  padding: 0.75rem 0.9rem;
  background: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  color: #171717;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.8125rem;
  line-height: 1.5;
  overflow-x: auto;
  word-break: break-all;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
}

th,
td {
  padding: 0.65rem 0.5rem;
  border-bottom: 1px solid #f0f0f0;
  text-align: left;
  vertical-align: top;
}

th {
  font-size: 0.75rem;
  font-weight: 600;
  color: #737373;
}

td code {
  display: inline;
  margin: 0;
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
  word-break: normal;
}

pre {
  margin: 0;
  padding: 1rem;
  background: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  color: #262626;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.78rem;
  line-height: 1.55;
  overflow-x: auto;
}

.footer {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #ececec;
  font-size: 0.8125rem;
}

.footer a {
  color: #737373;
  text-decoration: none;
}

.footer a:hover {
  color: #171717;
}

:global(html, body) {
  background: #fff;
  margin: 0;
}
</style>
