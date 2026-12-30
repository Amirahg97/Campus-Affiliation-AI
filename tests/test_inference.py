import json
import unittest
from pathlib import Path
from campus.inference import predict, load_model

ROOT = Path(__file__).resolve().parents[1]
FIXTURES = json.loads((ROOT / "artifacts/parity_cases.json").read_text())
SAMPLE = FIXTURES[0]["features"]


class InferenceTests(unittest.TestCase):
    def test_export_parity(self):
        for case in FIXTURES:
            with self.subTest(case=case):
                output = predict(case["features"])
                self.assertAlmostEqual(output["model_score"], case["score"], places=5)
                self.assertEqual(output["predicted_class"], case["class"])
                self.assertTrue(0 <= output["model_score"] <= 1)

    def test_reject_invalid_values(self):
        for key, value in [("id_exists", True), ("id_exists", 2), ("id_exists", "1"),
                           ("extra_verification_score", -1), ("extra_verification_score", 101),
                           ("extra_verification_score", float("nan")), ("extra_verification_score", True)]:
            with self.subTest(key=key, value=value), self.assertRaises(ValueError):
                predict(dict(SAMPLE, **{key: value}))

    def test_reject_extra_and_missing_fields(self):
        for features in [dict(SAMPLE, unknown=0), {k:v for k,v in SAMPLE.items() if k != "id_exists"}]:
            with self.assertRaises(ValueError):
                predict(features)

    def test_model_structure_and_report(self):
        model = load_model()
        self.assertEqual([len(x["bias"]) for x in model["layers"]], [16, 8, 1])
        report = json.loads((ROOT / "artifacts/metrics.json").read_text())
        matrix = report["test"]["confusion_matrix"]
        self.assertEqual(sum(map(sum, matrix)), report["splits"]["test"])
        self.assertAlmostEqual((matrix[0][0]+matrix[1][1])/report["splits"]["test"], report["test"]["accuracy"])
        self.assertEqual(report["parameters"], 273)


if __name__ == "__main__":
    unittest.main()
