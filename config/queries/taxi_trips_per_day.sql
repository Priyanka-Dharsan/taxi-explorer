-- @param start_date DATE
-- @param end_date DATE
SELECT
  CAST(tpep_pickup_datetime AS DATE) AS trip_date,
  COUNT(*) AS trips
FROM samples.nyctaxi.trips
WHERE CAST(tpep_pickup_datetime AS DATE) BETWEEN :start_date AND :end_date
GROUP BY 1
ORDER BY 1;