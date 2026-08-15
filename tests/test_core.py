import unittest

from muljeung.core import EvidenceLedger, build_demo_store, mortality_rate, parse_cap, build_demo_cap


class CoreTest(unittest.TestCase):
    def test_mortality_rate_uses_standard_formula(self):
        self.assertAlmostEqual(mortality_rate(120000, 91800), 23.5)

    def test_cap_parser_keeps_incident_and_geocode(self):
        alert = parse_cap(build_demo_cap("2026-08-16T00:30:00+09:00"))
        self.assertEqual(alert.incidents, "INC-20260816-FARM-JW-017-HIGHTEMP")
        self.assertEqual(alert.area_code, "5011025021")
        self.assertEqual(alert.source, "tank-sensor-FARM-JW-017")

    def test_response_records_execution_and_failed_result(self):
        ledger = EvidenceLedger(build_demo_store())
        ledger.replay_alert()
        state = ledger.record_oxygen_response()
        self.assertEqual(len(state["executions"]), 1)
        self.assertEqual(state["results"][0]["result"], "failure")
        self.assertEqual(state["results"][0]["status"], "0x0A")
        self.assertEqual(len(state["timeline"]), 3)
        self.assertEqual(state["timeline"][1]["previous_hash"], state["timeline"][0]["hash"])


if __name__ == "__main__":
    unittest.main()
