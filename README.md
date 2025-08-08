# ImmigrantJobHelp - One-Stop Immigration Support Platform

A comprehensive Next.js application providing resources, tools, and community support for immigrants in North America.

## 🌟 Features

### Core Platform Features
- **Comprehensive Guides**: Step-by-step immigration guides covering visas, employment, housing, healthcare, and more
- **Interactive Tools**: Cost calculators, visa checkers, resume builders, and personalized checklists
- **Community Forum**: Support network where immigrants can ask questions and share experiences
- **Professional Services**: Bookable consultations for resume reviews, mock interviews, and legal advice
- **Multi-language Support**: Content available in multiple languages to break down barriers

### Technical Features
- **Next.js 15 App Router**: Modern React framework with server-side rendering
- **MongoDB Integration**: Flexible document database for content and user management
- **NextAuth.js**: Secure authentication with Google and LinkedIn providers
- **Stripe Integration**: Payment processing for premium services
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **SEO Optimized**: Dynamic metadata, sitemaps, and structured data

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB (local or Atlas)
- Google OAuth credentials
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/immigrant-job-help.git
   cd immigrant-job-help
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/immigrant-job-help
   
   # NextAuth
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-nextauth-secret
   
   # Google OAuth
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   
   # Stripe
   STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
   STRIPE_SECRET_KEY=your-stripe-secret-key
   ```

4. **Seed the database** (optional)
   ```bash
   npm run seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
immigrant-job-help/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── api/            # API routes
│   │   ├── guides/         # Guide pages
│   │   ├── tools/          # Interactive tools
│   │   ├── community/      # Forum and community
│   │   ├── services/       # Bookable services
│   │   └── dashboard/      # User dashboard
│   ├── components/         # Reusable UI components
│   │   ├── ui/            # Base UI components
│   │   ├── layout/        # Layout components
│   │   ├── tools/         # Tool-specific components
│   │   └── community/     # Community components
│   ├── lib/               # Utility functions and configs
│   ├── models/            # MongoDB models
│   ├── types/             # TypeScript type definitions
│   └── styles/            # Global styles
├── public/                # Static assets
└── scripts/               # Utility scripts
```

## 🛠 Technology Stack

- **Framework**: Next.js 15 with App Router
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Radix UI primitives
- **Payments**: Stripe
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## 📚 Key Components

### Guides System
- Dynamic content management with MongoDB
- SEO-optimized pages with metadata
- Categorized and searchable content
- View tracking and analytics

### Interactive Tools
- **Cost Calculator**: Compare living costs between cities
- **Visa Checker**: Determine visa eligibility
- **Resume Builder**: Create ATS-optimized resumes
- **Checklist Generator**: Personalized task lists

### Community Features
- Forum system with categories and moderation
- User profiles and reputation system
- Anonymous posting support
- Real-time discussions

### Services Marketplace
- Bookable professional services
- Stripe payment integration
- Appointment scheduling
- Service provider management

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
npm run seed         # Seed database with sample data
```

### Database Models

- **User**: User profiles and authentication
- **Guide**: Immigration guides and articles
- **Post**: Community forum posts and replies
- **Booking**: Service bookings and payments
- **ChecklistItem**: Personalized task items

### API Routes

- `/api/guides` - Guide management
- `/api/posts` - Forum posts and replies
- `/api/bookings` - Service bookings
- `/api/auth` - Authentication endpoints
- `/api/tools` - Interactive tool endpoints

## 🌍 Internationalization

The platform supports multiple languages:
- English (primary)
- Spanish
- French
- Mandarin Chinese
- Arabic (planned)

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment

1. Build the application
   ```bash
   npm run build
   ```

2. Set up MongoDB and environment variables on your server

3. Start the production server
   ```bash
   npm start
   ```

## 📊 Monitoring and Analytics

- Google Analytics integration
- User behavior tracking
- Performance monitoring
- Error tracking with Sentry (optional)

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.immigrantjobhelp.com](https://docs.immigrantjobhelp.com)
- **Community**: [community.immigrantjobhelp.com](https://community.immigrantjobhelp.com)
- **Email**: support@immigrantjobhelp.com

## 🙏 Acknowledgments

- Immigration service organizations for their expertise
- The immigrant community for feedback and support
- Open source contributors and maintainers

---

Built with ❤️ for the immigrant community by immigrants.# immigrant-job-help
