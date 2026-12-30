import unittest
import numpy as np
import pandas as pd
from campus.dataset import FEATURES, TARGET, generate_dataset
from campus.train import split_data, preprocess


class DatasetTests(unittest.TestCase):
    def test_reproducible_and_nonidentifying(self):
        first = generate_dataset()
        pd.testing.assert_frame_equal(first, generate_dataset())
        self.assertEqual(list(first), list(FEATURES) + [TARGET])
        self.assertEqual(len(first), 3212)
        self.assertGreater(first.duplicated().sum(), 0)
        self.assertGreater(first.isna().sum().sum(), 0)

    def test_no_group_overlap(self):
        frame, train, val, test = split_data(generate_dataset())
        self.assertFalse(frame.duplicated().any())
        self.assertEqual(len(set(train) | set(val) | set(test)), len(frame))
        groups = pd.util.hash_pandas_object(frame[list(FEATURES)], index=False)
        sets = [set(groups.iloc[idx]) for idx in (train, val, test)]
        for a, b in [(0, 1), (0, 2), (1, 2)]:
            self.assertFalse(sets[a] & sets[b])
        for idx in (train, val, test):
            self.assertEqual(set(frame.iloc[idx][TARGET]), {0, 1})

    def test_preprocessing_fit_only_on_train(self):
        frame, train, val, test = split_data(generate_dataset())
        parts, originals, imputer, scaler = preprocess(frame, train, val, test)
        np.testing.assert_allclose(scaler.mean_, originals[0].mean(axis=0))
        np.testing.assert_allclose(parts[0].mean(axis=0), np.zeros(7), atol=1e-5)
        altered = frame.copy()
        altered.loc[test, FEATURES[-1]] = 100
        _, _, changed_imputer, changed_scaler = preprocess(altered, train, val, test)
        np.testing.assert_array_equal(imputer.statistics_, changed_imputer.statistics_)
        np.testing.assert_array_equal(scaler.mean_, changed_scaler.mean_)


if __name__ == "__main__":
    unittest.main()
