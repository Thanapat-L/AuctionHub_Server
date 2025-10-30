### Controller/CreateAccount/CreateAccountController.py

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from Model.CreateAccount.CreateAccountModel import create_new_user

# Define the data structure for the incoming request body
class SignUpRequest(BaseModel):
    username: str
    email: EmailStr  # Use EmailStr for basic email validation
    password: str

# Create an APIRouter instance
# The prefix is set to match the frontend call: "http://localhost:8080/api/users/register"
router = APIRouter(
    prefix="/api/users",
    tags=["users"] # Optional: for OpenAPI documentation
)

@router.post("/register")
async def register_user(request_body: SignUpRequest):
    """
    Handles the POST request to register a new user account.
    """
    try:
        # 1. Basic validation (Pydantic handles most)
        if len(request_body.password) < 6:
            raise HTTPException(status_code=400, detail="Password must be at least 6 characters.")
            
        # 2. Call the Model to handle the database logic
        result = create_new_user(
            username=request_body.username,
            email=request_body.email,
            password=request_body.password
        )

        # 3. Process the result from the Model
        if result["status"] == "success":
            # Return a 200 OK response on success
            return {"message": "Account created successfully", "user_id": result.get("user_id")}
        
        elif result["status"] == "error" and "already exists" in result["message"]:
            # Specific error for existing user
            raise HTTPException(status_code=409, detail=result["message"])
            
        else:
            # Catch other potential errors from the model
            raise HTTPException(status_code=500, detail=result["message"])
            
    except HTTPException as http_exc:
        # Re-raise explicit HTTP exceptions
        raise http_exc
    except Exception as e:
        # Catch any unexpected errors
        print(f"Controller Error during registration: {e}")
        raise HTTPException(status_code=500, detail="Internal server error during account creation.")
