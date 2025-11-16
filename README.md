# DSA Tracker - Track Your Problem Solving Journey

A full-fledged DSA (Data Structures & Algorithms) tracking application built with Next.js 14, MongoDB, and TypeScript.

## Features

✨ **User Authentication**
- JWT-based authentication
- Secure login/register system
- Multi-user support with isolated data

📊 **Problem Tracking**
- Track solve count for each problem
- Mark problems as done/undone
- View your progress statistics

📝 **Notes System**
- Add personal notes (up to 2000 characters) for each problem
- Edit and manage notes easily

🎯 **Comprehensive Problem Set**
- 2000+ curated DSA problems
- Problems from LeetCode, GeeksforGeeks, Codeforces, and more
- Organized into categories and subcategories

🔍 **Advanced Filtering**
- Search problems by title or category
- Filter by main category and subcategory
- Responsive and fast search

📈 **Progress Dashboard**
- View total problems, solved count, and solve statistics
- Category-wise progress tracking
- Beautiful and intuitive UI

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Icons**: Heroicons

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB installed and running locally, or a MongoDB Atlas connection string

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dsa-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/dsa-tracker
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NEXTAUTH_SECRET=your-nextauth-secret-change-this
NEXTAUTH_URL=http://localhost:3000
```

4. Seed the database with problems:
```bash
npm run seed
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Problems**: View all problems on the dashboard
3. **Filter & Search**: Use filters to find specific problems
4. **Track Progress**: 
   - Click the "+" button to increment solve count
   - Click the checkmark to mark as done
   - Click the pencil icon to add/edit notes
5. **View Stats**: See your progress statistics at the top of the dashboard

## Project Structure

```
dsa-tracker/
├── app/
│   ├── api/            # API routes
│   │   ├── auth/       # Authentication endpoints
│   │   ├── problems/   # Problem endpoints
│   │   ├── progress/   # Progress tracking endpoints
│   │   └── stats/      # Statistics endpoints
│   ├── dashboard/      # Dashboard page
│   ├── login/          # Login page
│   ├── register/       # Register page
│   └── layout.tsx      # Root layout
├── components/         # React components
│   ├── Navbar.tsx
│   ├── ProblemCard.tsx
│   └── StatsCard.tsx
├── contexts/           # React contexts
│   └── AuthContext.tsx
├── lib/               # Utility functions
│   ├── mongodb.ts     # MongoDB connection
│   └── auth.ts        # Authentication utilities
├── models/            # Mongoose models
│   ├── User.ts
│   ├── Problem.ts
│   └── UserProgress.ts
├── scripts/           # Utility scripts
│   └── seedProblems.ts
└── middleware/        # Middleware functions
    └── auth.ts
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Problems
- `GET /api/problems` - Get problems (with filters)
- `GET /api/problems/categories` - Get all categories

### Progress
- `GET /api/progress/[problemId]` - Get progress for a problem
- `PUT /api/progress/[problemId]` - Update progress
- `POST /api/progress/increment` - Increment solve count

### Statistics
- `GET /api/stats` - Get user statistics

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | Yes |
| `JWT_SECRET` | Secret key for JWT tokens | Yes |
| `NEXTAUTH_SECRET` | Secret for NextAuth | Yes |
| `NEXTAUTH_URL` | Application URL | Yes |

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run seed` - Seed database with problems
- `npm run lint` - Run ESLint

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For support, please open an issue in the repository.
