from fastapi import FastAPI

# Initialize the FastAPI app
app = FastAPI(title="Monorepo FastAPI Backend")

# Basic health check route
@app.get("/")
async def read_root():
    return {"message": "Server is running! Check /docs for API schema."}

# Example API route
@app.get("/api/status")
async def get_status():
    return {"status": "ok", "service": "backend", "environment": "development"}