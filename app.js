import express from "express";
import { ObjectId } from "mongodb";
import "dotenv/config";

import { connectToDatabase, getDatabase } from "./db/index.js";

const app = express();

const PORT = process.env.PORT || 3000;
const PRODUCTS_COLLECTION = "products";

app.use(express.json());

function isValidProductData(data) {
  const { name, price, description } = data;

  if (!name || typeof name !== "string" || name.trim().length === 0) {
    return {
      isValid: false,
      message: "Product name is required and must be a non-empty string",
    };
  }

  if (price === undefined || typeof price !== "number" || price <= 0) {
    return {
      isValid: false,
      message: "Product price is required and must be a positive number",
    };
  }

  if (
    description === undefined ||
    typeof description !== "string" ||
    description.trim().length === 0
  ) {
    return {
      isValid: false,
      message: "Product description is required and must be a non-empty string",
    };
  }

  return {
    isValid: true,
    message: null,
  };
}

function prepareProductData(data) {
  return {
    name: data.name.trim(),
    price: data.price,
    description: data.description.trim(),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Products MongoDB CRUD API is running",
    endpoints: {
      createProduct: "POST /products",
      getAllProducts: "GET /products",
      getProductById: "GET /products/:id",
      updateProduct: "PUT /products/:id",
      deleteProduct: "DELETE /products/:id",
    },
  });
});

app.post("/products", async (req, res) => {
  try {
    const validation = isValidProductData(req.body);

    if (!validation.isValid) {
      return res.status(400).json({
        message: validation.message,
      });
    }

    const db = getDatabase();
    const productsCollection = db.collection(PRODUCTS_COLLECTION);

    const productData = prepareProductData(req.body);

    const result = await productsCollection.insertOne(productData);

    res.status(201).json({
      message: "Product created successfully",
      product: {
        _id: result.insertedId,
        ...productData,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create product",
      error: error.message,
    });
  }
});

app.get("/products", async (req, res) => {
  try {
    const db = getDatabase();
    const productsCollection = db.collection(PRODUCTS_COLLECTION);

    const products = await productsCollection
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get products",
      error: error.message,
    });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const db = getDatabase();
    const productsCollection = db.collection(PRODUCTS_COLLECTION);

    const product = await productsCollection.findOne({
      _id: new ObjectId(id),
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get product",
      error: error.message,
    });
  }
});

app.put("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const validation = isValidProductData(req.body);

    if (!validation.isValid) {
      return res.status(400).json({
        message: validation.message,
      });
    }

    const db = getDatabase();
    const productsCollection = db.collection(PRODUCTS_COLLECTION);

    const updatedProductData = {
      name: req.body.name.trim(),
      price: req.body.price,
      description: req.body.description.trim(),
      updatedAt: new Date(),
    };

    const result = await productsCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updatedProductData },
      { returnDocument: "after" },
    );

    if (!result) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update product",
      error: error.message,
    });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const db = getDatabase();
    const productsCollection = db.collection(PRODUCTS_COLLECTION);

    const result = await productsCollection.deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete product",
      error: error.message,
    });
  }
});

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

async function startServer() {
  try {
    await connectToDatabase();

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();
