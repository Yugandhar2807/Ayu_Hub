# 🌿 Ayurvedic Diet & Wellness Management System

A production-ready full-stack web application that integrates Ayurvedic wisdom with modern AI technology to create personalized diet and wellness management for patients.

## 🎯 Features

### Core Features
- **Patient Management Dashboard**: Create and manage patient profiles with comprehensive health data
- **AI-Powered Diet Chart Generation**: Automated meal plan creation based on Dosha analysis
- **Food Database**: Extensive food database with nutritional and Ayurvedic properties
- **Intelligent Recommendations**: AI-driven meal suggestions based on patient profiles
- **Diet Report Generation**: Export personalized PDF diet charts
- **Visualization Tools**: Interactive charts showing nutrition and Dosha balance

### Technical Highlights
- **Modern UI**: Sleek, animated interface with glassmorphic design
- **Dark/Light Theme**: Adaptive theme switching
- **Mobile Responsive**: Works seamlessly on all devices
- **Real-time Updates**: WebSocket integration for live updates
- **JWT Authentication**: Secure practitioner authentication
- **Database Integration**: MySQL with efficient data management

## 📋 System Architecture

```
Ayurveda-Wellness-Hub
├── Frontend (React + Tailwind + Framer Motion)
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── context/         # React Context (Auth)
│   │   └── utils/           # Utilities & constants
│   └── package.json
├── Backend (Node.js + Express)
│   ├── routes/              # API endpoints
│   ├── middleware/          # Auth & other middleware
│   ├── config/              # Database configuration
│   ├── server.js            # Main server file
│   ├── database.sql         # Database schema
│   └── package.json
└── AI Service (Python + Flask)
    ├── app.py               # Flask application
    ├── requirements.txt     # Python dependencies
    └── .env                 # Environment variables
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- Python (v3.8+)
- MySQL (v5.7+)
- npm or yarn

### 1. Database Setup

```sql
mysql -u root -p1234 < backend/database.sql
```

### 2. Backend Setup

```bash
cd backend
npm install
npm start
# Server runs on http://localhost:5000
```

### 3. AI Service Setup

```bash
cd ai-service
pip install -r requirements.txt
python app.py
# Service runs on http://localhost:5001
```

### 4. Frontend Setup

```bash
cd frontend
npm install
npm start
# App runs on http://localhost:3000
```

### Demo Credentials
- **Email**: admin@ayurveda.com
- **Password**: password123

## 🔐 Authentication

The system uses JWT (JSON Web Tokens) for authentication:

1. Practitioners register/login
2. JWT token is stored in cookies
3. All API requests include the token in Authorization header
4. Token is validated on the backend

## 📱 Pages & Features

### Login Page
- Secure practitioner authentication
- Responsive design with gradient background
- Demo credentials available

### Dashboard
- Overview of patient statistics
- Weekly nutrition balance chart
- Dosha distribution visualization
- Quick action buttons

### Patient Management
- Create new patient profiles
- Edit patient information
- Search and filter patients
- View patient cards with key details

### Food Database
- Browse thousands of foods
- Filter by Dosha compatibility
- View nutritional and Ayurvedic properties
- Search functionality

### Diet Chart Generator
- Generate personalized meal plans
- View weekly nutrition summary
- Export to PDF
- Regenerate options

## 🧬 Ayurvedic Concepts Integrated

### Doshas (Body Types)
- **Vata** (Air & Space): Cool, Dry, Light
- **Pitta** (Fire & Water): Hot, Sharp, Intense
- **Kapha** (Water & Earth): Cool, Heavy, Stable

### Rasa (Tastes)
- Sweet, Sour, Salty, Bitter, Pungent, Astringent

### Guna (Properties)
- Temperature: Hot, Warm, Neutral, Cool
- Weight: Heavy, Medium, Light
- Texture: Oily, Neutral, Dry

### Virya (Potency)
- Hot or Cold potency effects on body

### Vipaka (Post-digestive Effect)
- Sweet, Sour, or Pungent

## 🤖 AI Features

The AI service provides:
- Intelligent meal recommendations based on patient Dosha
- Nutritional balance optimization
- Personalized diet chart generation
- Health condition consideration
- Digestion level analysis

**Note**: The system works with or without OpenAI API. Template-based recommendations are used as fallback.

## 🛠️ API Endpoints

### Authentication
- `POST /api/auth/register` - Register new practitioner
- `POST /api/auth/login` - Login practitioner

### Patients
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create patient
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

### Foods
- `GET /api/foods` - Get all foods
- `GET /api/foods/search?q=query` - Search foods
- `POST /api/foods/filter` - Filter foods

### Diet Charts
- `POST /api/diet-charts/generate/:patientId` - Generate diet chart
- `GET /api/diet-charts/patient/:patientId` - Get patient diet charts
- `GET /api/diet-charts/:id` - Get specific diet chart

### AI
- `POST /api/ai/recommendations/:patientId` - Get AI recommendations
- `POST /api/ai/meal-suggestions` - Get meal suggestions

## 🎨 Design Features

- **Glassmorphic Cards**: Frosted glass effect with backdrop blur
- **Smooth Animations**: Framer Motion for engaging transitions
- **Gradient Effects**: Beautiful gradient backgrounds
- **Responsive Layout**: Mobile-first design approach
- **Dark Mode**: Complete dark theme support
- **Interactive Charts**: Animated data visualizations with Recharts
- **Accessibility**: WCAG compliant color contrasts

## 🔧 Configuration

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
```

### Backend (.env)
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=1234
DB_NAME=ayurveda_wellness
JWT_SECRET=your-secret-key
AI_SERVICE_URL=http://localhost:5001
```

### AI Service (.env)
```
OPENAI_API_KEY=your-openai-key
FLASK_ENV=development
```

## 📊 Database Schema

### Practitioners
- id, email, password, name, created_at

### Patients
- id, practitioner_id, name, email, age, gender, prakriti, health_condition, lifestyle, digestion, bowel_pattern, water_intake, meal_preferences, timestamps

### Foods
- id, name, category, calories, macros, rasa, guna, virya, vipaka, dosha_impact

### Diet Charts
- id, patient_id, meal_plan (JSON), nutrition_summary, dosha_balance, recommendations, created_at

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy the `build` folder

### Backend (Heroku/Railway)
1. Set environment variables
2. Deploy with `git push` or container

### AI Service (AWS Lambda/Google Cloud)
1. Containerize with Docker
2. Deploy to cloud platform

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push and create a pull request

## 📝 License

MIT License - Feel free to use this project

## 🙏 Acknowledgments

- Ayurvedic wisdom and principles
- React and Tailwind CSS communities
- OpenAI for AI capabilities

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Check documentation
- Review API documentation

---

**Built with ❤️ for Ayurvedic Healthcare Excellence**
