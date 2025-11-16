# Community Platform API

A social media/community platform backend API built with Node.js, Express, TypeScript, and MongoDB.

## Features

- **Account Management** - User authentication, registration, email verification, 2FA
- **Profile Management** - User profiles, settings, password management
- **Media Management** - File uploads, asset management with AWS S3 integration
- **Posts & Comments** - Social media posts with comments and likes
- **GraphQL API** - GraphQL endpoint for flexible data queries
- **Real-time Features** - Chat functionality and real-time updates

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** MongoDB with Mongoose
- **Storage:** AWS S3
- **Authentication:** JWT tokens
- **Validation:** Zod
- **GraphQL:** graphql-http

## Installation

1. Clone the repository:
```bash
git clone https://github.com/amrattia11/socialmedia-app.git
cd socialmedia-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.development` file in the `config` folder with your configuration:
```
PORT=5000
APPLICATION_NAME=Community Platform API
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
S3_BUCKET=your_s3_bucket_name
```

4. Start the development server:
```bash
npm run start:dev
```

## API Documentation

See [POSTMAN_API_DOCUMENTATION.md](./POSTMAN_API_DOCUMENTATION.md) for complete API endpoint documentation.

## Project Structure

```
src/
├── modules/
│   ├── account/      # Authentication & account management
│   ├── profile/      # User profile management
│   ├── media/        # Media & asset management
│   ├── post/         # Posts functionality
│   └── comment/      # Comments functionality
├── middleware/       # Express middleware
├── DB/              # Database models & repositories
├── utils/           # Utility functions
└── graphql/         # GraphQL schema & resolvers
```

## API Routes

- `/account/*` - Account and authentication endpoints
- `/profile/*` - User profile endpoints
- `/media/*` - Media and asset endpoints
- `/post/*` - Post endpoints
- `/comment/*` - Comment endpoints
- `/graphql` - GraphQL endpoint

## License

ISC
