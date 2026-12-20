# Clear Air Window - Air Quality and Practice Planner

### Smarter Outdoor Practice Planning During Winter Air Pollution

Clear Air Window is a campus-focused air-quality monitoring and practice-planning application designed to help cricket teams make more informed outdoor practice decisions during periods of winter air pollution.

The application compares nearby PM2.5 monitoring stations, displays measurement freshness, and provides contextual information to help users understand local air-quality conditions before planning outdoor activities.

## Problem

During winter, air pollution can make outdoor sports practice difficult to plan. Campus teams may not have an easy way to compare nearby monitoring stations, understand how recent the readings are, or assess the limitations of available air-quality information.

## Solution

Clear Air Window brings nearby air-quality readings and practice-related information into one interface.

The system:
- Collects PM2.5 measurements from configured monitoring stations in Pune.
- Periodically retrieves readings using a scheduled AWS Lambda function.
- Stores current station readings and historical records in Amazon DynamoDB.
- Displays monitoring stations and their data freshness.
- Provides nearby-station comparison and practice-context alerts.
- Includes a simplified PM2.5 inhaled-dose estimator.
- Separates implemented live-data features from demonstration-only modules.

## Architecture

```mermaid
flowchart TD
    A[EventBridge Scheduler<br/>Every 15 minutes]
    B[Ingestion AWS Lambda]
    C[OpenAQ API]
    D[Systems Manager<br/>Parameter Store]
    E[Amazon DynamoDB]
    F[Read Stations AWS Lambda]
    G[Frontend API]
    H[AWS Amplify<br/>React + TypeScript]
    I[User Dashboard]

    A --> B
    D --> B
    B --> C
    B --> E
    E --> F
    F --> G
    G --> H
    H --> I
```

## AWS Services

| Service | Purpose |
|---|---|
| Amazon EventBridge Scheduler | Runs periodic ingestion |
| AWS Lambda | Retrieves and serves monitoring data |
| Amazon DynamoDB | Stores current and historical station records |
| AWS Systems Manager Parameter Store | Securely stores the OpenAQ API key |
| AWS Amplify | Hosts the frontend application |

**External data source:** OpenAQ API v3.

## Key Features

### 1. Monitoring Station Comparison
- Displays configured Pune monitoring stations.
- Shows PM2.5 readings, measurement timestamps, and data freshness.
- Provides geographic station visualization.

### 2. Automated Data Ingestion
- EventBridge Scheduler invokes the ingestion Lambda every 15 minutes.
- Lambda retrieves station measurements from OpenAQ.
- Current readings and historical records are stored in DynamoDB.
- Ingestion execution tracks successful readings and errors.

### 3. Data Freshness Monitoring
Station readings are categorized using their age:

| Reading age | Status |
|---|---|
| 0-60 minutes | Fresh |
| 61-180 minutes | Aging |
| More than 180 minutes | Stale |

### 4. Practice Context and Alerts
The application uses nearby station readings and their freshness to provide contextual information. Nearby monitoring measurements are not direct measurements of the actual practice ground.

### 5. PM2.5 Inhaled-Dose Estimator
The estimator uses:

**Inhaled PM2.5 mass = PM2.5 concentration × breathing rate × exposure duration**

The result is an estimated inhaled mass, not deposited lung dose or a measurement of health damage.

### 6. Historical Monitoring
The frontend includes a historical readings dashboard designed to display previously collected station measurements. Availability depends on the configured history API endpoint.

## Technology Stack

**Frontend**
- React
- TypeScript
- Vite
- React Router
- Leaflet / React Leaflet
- Recharts
- Lucide React

**Backend and Cloud**
- Python
- AWS Lambda
- Amazon DynamoDB
- Amazon EventBridge Scheduler
- AWS Systems Manager Parameter Store
- AWS Amplify

**External API**
- OpenAQ API v3

## Project Structure

```text
clear-air-window/
â”œâ”€â”€ backend/
â”‚   â””â”€â”€ lambda/
â”‚       â”œâ”€â”€ ingestion/
â”‚       â”‚   â”œâ”€â”€ lambda_function.py
â”‚       â”‚   â””â”€â”€ requirements.txt
â”‚       â””â”€â”€ read-stations/
â”‚           â””â”€â”€ lambda_function.py
â”œâ”€â”€ frontend/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ components/
â”‚   â”‚   â”œâ”€â”€ features/
â”‚   â”‚   â”œâ”€â”€ pages/
â”‚   â”‚   â””â”€â”€ services/
â”‚   â””â”€â”€ package.json
â””â”€â”€ README.md
```

## Local Development

### Prerequisites
- Node.js and npm
- Python 3
- AWS account for backend integration
- Configured OpenAQ API key for ingestion

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

### Production Build

```powershell
npm run build
```

Configure the frontend API base URL using the `VITE_API_BASE_URL` environment variable. Do not commit API keys or other credentials.

## Current Implementation and Limitations

- Live ingestion and current station data retrieval are implemented using AWS services.
- The application includes demonstration-only AQI overview and trend-chart values.
- City, state, and country rankings use illustrative data.
- Some application modules are placeholders for future development.
- Hourly air-quality forecasting is not currently implemented.
- A nearby station's measurement does not guarantee the air quality at a specific ground.
- Data collection frequency does not guarantee that OpenAQ provides a new measurement during every collection cycle.
- The historical dashboard requires a functioning `/history` API endpoint.

This application is an informational planning aid, not a medical device or a health-safety certification system.

## Future Improvements

- Implement reliable hourly air-quality forecasting.
- Expand historical analytics and trend visualizations.
- Improve ground-specific monitoring coverage.
- Add more robust practice-window recommendations.
- Expand notifications using verified monitoring data.

## Responsible Use

Air-quality readings can vary by location and time. Users should consider measurement freshness, station distance, and local conditions when interpreting results. The application does not make medical decisions or guarantee that outdoor activity is safe.

## Acknowledgements

- OpenAQ for providing access to air-quality monitoring data.
- Amazon Web Services for cloud infrastructure and application hosting.

---

**Project:** Clear Air Window  
**Focus:** Air-quality monitoring and outdoor practice planning  
**Region:** Pune, Maharashtra, India

