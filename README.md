# GrowEasy AI CSV Importer

An AI-powered CSV Importer that intelligently extracts CRM lead information from CSV files with different structures, column names, and formats.

Built as part of the GrowEasy Software Developer Assignment.

## Live Demo

### Frontend

https://grow-easy-ai-csv-frontend.vercel.app/

### Backend

https://groweasy-ai-csv-backend.onrender.com/

## Project Structure

```text
GrowEasy-AI-CSV-Importer
│
├── frontend
│   └── Next.js application
│
└── backend
    └── Express.js API with Gemini AI integration
```

## Individual Repositories

### Frontend Repository

https://github.com/aparna129/GrowEasy-AI-CSV-Frontend

### Backend Repository

https://github.com/aparna129/GrowEasy-AI-CSV-Backend

---

## Problem Statement

CRM lead data often comes from multiple sources such as:

- Facebook Lead Exports
- Google Ads Exports
- Real Estate CRM Exports
- Sales Reports
- Marketing Agency CSVs
- Manually Created Spreadsheets

These CSV files usually have different column names and structures.

The objective of this project is to allow users to upload any valid CSV file and use AI to intelligently identify and map lead information into a standardized GrowEasy CRM format.

---

## Features

### CSV Upload

- Upload CSV files using file picker
- CSV validation
- Error handling for invalid uploads

### CSV Preview

- Preview uploaded records before processing
- Responsive table layout
- Horizontal scrolling support
- Vertical scrolling support
- Clean and user-friendly interface

### AI-Powered CRM Extraction

- Intelligent field mapping using Gemini AI
- Supports varying CSV structures
- Batch processing for improved performance
- Handles ambiguous column names

### CRM Data Normalization

Supported CRM fields:

- created_at
- name
- email
- country_code
- mobile_without_country_code
- company
- city
- state
- country
- lead_owner
- crm_status
- crm_note
- data_source
- possession_time
- description

### Record Validation

- Skips records without email and mobile number
- Validates CRM status values
- Validates data source values
- Filters invalid AI responses

### Results Dashboard

Displays:

- Successfully imported records
- Skipped records
- Total imported records
- Total skipped records

### Production Features

- Dockerized frontend
- Dockerized backend
- Environment-based configuration
- Centralized validation
- Error handling middleware

---

## Tech Stack

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4

### Backend

- Node.js
- Express.js
- TypeScript
- Gemini AI API
- Multer
- CSV Parser
- Zod Validation

---

## Local Setup

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run dev
```

---

## Application Flow

1. User uploads a CSV file.
2. Frontend validates the file.
3. Frontend sends the CSV file to the backend.
4. Backend parses the CSV and generates preview data.
5. Frontend displays the preview records.
6. User confirms import.
7. Backend processes records in batches.
8. Gemini AI extracts and maps CRM fields.
9. Backend validates and normalizes AI responses.
10. Invalid records are filtered.
11. Structured CRM records are returned.
12. Frontend displays the final import results.

---

## Testing

Unit tests implemented using Jest.

Coverage includes:

- Record batching
- AI response validation
- Invalid record filtering
- CRM status validation
- Data source validation

Run tests:

```bash
npm test
```

---

## Docker Support

Both frontend and backend are fully dockerized.

### Frontend

```bash
cd frontend
docker build -t groweasy-frontend .
docker run -p 3000:3000 groweasy-frontend
```

### Backend

```bash
cd backend
docker build -t groweasy-backend .
docker run -p 5000:5000 groweasy-backend
```

---

## Assignment Requirements Covered

### Core Requirements

- CSV Upload
- CSV Preview
- Confirm Import Flow
- AI-Powered CRM Extraction
- Flexible CSV Structure Handling
- Structured CRM JSON Output
- Responsive User Interface
- Batch Processing
- Error Handling

### Bonus Features

- Docker Setup
- Unit Testing
- Production Deployment
- Comprehensive Documentation

---

## Author

Aparna Peravali
Submitted for the GrowEasy Software Developer (Full-Time) Assignment
