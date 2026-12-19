
import os
import json
import logging
from datetime import datetime, timezone
from decimal import Decimal

import boto3
import requests
from botocore.exceptions import ClientError

logger = logging.getLogger()
logger.setLevel(logging.INFO)

REGION = os.environ.get("AWS_REGION_NAME", "ap-south-1")
TABLE_NAME = os.environ.get("DYNAMODB_TABLE", "ClearAirWindow")

PARAMETER_NAME = os.environ.get(
    "OPENAQ_PARAMETER_NAME",
    "/clear-air-window/openaq-api-key"
)

ssm = boto3.client("ssm", region_name=REGION)
dynamodb = boto3.resource("dynamodb", region_name=REGION)
table = dynamodb.Table(TABLE_NAME)

STATIONS = [
    {"id": 2585, "sensor_id": 5354, "name": "AAQMS Karve Road"},
    {"id": 5661, "sensor_id": 12235540, "name": "Karve Road MPCB"},
    {"id": 11609, "sensor_id": 12236443, "name": "Mhada Colony"},
    {"id": 11613, "sensor_id": 12236463, "name": "Revenue Colony Shivajinagar"},
    {"id": 60658, "sensor_id": 12236449, "name": "Hadapsar"},
    {"id": 60660, "sensor_id": 389757, "name": "MIT Kothrud"},
    {"id": 3409438, "sensor_id": 12248370, "name": "Katraj Dairy"},
    {"id": 3409439, "sensor_id": 12238005, "name": "SPPU"},
    {"id": 3409526, "sensor_id": 12238693, "name": "Panchawati Pashan"},
    {"id": 3410005, "sensor_id": 12238734, "name": "Dhankawadi"},
]


def get_api_key():
    response = ssm.get_parameter(
        Name=PARAMETER_NAME,
        WithDecryption=True
    )
    return response["Parameter"]["Value"]


def get_freshness(timestamp):
    now = datetime.now(timezone.utc)

    reading_time = datetime.fromisoformat(
        timestamp.replace("Z", "+00:00")
    )

    age_minutes = round(
        (now - reading_time).total_seconds() / 60
    )

    if age_minutes < 0:
        status = "invalid"
    elif age_minutes <= 60:
        status = "fresh"
    elif age_minutes <= 180:
        status = "aging"
    else:
        status = "stale"

    return age_minutes, status


def fetch_station_reading(station, headers):
    url = (
        f"https://api.openaq.org/v3/locations/"
        f"{station['id']}/latest?limit=100"
    )

    response = requests.get(
        url,
        headers=headers,
        timeout=10
    )

    response.raise_for_status()

    results = response.json().get("results", [])

    matching = [
        item for item in results
        if item.get("sensorsId") == station["sensor_id"]
    ]

    if not matching:
        return None

    return max(
        matching,
        key=lambda item: item["datetime"]["utc"]
    )


def save_station_reading(station, reading):
    timestamp = reading["datetime"]["utc"]

    age_minutes, freshness = get_freshness(timestamp)

    now = datetime.now(timezone.utc).isoformat()

    measurement_datetime = datetime.fromisoformat(
        timestamp.replace("Z", "+00:00")
    ).astimezone(timezone.utc)

    history_timestamp = measurement_datetime.strftime(
        "%Y%m%dT%H%M%S.%fZ"
    )

    value = Decimal(str(reading["value"]))

    latitude = Decimal(
        str(reading["coordinates"]["latitude"])
    )

    longitude = Decimal(
        str(reading["coordinates"]["longitude"])
    )

    # 1. Latest reading record.
    # This preserves compatibility with the existing dashboard.

    latest_item = {
        "PK": "CITY#PUNE",
        "SK": f"STATION#{station['id']}",
        "station_id": station["id"],
        "station_name": station["name"],
        "sensor_id": station["sensor_id"],
        "parameter": "pm25",
        "value": value,
        "unit": "ug/m3",
        "latitude": latitude,
        "longitude": longitude,
        "measurement_time_utc": timestamp,
        "age_minutes": age_minutes,
        "freshness": freshness,
        "last_checked_utc": now
    }

    table.put_item(Item=latest_item)

    # 2. Historical reading record.
    # Each distinct measurement timestamp gets its own record.

    history_item = {
        "PK": "CITY#PUNE",
        "SK": (
            f"HISTORY#{station['id']}#"
            f"{history_timestamp}"
        ),
        "record_type": "HISTORY",
        "station_id": station["id"],
        "station_name": station["name"],
        "sensor_id": station["sensor_id"],
        "parameter": "pm25",
        "value": value,
        "unit": "ug/m3",
        "latitude": latitude,
        "longitude": longitude,
        "measurement_time_utc": timestamp,
        "age_minutes_at_ingestion": age_minutes,
        "freshness_at_ingestion": freshness,
        "recorded_at_utc": now
    }

    table.put_item(Item=history_item)

    return {
        "latest_saved": True,
        "history_saved": True,
        "freshness": freshness
    }


def lambda_handler(event, context):
    api_key = get_api_key()

    headers = {
        "X-API-Key": api_key
    }

    summary = {
        "stations_checked": len(STATIONS),
        "readings_saved": 0,
        "history_records_upserted": 0,
        "stations_without_readings": 0,
        "errors": []
    }

    for station in STATIONS:
        try:
            reading = fetch_station_reading(
                station,
                headers
            )

            if not reading:
                summary["stations_without_readings"] += 1
                continue

            result = save_station_reading(
                station,
                reading
            )

            if result["latest_saved"]:
                summary["readings_saved"] += 1

            if result["history_saved"]:
                summary["history_records_upserted"] += 1

        except (
            requests.RequestException,
            KeyError,
            ValueError,
            ClientError
        ) as error:

            logger.exception(
                "Failed to process station %s",
                station["name"]
            )

            summary["errors"].append({
                "station": station["name"],
                "error": str(error)
            })

    logger.info(json.dumps(summary))

    return {
        "statusCode": 200,
        "body": json.dumps(summary)
    }
