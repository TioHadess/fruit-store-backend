import { getAllProducts, addProduct } from "../services/productService.js";

export function getProducts(req, res) {
    const products = getAllProducts();
    return res.json(products);
}

export function creataProduct(req, res) {
    const {nome, preco, unidade} = req.body;

    if (!nome || !preco || !unidade) {
        return res.status(400).json({ error: "Dados inválidos" });
    }

    const product = addProduct({nome, preco, unidade})

    return res.status(201).json(product);

}