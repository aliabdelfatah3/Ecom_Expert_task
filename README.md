# Ecom Experts Frontend Task

A React + Vite implementation of the Wyze Security System Builder.

## GitHub Repository

https://github.com/aliabdelfatah3/Ecom_Expert_task

---

## Features

- Interactive security system builder
- Accordion-based product categories
- Product variant selection
- Quantity stepper
- Dynamic order summary
- Automatic price calculations
- Bundle savings calculation
- LocalStorage persistence ("Save my system for later")
- Responsive layout

---

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- JSON

---

## Project Structure

```
src/
 ├── data/
 │    └── products.json
 ├── ProductVisual.jsx
 ├── styles.css
 └── main.jsx

public/
 └── images/
```

---

## Getting Started

Clone the repository

```bash
git clone https://github.com/aliabdelfatah3/Ecom_Expert_task.git
```

Move into the project

```bash
cd Ecom_Expert_task
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Build for production

```bash
npm run build
```

Preview the production build

```bash
npm run preview
```

---

## Persistence

The **Save my system for later** button stores the user's selected products and variants using **localStorage**.

When the user returns or refreshes the page, the saved configuration is restored automatically.

---

## Decisions & Trade-offs

- Product data is stored in a JSON file for simplicity.
- LocalStorage is used instead of a backend for persistence.
- Product visuals are rendered through reusable React components.
- Focus was placed on reusable components and clean state management.

---

## Notes

- Images are located inside the `public/images` directory.
- The project uses Vite for fast development and production builds.
