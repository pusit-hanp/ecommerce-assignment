# Next.js E-Commerce Dashboard

A robust, responsive e-commerce product listing application built with **Next.js 16.1.6**, **TypeScript**, and **Tailwind CSS v4**.

## 🚀 Features

- **Product Grid:** Responsive layout (Mobile: 1col, Tablet: 2col, Desktop: 3-4col).
- **Infinite Scroll:** Simulated client-side pagination for smooth browsing.
- **Advanced Filtering:** Filter by Category, Price Range, and Search Text.
- **URL Syncing:** Shareable URLs! Active filters sync directly to the URL query parameters.
- **Shopping Cart:**
  - Slide-over sidebar.
  - Add/Remove items.
  - Quantity controls.
  - **Persistence:** Cart saves to `localStorage` (survives page refreshes).
- **Export Feature:** "Export JSON" button flattens the cart structure for data analysis.

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS v4
- **State Management:** React Context API + useReducer
- **Data Source:** Fake Store API

## 📦 Getting Started

1.  **Clone the repository:**

    ```bash
    git clone [https://github.com/pusit-hanp/ecommerce-assignment.git](https://github.com/pusit-hanp/ecommerce-assignment.git)
    cd ecommerce-assignment
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Run the development server:**

    ```bash
    npm run dev
    ```

4.  **Open the app:**
    Visit `http://localhost:3000` in your browser.

## 🧪 How to Test Features

- **Infinite Scroll:** Scroll to the bottom of the grid to trigger the loader.
- **Cart Persistence:** Add items, then refresh the page. Items will remain.
- **Export:** Open the Cart Sidebar -> Click "Export JSON" -> Check the Browser Console (F12).

## 📝 Assumptions

- **Pagination:** Since the Fake Store API is small (20 items), I implemented "Client-Side Infinite Scroll" (fetching all data once and revealing it in chunks) for better performance than repeated API calls.
- **Images:** `next.config.ts` is configured to allow images strictly from `fakestoreapi.com`.
