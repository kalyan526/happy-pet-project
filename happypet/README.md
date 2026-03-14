# HappyPet – Pet E‑commerce Frontend

HappyPet is a **simple e‑commerce web app** (frontend + small Node/Express backend) where people who have **cats and dogs** can buy:

- Pet food  
- Clothes for pets  
- Pet medicines  
- Pet toys  
- Pet accessories  

The left sidebar shows all these categories, and the main area shows matching products. Users can **filter by pet type (dog/cat)**, **search**, **sort by price**, add items to a **cart**, and open a **cart drawer** to see totals.

## How to run (with backend API)

1. Open this folder in your editor / terminal:

```bash
cd happypet
```

2. Install dependencies:

```bash
npm install
```

3. Start the Node/Express server (serves API + static files):

```bash
npm run start
```

4. Open `http://localhost:3000` in your browser.

The backend exposes a simple `GET /api/products` endpoint that returns all products in JSON format, and serves the static frontend (`index.html`, `styles.css`, `script.js`).

## Files

- `index.html` – page layout and structure  
- `styles.css` – modern dark UI styling  
- `script.js` – loads products from backend and handles filtering + cart logic  
- `server.js` – Node/Express server with `/api/products` endpoint  
- `package.json` – project metadata and scripts (`npm start`)  

