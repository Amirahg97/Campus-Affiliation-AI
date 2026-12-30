import unittest
from fastapi.testclient import TestClient
from campus.api import app
from campus.inference import predict

SAMPLE = dict(id_exists=1, enrollment_status=1, card_status=1, record_match=1,
              access_valid=1, account_status=1, extra_verification_score=75)


class ApiTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)

    def test_health(self):
        response = self.client.get("/health")
        self.assertEqual(response.json(), {"status": "ok", "mode": "synthetic-demo"})

    def test_prediction_equal_to_inference(self):
        response = self.client.post("/predict", json=SAMPLE)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), predict(SAMPLE))

    def test_invalid_requests(self):
        for payload in [dict(SAMPLE, id_exists=2), dict(SAMPLE, id_exists=True),
                        dict(SAMPLE, id_exists="1"), dict(SAMPLE, extra_verification_score=101),
                        dict(SAMPLE, extra_verification_score=True),
                        dict(SAMPLE, unknown=0), {}]:
            with self.subTest(payload=payload):
                self.assertEqual(self.client.post("/predict", json=payload).status_code, 422)
