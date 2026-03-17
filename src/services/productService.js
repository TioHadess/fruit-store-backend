let products = [
    { id: 1, nome: "Banana", preco: 3.5, unidade: "kg" }
];

export function getAllProducts() {
    return products
}

export function addProduct(data) {
    const newProduct = {
        id: products.length + 1,
        ...data
    };

    products.push(newProduct);
    return newProduct;
}
