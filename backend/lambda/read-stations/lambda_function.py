
import os
import json
import logging
from decimal import Decimal

import boto3
from boto3.dynamodb.conditions import Key

logger = logging.getLogger()
logger.setLevel(logging.INFO)

REGION = os.environ.get("AWS_REGION", "ap-south-1")
TABLE_NAME = os.environ.get("DYNAMODB_TABLE", "ClearAirWindow")

dynamodb = boto3.resource("dynamodb", region_name=REGION)
table = dynamodb.Table(TABLE_NAME)


def decimal_converter(value):
    if isinstance(value, Decimal):
        return int(value) if value % 1 == 0 else float(value)

    raise TypeError(f"Unsupported type: {type(value)}")


def lambda_handler(event, context):
    try:
        response = table.query(
            KeyConditionExpression=(
                Key("PK").eq("CITY#PUNE") &
                Key("SK").begins_with("STATION#")
            )
        )

        items = response.get("Items", [])

        while "LastEvaluatedKey" in response:
            response = table.query(
                KeyConditionExpression=(
                    Key("PK").eq("CITY#PUNE") &
                    Key("SK").begins_with("STATION#")
                ),
                ExclusiveStartKey=response["LastEvaluatedKey"]
            )

            items.extend(response.get("Items", []))

        items.sort(
            key=lambda item: item.get("station_name", "")
        )

        body = {
            "city": "Pune",
            "total_stations": len(items),
            "stations": items
        }

        return {
            "statusCode": 200,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Methods": "GET,OPTIONS"
            },
            "body": json.dumps(
                body,
                default=decimal_converter
            )
        }

    except Exception:
        logger.exception("Failed to retrieve station readings")

        return {
            "statusCode": 500,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*"
            },
            "body": json.dumps({
                "message": "Unable to retrieve station readings"
            })
        }
