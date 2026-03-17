import express from "express";
import cors from "cors";
import productRoutes from "./routes/productRoutes.js"; 

const app = express();

app.use(cors());
app.use(express.json());

app.use("/products",  productRoutes)

app.get("/", (req, res) => {
    res.send("API da loja de frutas 🍊 rodando!")
})

export default app;
