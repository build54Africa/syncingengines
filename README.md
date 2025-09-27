# GigMate - Gig Worker Platform

A production-ready full-stack web application that helps informal/gig workers (boda riders, plumbers, salonists, cleaners) log jobs, build trust scores, track income, and access legal help.

## Features

- **No Authentication Required** - Demo mode with localStorage-based user switchin.
- **Job Management** - Log jobs, track income, import from messages.
- **Trust Score System** - Explainable reputation scoring for lenders.
- **Statement Generation** - PDF statements for loan applications.
- **Legal Help Centre** - Self-help docs and lawyer referrals.
- **AI Integration** - Job parsing, anomaly detection, forecasting.
- **Multi-language Support** - English and Swahili

## Quick Start

1. **Clone and Install**
   \`\`\`bash
   git clone <repository-url>
   cd gigmate-platform
   npm install
   \`\`\`

2. **Database Setup**
   \`\`\`bash
   # Set up PostgreSQL database
   createdb gigmate
   
   # Run migrations
   psql -d gigmate -f scripts/001_initial_schema.sql
   psql -d gigmate -f scripts/002_seed_demo_data.sql
   \`\`\`

3. **Environment Variables**
   \`\`\`bash
   cp .env.example .env.local
   # Edit .env.local with your database URL and other settings
   \`\`\`

4. **Run Development Server**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Demo the App**
   - Visit http://localhost:3000
   - App auto-selects a demo worker and redirects to dashboard
   - Use "Switch Demo User" to try different personas
   - Import sample messages, generate statements, create legal cases

## Demo Flow (≤3 minutes)

1. **Auto-login** - Visit / → auto-enter as random demo worker
2. **Import Messages** - Upload CSV → map fields → AI preview → commit
3. **Dashboard Update** - View updated Trust Score and metrics
4. **Generate Statement** - Create PDF → share link for lenders
5. **Legal Help** - Create case → AI triage → get referrals
6. **Admin Panel** - Visit /admin → approve badges → see score change
7. **Switch Users** - Try different worker profiles

## Architecture

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **UI Components**: shadcn/ui
- **Database**: PostgreSQL with direct SQL queries
- **File Storage**: S3-compatible (MinIO/AWS S3)
- **AI**: Pluggable endpoints (regex/keyword → LLM adapter)
- **Session**: localStorage-based demo mode (no cookies)

## API Endpoints

### Demo Users
- `GET /api/demo/users` - List available demo users
- `GET /api/me` - Get current demo user info

### Jobs
- `POST /api/jobs` - Create new job
- `GET /api/jobs` - List jobs with filters
- `GET /api/jobs/:id` - Get job details
- `POST /api/jobs/:id/complete` - Mark job complete
- `POST /api/jobs/:id/rating-link` - Generate rating link

### Import & AI
- `POST /api/imports/upload` - Upload message file
- `POST /api/imports/preview` - Preview parsed jobs
- `POST /api/imports/commit` - Commit parsed jobs
- `POST /api/ai/parse-job-text` - Parse job from text
- `POST /api/ai/analyse-user-metrics` - Detect anomalies
- `GET /api/ai/income-forecast` - Income predictions

### Trust & Statements
- `GET /api/trust-score` - Get current trust score
- `POST /api/statements` - Generate PDF statement
- `GET /api/lender/:token` - Public lender view

### Legal
- `GET /api/legal/directory` - Find lawyers
- `POST /api/legal/cases` - Create legal case
- `POST /api/ai/triage-legal` - AI case analysis

## Security & Privacy

- **Demo Banners** - Clear "Demo Mode" indicators everywhere
- **Rate Limiting** - Public endpoints protected
- **Token-based Sharing** - Statements use random tokens
- **Data Privacy** - Hash client contact details
- **Reset Capability** - "Reset Demo Data" reseeds user

## Deployment

1. **Database** - Set up PostgreSQL and run migrations
2. **Environment** - Configure production environment variables
3. **File Storage** - Set up S3 bucket for PDFs
4. **Deploy** - Deploy to Vercel/similar platform

## Contributing

1. Fork the repository
2. Create feature branch
3. Make changes with tests
4. Submit pull request

## License

MIT License - see LICENSE file for details
