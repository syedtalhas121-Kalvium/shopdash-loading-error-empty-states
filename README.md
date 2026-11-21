# ShopDash — Intentional UX States

ShopDash is a React e-commerce dashboard that makes every asynchronous data request explicit. Dashboard, Orders, Products, and Customers render a deliberate **Loading → Error → Empty → Data** state machine instead of leaving users with a blank screen.

## Live Deployment

The production deployment is published through GitHub Pages at:

https://syedtalhas121-Kalvium.github.io/shopdash-loading-error-empty-states/

## Run locally

```bash
npm install
npm run dev
```

The application uses deterministic mock API data. For repeatable browser demonstrations, append `?state=error` or `?state=empty` to any data-fetching screen. The default URL demonstrates the happy path; every request retains its natural delay so the loading skeletons can be observed.

| Screen | Loading treatment | Error recovery | Empty-state action |
| --- | --- | --- | --- |
| Dashboard | Four KPI skeletons | Retry dashboard metrics | Refresh metrics |
| Orders | Four order-shaped skeleton cards | Retry order request | Browse products |
| Products | Six product-shaped skeleton cards | Retry inventory request | Opens a working demo add-product form |
| Customers | Four table-shaped skeleton rows | Retry customer request | View orders |

## Reusable components

The state components are in `src/components/states/` and are exported from `src/components/states/index.js`. `SkeletonCard` accepts `count` and `variant` props for order, product, KPI, and customer-table layouts. `ErrorMessage` accepts a user-facing message and an optional `onRetry` callback. `EmptyState` accepts contextual copy, iconography, and an optional CTA.

## Verification evidence

The `screenshots/` directory contains six browser captures covering loading, error, and empty states on both Orders and Products. `STATES-AUDIT.md` documents the pre-implementation gaps, planned copy, component decisions, and test fixtures. `VERIFICATION-NOTES.md` records the observed happy path and non-happy-path behavior.

## Video walkthrough

[Watch the 2–3 minute loading, error, and empty-state walkthrough](https://drive.google.com/file/d/1Oo38K2dbs8C2O-0COcjyyYeTnCAjyhME/view?usp=sharing)

