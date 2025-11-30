
from pydantic import BaseModel, EmailStr
from typing import Optional, Union

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None
    rol: Optional[str] = None
    user_id: Optional[int] = None

class Login(BaseModel):
    username: str
    password: str

class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr
    rol: str
    nombre: str
    apellido: str
    
    class Config:
        orm_mode = True
        from_attributes = True
