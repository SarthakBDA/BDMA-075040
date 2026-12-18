# Results

- [Expected query results](EXPECTED_RESULTS.md): five reference query outputs and interpretations.
- [Source-check output](source_check_output.txt): actual output from executing the independent Python verification script.
- [Data-quality report](../docs/DATA_QUALITY.md): raw-to-clean reconciliation and rejection reasons.

MongoDB is not installed in the development environment, so there is no live MongoDB console log. To produce one, execute both mongosh scripts against a MongoDB instance and retain their output. The included independently checked values provide a comparison baseline.
