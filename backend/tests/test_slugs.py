import unittest

from app.services.slugs import slugify


class SlugTests(unittest.TestCase):
    def test_slugify_ascii_output(self) -> None:
        self.assertEqual(slugify("Board Risk Review"), "board-risk-review")
        self.assertEqual(slugify("平台责任认定"), "item")


if __name__ == "__main__":
    unittest.main()
