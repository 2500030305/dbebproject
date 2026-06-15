from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel
from jose import jwt, JWTError
from datetime import datetime, timedelta
import requests


app = FastAPI()

# ---------------- CORS ----------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- SPRING BOOT BACKEND ----------------
SPRING_BOOT_URL = "http://localhost:8080/api/products"

# ---------------- JWT CONFIG ----------------
SECRET_KEY = "mysecretkey"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

# ---------------- FAKE USERS (for demo) ----------------
users = {
    "admin": "1234"
}

# ---------------- PRODUCT MODEL ----------------
class Product(BaseModel):
    name: str
    category: str = ""
    quantity: int = 0
    price: float
    supplier: str = ""
    status: str = ""

# ---------------- ROOT ----------------
@app.get("/")
def home():
    return {"message": "FastAPI Gateway Running with JWT"}

# ---------------- JWT TOKEN CREATE ----------------
def create_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})

    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

# ---------------- LOGIN API ----------------
@app.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    username = form_data.username
    password = form_data.password

    if username not in users or users[username] != password:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_token({"sub": username})
    
    log_action(f"User {username} logged in")

    return {
        "access_token": token,
        "token_type": "bearer"
    }
    username = form_data.username
    password = form_data.password

    if username not in users or users[username] != password:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_token({"sub": username})

    return {
        "access_token": token,
        "token_type": "bearer"
    }

# ---------------- VERIFY TOKEN ----------------
def verify_token(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

# ---------------- GET PRODUCTS (PROTECTED) ----------------
@app.get("/products")
def get_products(user=Depends(verify_token)):
    response = requests.get(SPRING_BOOT_URL)
    return response.json()

# ---------------- ADD PRODUCT (PROTECTED) ----------------
@app.post("/products")
def add_product(product: Product, user=Depends(verify_token)):
    response = requests.post(
        SPRING_BOOT_URL,
        json=product.dict()
    )
    return response.json()

# ---------------- UPDATE PRODUCT (PROTECTED) ----------------
@app.put("/products/{id}")
def update_product(id: int, product: Product, user=Depends(verify_token)):
    response = requests.put(
        f"{SPRING_BOOT_URL}/{id}",
        json=product.dict()
    )
    return response.json()

# ---------------- DELETE PRODUCT (PROTECTED) ----------------
@app.delete("/products/{id}")
def delete_product(id: int, user=Depends(verify_token)):
    response = requests.delete(
        f"{SPRING_BOOT_URL}/{id}"
    )
    return {"message": "Deleted Successfully"}
def log_action(message: str):
    try:
        requests.post(
            "http://localhost:5001/log",
            json={"action": message}
        )
    except Exception as e:
        print("Log failed:", e)