from app.utils.security import hash_password, verify_password

password = "12345678"

hashed = hash_password(password)

print(hashed)

print(verify_password("12345678", hashed))
print(verify_password("wrongpassword", hashed))