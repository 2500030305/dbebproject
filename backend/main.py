from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SPRING_BOOT_URL = "http://localhost:8080/api/products"


class Product(BaseModel):
    name: str
    category: str = ""
    quantity: int = 0
    price: float
    supplier: str = ""
    status: str = ""


@app.get("/")
def home():
    return {"message": "FastAPI Gateway Running"}


@app.get("/products")
def get_products():
    response = requests.get(SPRING_BOOT_URL)
    return response.json()


@app.post("/products")
def add_product(product: Product):
    response = requests.post(
        SPRING_BOOT_URL,
        json=product.dict()
    )
    return response.json()


@app.put("/products/{id}")
def update_product(id: int, product: Product):
    response = requests.put(
        f"{SPRING_BOOT_URL}/{id}",
        json=product.dict()
    )
    return response.json()


@app.delete("/products/{id}")
def delete_product(id: int):
    response = requests.delete(
        f"{SPRING_BOOT_URL}/{id}"
    )
    return {"message": "Deleted Successfully"}