import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Initialize Database
const db = new Database("products.db");

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    display_name TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER,
    name TEXT NOT NULL,
    price TEXT NOT NULL,
    description TEXT,
    image_name TEXT,
    FOREIGN KEY (category_id) REFERENCES categories(id)
  );
`);

// Seed initial data if empty
const categoryCount = db.prepare("SELECT COUNT(*) as count FROM categories").get() as { count: number };
if (categoryCount.count === 0) {
  const insertCategory = db.prepare("INSERT INTO categories (name, display_name) VALUES (?, ?)");
  insertCategory.run("cement", "Cement Products");
  insertCategory.run("steel", "Steel Products");
  insertCategory.run("nails", "Nails");
  insertCategory.run("sheets", "Sheets");
  insertCategory.run("tubes", "Square Tubes");

  const categories = db.prepare("SELECT id, name FROM categories").all() as { id: number, name: string }[];
  const catMap = Object.fromEntries(categories.map(c => [c.name, c.id]));

  const insertProduct = db.prepare("INSERT INTO products (category_id, name, price, description, image_name) VALUES (?, ?, ?, ?, ?)");
  
  // Cement
  insertProduct.run(catMap["cement"], "Simba Cement 32.5R", "KSh 550 per 50kg bag", "General purpose cement for masonry and plastering.", "https://drive.google.com/thumbnail?id=17lvtyFd4N2zts7HpAKf1ulOsnozznmdA&sz=w1000");
  insertProduct.run(catMap["cement"], "Simba Power Cement 42.5N", "KSh 680 per 50kg bag", "High strength cement for structural concrete.", "https://drive.google.com/thumbnail?id=14v7b4bxkbJi3pR9PmhJ3JAIzt_uZUj-N&sz=w1000");

  // Steel
  insertProduct.run(catMap["steel"], "D8 Steel", "KSh 450", "High tensile ribbed steel bar.", "https://drive.google.com/thumbnail?id=1O2ndHoTTNYcZGaK8ZSGpP-HIQudEN7z8&sz=w1000&v=1");
  insertProduct.run(catMap["steel"], "D10 Steel", "KSh 750", "High tensile ribbed steel bar.", "https://drive.google.com/thumbnail?id=1Mhud5MHwUddoH82_5zWzRXeHnjy1ICrU&sz=w1000");
  insertProduct.run(catMap["steel"], "D12 Steel", "KSh 950", "High tensile ribbed steel bar.", "https://drive.google.com/thumbnail?id=1bYuMBaD8cQWE7mTQTZdrHCAVcvSVjzNh&sz=w1000");
  insertProduct.run(catMap["steel"], "D16 Steel", "KSh 1,850", "High tensile ribbed steel bar.", "https://drive.google.com/thumbnail?id=1_wZLTbARPK6E-Ab06PFt9VcLA4IDR9_l&sz=w1000");
  insertProduct.run(catMap["steel"], "D20 Steel", "KSh 2,850", "High tensile ribbed steel bar.", "https://drive.google.com/thumbnail?id=1pI0YN2S7d_ra1XXXLtNW96gPAi5nowgV&sz=w1000");
  insertProduct.run(catMap["steel"], "Mesh BRC A610", "KSh 43,250", "Welded steel mesh for concrete reinforcement.", "https://drive.google.com/thumbnail?id=1Nd7Uol4SJETeSNyJk4YmUlsXhM31nu1N&sz=w1000");
  insertProduct.run(catMap["steel"], "Mesh BRC A98", "KSh 16,500", "Welded steel mesh for concrete reinforcement.", "https://drive.google.com/thumbnail?id=1Nd7Uol4SJETeSNyJk4YmUlsXhM31nu1N&sz=w1000");
  insertProduct.run(catMap["steel"], "Mesh BRC A142", "KSh 23,000", "Welded steel mesh for concrete reinforcement.", "https://drive.google.com/thumbnail?id=1ncAVYGlBnvpl4UdH5iGmaZfl0RvOVs9A&sz=w1000");
  insertProduct.run(catMap["steel"], "Mesh BRC A66", "KSh 12,500", "Welded steel mesh for concrete reinforcement.", "https://drive.google.com/thumbnail?id=1ncAVYGlBnvpl4UdH5iGmaZfl0RvOVs9A&sz=w1000");
  insertProduct.run(catMap["steel"], "Barbed Wire 610M", "KSh 2,800", "Galvanized barbed wire for fencing.", "https://drive.google.com/thumbnail?id=1hfSql5ZLX0p0sz8_aXBgmpFcDSjRm1iH&sz=w1000");
  insertProduct.run(catMap["steel"], "Hoop Iron (25kg)", "KSh 2,300", "Galvanized hoop iron for roofing.", "https://drive.google.com/thumbnail?id=170NDDe6qm88_fcx5njIXS9BAPiNVro5e&sz=w1000");
  insertProduct.run(catMap["steel"], "Binding Wire (25kg)", "KSh 2,200", "Quality annealed binding wire.", "https://drive.google.com/thumbnail?id=1-BV3irshUbwDnazoNJ1lKYkRG4eI9rqZ&sz=w1000");

  // Nails
  insertProduct.run(catMap["nails"], "Ordinary Nails", "KSh 160 per Kg", "Standard building nails.", "https://drive.google.com/thumbnail?id=18e2u6JfFouw_AuCBL5YpBMvj-NugPbwk&sz=w1000");
  insertProduct.run(catMap["nails"], "Roofing Nails", "KSh 220 per Kg", "Umbrella head roofing nails.", "https://drive.google.com/thumbnail?id=17Np1MbCec0HMNm0yWR5VDzsmdSsiqRv4&sz=w1000");

  // Sheets
  insertProduct.run(catMap["sheets"], "Black Polythene Paper", "KSh 1,700", "Damp proof membrane.", "https://drive.google.com/thumbnail?id=1_7HNy5vCZ4w5kDNWzD1yTMISFIQBR_U6&sz=w1000");
  insertProduct.run(catMap["sheets"], "Plain Sheet", "KSh 300 per m²", "Galvanized plain steel sheet.", "https://drive.google.com/thumbnail?id=1LFz2dFP9bMqhBv4gN1hXJRcWETfe1svz&sz=w1000");

  // Tubes
  insertProduct.run(catMap["tubes"], "Square Tube 3\" × 3\" × 2.5mm", "KSh 3,600", "Structural square hollow section.", "https://drive.google.com/thumbnail?id=1OxzN3x_VKm2yahzKjvPwhSSnUSI7H656&sz=w1000");
  insertProduct.run(catMap["tubes"], "Square Tube 4\" × 4\" × 2mm", "KSh 6,000", "Structural square hollow section.", "https://drive.google.com/thumbnail?id=1WPD5jrdhk7fWBZ0lMgG6K6wF1IB_QNNr&sz=w1000");
  insertProduct.run(catMap["tubes"], "Square Tube 4\" × 4\" × 3mm", "KSh 6,200", "Structural square hollow section.", "https://drive.google.com/thumbnail?id=1WPD5jrdhk7fWBZ0lMgG6K6wF1IB_QNNr&sz=w1000");
  insertProduct.run(catMap["tubes"], "Square Tube 1½\" × 1½\"", "KSh 750", "Structural square hollow section.", "https://drive.google.com/thumbnail?id=1zDK74alDwxaBZ8ypDR3-q67RHL7cNAvT&sz=w1000");
  insertProduct.run(catMap["tubes"], "Square Tube 2\" × 2\"", "KSh 950", "Structural square hollow section.", "https://drive.google.com/thumbnail?id=1MCsGdmyfUPhtcW3FxrWkl-Qf00aSy110&sz=w1000");
}

app.use(express.json());

// API Routes
app.get("/api/products", (req, res) => {
  const products = db.prepare(`
    SELECT p.*, c.name as category_name 
    FROM products p 
    JOIN categories c ON p.category_id = c.id
  `).all();
  
  const categories = db.prepare("SELECT * FROM categories").all();
  
  res.json({ products, categories });
});

app.post("/api/products", (req, res) => {
  const { category_id, name, price, description, image_name } = req.body;
  try {
    const info = db.prepare(`
      INSERT INTO products (category_id, name, price, description, image_name) 
      VALUES (?, ?, ?, ?, ?)
    `).run(category_id, name, price, description, image_name);
    res.json({ id: info.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: "Failed to add product" });
  }
});

app.delete("/api/products/:id", (req, res) => {
  try {
    db.prepare("DELETE FROM products WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete product" });
  }
});

// Vite integration
if (process.env.NODE_ENV !== "production") {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
} else {
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
