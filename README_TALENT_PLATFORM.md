# Talent Meets Ideas - Skills Marketplace

A modern React-based platform connecting skilled professionals with HR recruiters and hiring teams. Built with Vite, React Router, and a beautiful purple design system.

## 🚀 Features

### For Skill Seekers
- **Complete Profile Management** - Create and manage your professional profile
- **Skill Posting** - Post unlimited skills with descriptions and experience levels
- **Profile Visibility** - Let recruiters discover you through smart matching
- **Job Recommendations** - Receive personalized job recommendations
- **Dashboard** - Track profile views, messages, and applications

### For Recruiters
- **Advanced Search** - Find candidates by skills, experience, and more
- **Smart Filtering** - Filter by skill, experience level, and availability
- **Candidate Matching** - See detailed match percentages with candidates
- **Bulk Actions** - Interview multiple candidates at once
- **Team Management** - Manage team members and collaborations

### Platform Features
- **Flexible Subscription Plans** - Free, Professional, and Enterprise tiers
- **Modern UI/UX** - Built with a professional purple design system
- **Real-time Notifications** - Get alerts about matches and applications
- **Secure Authentication** - (To be implemented)
- **Mobile Responsive** - Works seamlessly on all devices

## 📋 Project Structure

```
src/
├── components/
│   └── Layout.jsx           # Main layout with navigation
├── pages/
│   ├── Landing.jsx          # Homepage
│   ├── SkillSeeker.jsx      # Skill posting page (multi-step form)
│   ├── Recruiter.jsx        # Candidate search & matching
│   ├── Dashboard.jsx        # User dashboard with stats
│   └── Subscription.jsx     # Pricing plans
├── App.jsx                  # Main app component with routing
├── App.css                  # Global styles with purple theme
└── main.jsx                 # Entry point
```

## 🎨 Design System

### Color Palette
- **Primary Purple**: `#534AB7`
- **Dark Purple**: `#3C3489`
- **Light Purple**: `#EEEDFE`
- **Accent Purple**: `#7F77DD`
- **Ink Black**: `#1A1730`
- **Paper White**: `#FAFAF8`

### Typography
- **Display Font**: Cormorant Garamond (Serif)
- **Body Font**: DM Sans (Sans-serif)

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Styling**: CSS3 with CSS Variables
- **Package Manager**: npm

## 📦 Installation

### Prerequisites
- Node.js (v16+)
- npm (v8+)

### Setup

1. Clone the repository:
```bash
git clone https://github.com/Rupesh-klr/ME_QTRIPDYNAMIC_MODULE_RESERVATIONS.git
cd talent-meets-ideas
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🚀 Build & Deploy

### Production Build
```bash
npm run build
```

This generates optimized files in the `dist/` directory:
- `dist/index.html` - Main HTML file
- `dist/assets/` - CSS and JavaScript bundles

### Preview Production Build
```bash
npm run preview
```

### Linting
```bash
npm run lint
```

## 📄 Pages Overview

### Landing Page (`/`)
- Hero section with call-to-action cards
- Three main entry points: Skill Seeker, Recruiter, Subscription
- Trust indicators showing platform statistics

### Skill Seeker (`/seeker`)
- Multi-step form (3 steps):
  1. Profile creation (name, email)
  2. Skill selection (6+ skill categories)
  3. Experience level selection
- Progress bar and visual feedback
- Success confirmation with next steps

### Recruiter (`/recruiter`)
- Search bar with skill filtering
- Candidate grid with match percentages
- Real-time search and filtering
- Advanced features section
- Card-based candidate display

### Dashboard (`/dashboard`)
- Tabbed interface with 4 sections:
  - **Overview**: Stats and recent activity
  - **Skills**: Manage your expertise
  - **Applications**: Track job applications
  - **Settings**: Account preferences
- Real-time statistics
- Activity timeline

### Subscription (`/subscription`)
- Three pricing tiers:
  - **Free**: Basic features
  - **Professional**: Most popular (highlighted)
  - **Enterprise**: Custom pricing
- Feature comparison
- FAQ section
- Demo scheduling

## 🔄 Routing Map

```
/ (Landing Page)
├── /seeker (Skill Seeker)
├── /recruiter (Recruiter Search)
├── /dashboard (User Dashboard)
└── /subscription (Pricing Plans)
```

## 📚 Component Architecture

### Layout Component
- Navigation bar with branding
- Dynamic navigation buttons
- Outlet for page content

### Page Components
- Isolated, self-contained pages
- Local state management with `useState`
- Form handling and validation
- Responsive grid layouts

## 🔐 Security Notes

- No sensitive data is currently stored (mock data only)
- Ready for backend integration
- HTTPS recommended for production
- Authentication layer to be implemented

## 🚧 Future Enhancements

- [ ] Authentication system (login/signup)
- [ ] Backend API integration
- [ ] Real-time messaging
- [ ] Video profiles
- [ ] AI-powered skill matching
- [ ] Payment gateway integration
- [ ] Admin dashboard
- [ ] Analytics dashboard
- [ ] Email notifications
- [ ] Mobile app

## 📝 Development Guidelines

### Adding New Pages
1. Create a new component in `src/pages/`
2. Import React and necessary hooks
3. Add route in `App.jsx`
4. Link navigation in `Layout.jsx`

### Styling
- Use CSS variables from `:root` for consistency
- Follow BEM naming convention for classes
- Mobile-first responsive design approach
- All colors defined in design system

### Form Handling
- Use `useState` for form state
- Validate before submission
- Provide visual feedback
- Show success/error messages

## 🤝 Contributing

This project is part of the Talent Meets Ideas initiative. Contributions are welcome!

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👥 Authors

- **Rupesh KLR** - Creator
- **GitHub Copilot** - Development Assistant

## 📞 Support

For questions or support, please open an issue in the repository.

---

**Last Updated**: May 5, 2026  
**Project Status**: Active Development  
**Version**: 0.1.0
