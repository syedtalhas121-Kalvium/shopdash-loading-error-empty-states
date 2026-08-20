# ShopDash State Audit

## Scope

ShopDash has four data-fetching screens: Dashboard, Orders, Products, and Customers. Before the implementation, each screen rendered only the happy path and provided no intentional feedback for an in-flight request, a failed request, or a successful empty response.

## Missing-state checklist

| Screen | Data source | Loading before | Error before | Empty before | Loading decision | Error copy and recovery | Empty copy and action |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Dashboard | `useDashboard` / `fetchDashboardStats` | The page heading and chart placeholder appear, but the stat cards are absent while data is in flight. | The dashboard shows the chart placeholder and no explanation when the stats request fails. | Dashboard stats are an object rather than a list; an unavailable or empty stats object needs a contextual fallback instead of blank cards. | Use four compact stat-card skeletons that mirror the KPI grid. A skeleton communicates the page structure without shifting the layout. | “We couldn’t load your dashboard metrics. Check your connection and try again.” Provide a visible Retry button. | “No dashboard metrics yet. Metrics will appear after your first store activity.” Provide a “Refresh metrics” CTA. |
| Orders | `useOrders` / `fetchOrders` | The orders area is blank until the 1.5-second mock request finishes. | The orders area remains blank when the request rejects. | An empty array renders no cards and gives no explanation or next step. | Use four `SkeletonCard` cards with `animate-pulse`, rounded borders, and placeholder rows matching `OrderCard`. | “We couldn’t load your orders. Check your connection and try again.” Provide a visible Retry button. | “No orders yet. Your first order will appear here.” Provide a “Browse products” CTA. |
| Products | `useProducts` / `fetchProducts` | The product grid is blank until the 1.2-second mock request finishes. | The product grid remains blank when the request rejects. | An empty array renders no cards and gives no explanation or next step. | Use six responsive `SkeletonCard` cards with the same proportions as `ProductCard`, including an image block and text lines. | “We couldn’t load your products. Check your connection and try again.” Provide a visible Retry button. | “No products in your inventory yet. Add your first product to start selling.” Provide an “Add a product” CTA. |
| Customers | `useCustomers` / `fetchCustomers` | The table body is empty until the 1-second mock request finishes, with no indication that rows are loading. | The table body is empty when the request rejects. | An empty array renders a table with no rows and no explanation or next step. | Use four table-shaped skeleton rows that preserve the column layout. | “We couldn’t load your customers. Check your connection and try again.” Provide a visible Retry button. | “No customers yet. Customers will appear after their first order.” Provide a “View orders” CTA. |

## State-machine order

Every screen follows the same explicit sequence:

1. Loading: `isLoading === true`.
2. Error: `error !== null` after loading completes.
3. Empty: the request succeeded but the returned data has no records, or dashboard stats are unavailable.
4. Data: render the existing happy-path UI.

The loading branch must precede the empty branch so that an initial `null` value is never mistaken for an empty response.

## Reusable component plan

The reusable components live in `src/components/states/` and are exported from `src/components/states/index.js`.

- `SkeletonCard` accepts `count` and an optional `variant` (`order`, `product`, or `table`). It uses Tailwind’s `animate-pulse` utility and preserves the shape of the target content.
- `ErrorMessage` accepts `message` and an optional `onRetry` callback. It shows an alert icon, plain-language explanation, and Retry button when recovery is available.
- `EmptyState` accepts `title`, `message`, `actionLabel`, and an optional `onAction` callback. It shows a contextual icon and a forward path without requiring every screen to hardcode the layout.

## Orders loading sketch

```text
┌──────────────────────────────────────────────────────────┐
│ Recent Orders                                  Export    │
├──────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────┐  │
│  │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░   ░░░░░░░░░░░░░░░░░ │  │
│  │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░   ░░░░░░░░░░░░░░░░░ │  │
│  └────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────┐  │
│  │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░   ░░░░░░░░░░░░░░░░░ │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘

Error state: centered alert icon, “We couldn’t load your orders”,
helpful connection guidance, and a “Try again” button.

Empty state: centered inbox icon, “No orders yet”, guidance that the
first order will appear here, and a “Browse products” button.
```

## Test fixtures

The mock API already exposes deterministic fixtures for testing: `fetchOrdersEmpty`, `fetchOrdersError`, `fetchProductsEmpty`, `fetchProductsError`, `fetchCustomersEmpty`, and `fetchCustomersError`. The app will expose a non-production `?state=empty` or `?state=error` query toggle so the required browser screenshots and demonstration can be reproduced without editing source code between states. The default route continues to use the happy-path fixtures.
