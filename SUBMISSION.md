# Clear Air Window — Hackathon Submission

## Project Overview

Clear Air Window is an AWS-powered air-quality monitoring and outdoor practice-planning application designed for campus sports teams facing winter air pollution.

It helps cricket teams compare nearby PM2.5 monitoring stations, understand measurement freshness, and make more informed decisions before outdoor practice.

## Problem Statement

During winter pollution episodes, outdoor sports teams need accessible and understandable air-quality information before deciding when and where to practice.

Monitoring readings can be distributed across multiple stations, and users may not know whether a reading is recent or representative of their practice location.

## Our Approach

Clear Air Window combines scheduled cloud-based data ingestion, centralized storage, and a web dashboard.

1. An Amazon EventBridge schedule triggers periodic data collection.
2. AWS Lambda retrieves PM2.5 measurements from the OpenAQ API.
3. The ingestion function stores current station readings and historical records in Amazon DynamoDB.
4. A read function retrieves the latest station data for the frontend.
5. The React application presents station comparisons, freshness indicators, geographic context, and practice-related information.

## AWS Services Used

| AWS Service | Implementation |
|---|---|
| Amazon EventBridge Scheduler | Periodic ingestion trigger |
| AWS Lambda | Data ingestion and station retrieval |
| Amazon DynamoDB | Current and historical monitoring data |
| AWS Systems Manager Parameter Store | OpenAQ API key storage |
| AWS Amplify | Frontend hosting and deployment |

## What Makes the Project Useful

- Brings nearby monitoring information into one interface.
- Makes measurement freshness visible instead of presenting readings without context.
- Provides geographic context for comparing monitoring stations.
- Includes a simplified PM2.5 inhaled-dose estimation tool.
- Uses a serverless AWS architecture for scheduled ingestion and data retrieval.

## Current Scope and Honest Limitations

The deployed version focuses on monitoring, ingestion, storage, and presentation of available station readings.

Hourly forecasting and fully automated future practice-window recommendations are not yet implemented. Some dashboard charts, rankings, and notification examples use demonstration data. The application does not claim that a nearby station represents exact ground-level conditions or that any activity is medically safe.

## Future Scope

- Add validated hourly air-quality forecasting.
- Improve ground-specific monitoring coverage.
- Expand historical trend analysis.
- Introduce evidence-based practice-window recommendations.
- Improve alerting using verified live data.

## Responsible AI and Development Disclosure

Development assistance from AI tools was used during implementation and documentation. The project architecture, integration, testing, and final submission should be described according to the actual work completed by the project team.

## Project Links

- **GitHub Repository:** https://github.com/pratikthokal-dev/clear-air-window
- **Live Application:** https://clear-air-window-8nsjcr.amplify.app/
