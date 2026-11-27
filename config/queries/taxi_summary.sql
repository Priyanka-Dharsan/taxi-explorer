-- @param start_date DATE
-- @param end_date DATE
SELECT
  COUNT(*) AS total_trips,
  ROUND(AVG(fare_amount), 2) AS avg_fare
FROM samples.nyctaxi.trips
WHERE CAST(tpep_pickup_datetime AS DATE) BETWEEN :start_date AND :end_date;