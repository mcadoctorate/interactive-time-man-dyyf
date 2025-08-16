# Kahuku MVP Way - Student Portal (Fixed Version)

A secure student authentication portal for the Red Raider Guidance Curriculum.

## 🚀 Features
- **Secure Authentication**: Student ID and PIN-based login system
- **Modern UI**: Clean, responsive design with accessibility features
- **Database Integration**: Seamless connection with Supabase
- **Error Handling**: Clear feedback for login attempts
- **Mobile Friendly**: Works perfectly on all devices
- **FERPA Compliant**: Enterprise-grade security and data protection

## 🛠️ Technology Stack
- **Frontend**: React 19 with Vite
- **Styling**: Tailwind CSS with shadcn/ui components
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Custom implementation with bcrypt password hashing
- **Deployment**: Netlify

## 📁 Project Structure
```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── LoginForm.jsx    # Main login form
│   └── Dashboard.jsx    # Student dashboard
├── hooks/
│   └── useAuth.js       # Authentication hook
├── lib/
│   └── supabase.js      # Supabase configuration
└── App.jsx              # Main application component
```

## 🔧 Development Setup
1. Clone the repository
2. Install dependencies: `pnpm install`
3. Copy `.env.example` to `.env` and add your Supabase credentials
4. Start development server: `pnpm run dev`

## 📊 Database Schema
The system uses these main tables:
- `students`: Student records with login IDs and hashed PINs
- `teachers`: Teacher accounts with admin privileges
- `lesson_progress`: Student progress tracking
- `login_attempts`: Security logging

## 🔐 Security Features
- Password hashing using PostgreSQL's crypt() function
- Row Level Security (RLS) policies
- Secure session management
- Input validation and sanitization
- Rate limiting for login attempts

## 🎓 Student Credentials
The system includes 26 Period 1 students with IDs like:
- P1350 (PIN: 7429)
- P1194 (PIN: 3856)
- P1512 (PIN: 9174)
- And 23 more...

## 📱 Responsive Design
The portal is optimized for:
- Desktop computers (1920x1080+)
- Tablets (768x1024)
- Mobile phones (375x667+)
- Accessibility standards (WCAG 2.1)

## 🚀 Deployment
See `DEPLOYMENT_INSTRUCTIONS.md` for detailed deployment steps to Netlify.

## 📞 Support
For technical support or questions about the portal, contact your teacher or visit the main office.

---
Built with ❤️ for Kahuku High School Red Raiders

