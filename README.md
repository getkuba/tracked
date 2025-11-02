# OriginTrail DKG Web App

A simple web application to add items to the OriginTrail Decentralized Knowledge Graph (DKG).

## Features

- Simple and intuitive web interface
- Add items to OriginTrail DKG with one click
- Real-time status feedback
- Dockerized for easy deployment
- RESTful API backend

## Prerequisites

- Node.js 18+ (for local development)
- Docker and Docker Compose (for containerized deployment)
- OriginTrail DKG node access
- Valid blockchain wallet credentials (public/private key)

## Quick Start

### Using Docker

1. Clone the repository:
```bash
git clone <repository-url>
cd tracked
```

2. Create a `.env` file from the example:
```bash
cp .env.example .env
```

3. Edit `.env` and add your OriginTrail DKG credentials:
```env
PORT=3000
DKG_ENDPOINT=http://your-dkg-node:8900
DKG_PORT=8900
BLOCKCHAIN_NAME=otp:20430
PUBLIC_KEY=your_public_key_here
PRIVATE_KEY=your_private_key_here
```

4. Build and run with Docker:
```bash
docker build -t origintrail-app .
docker run -p 3000:3000 --env-file .env origintrail-app
```

Or using Docker Compose:
```bash
docker-compose up
```

5. Open your browser and navigate to `http://localhost:3000`

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Create and configure `.env` file as described above

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### POST /api/add-item
Add an item to the OriginTrail DKG

**Request Body:**
```json
{
  "item": "Item name"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Item added to OriginTrail DKG",
  "data": {
    "UAI": "unique-asset-identifier",
    "item": "Item name",
    "timestamp": "2025-11-02T18:00:00.000Z"
  }
}
```

### GET /api/config-status
Check if the DKG client is properly configured

**Response:**
```json
{
  "configured": true,
  "endpoint": "http://localhost:8900",
  "blockchain": "otp:20430"
}
```

### GET /health
Health check endpoint

**Response:**
```json
{
  "status": "ok",
  "message": "Server is running"
}
```

## Configuration

Environment variables:

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| DKG_ENDPOINT | OriginTrail DKG node endpoint | http://localhost:8900 |
| DKG_PORT | DKG node port | 8900 |
| BLOCKCHAIN_NAME | Blockchain network identifier | otp:20430 |
| PUBLIC_KEY | Your wallet public key | - |
| PRIVATE_KEY | Your wallet private key | - |

## Project Structure

```
.
├── server.js           # Express server with DKG integration
├── package.json        # Node.js dependencies
├── Dockerfile          # Docker configuration
├── docker-compose.yml  # Docker Compose configuration
├── .env.example        # Environment variables template
├── .dockerignore       # Docker ignore file
└── public/
    └── index.html      # Frontend web interface
```

## Security Notes

- Never commit your `.env` file with real credentials
- Keep your private key secure
- Use environment variables for sensitive data
- Consider using secrets management in production

## License

MIT
