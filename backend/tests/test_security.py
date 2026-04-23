import unittest

from app.core.security import create_access_token, decode_access_token, hash_password, verify_password


class SecurityTests(unittest.TestCase):
    def test_password_hash_roundtrip(self) -> None:
        password = "ChangeMe123!"
        hashed = hash_password(password)
        self.assertTrue(verify_password(password, hashed))
        self.assertFalse(verify_password("wrong", hashed))

    def test_token_roundtrip(self) -> None:
        token, _ = create_access_token("admin@kanggao.local")
        payload = decode_access_token(token)
        self.assertEqual(payload["sub"], "admin@kanggao.local")


if __name__ == "__main__":
    unittest.main()
