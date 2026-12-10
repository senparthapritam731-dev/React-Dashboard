# React Dashboard

A React analytics and operations dashboard built with **Vite** featuring interactive time-range switching, KPI cards, a Revenue vs. Target comparison chart, live activity logging, search/category filtering, and `localStorage` persistence.

## Live Demo & Repository

- **Live Deployment:** [https://reactdashboard-beige-nine.vercel.app/](https://reactdashboard-beige-nine.vercel.app/)
- **GitHub Repository:** [https://github.com/senparthapritam731-dev/React-Dashboard](https://github.com/senparthapritam731-dev/React-Dashboard)

## Key Features

- **Time-Range Switching**: Switch between **Last 7 Days**, **Last 30 Days**, and **Last 90 Days** to update KPI metrics and chart series dynamically.
- **KPI Summary Cards**: Displays **Total Revenue** (including newly logged records), **Completed Orders**, **Active Visitors**, and **Conversion Rate** with trend badges.
- **Revenue vs. Target Chart**: Custom SVG bar comparison showing actual performance against target benchmarks across each period.
- **Live Activity Logger & Filters**: Add new records (`Orders`, `Subscriptions`, `Support`), search by ID or customer, filter by category, or reset data back to defaults.
- **Persistent Storage**: Automatically saves selected time range and activity records to browser `localStorage` (`dashboard_range` and `dashboard_activity`).

## Project Structure

```text
src/
├── components/
│   ├── KpiCard.jsx
│   └── PerformanceChart.jsx
├── data/
│   └── dashboardData.js
├── App.jsx
├── index.css
└── main.jsx
