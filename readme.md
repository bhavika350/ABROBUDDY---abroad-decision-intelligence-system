# 🌍 AbroBuddy – Your Smart Study Abroad Companion

AbroBuddy is an AI-powered study abroad planning and decision-support platform designed to help students make informed decisions about studying overseas.

Choosing a country for higher education involves more than just university rankings. Students must consider tuition fees, living expenses, financial feasibility, environmental conditions, safety, and overall quality of life.

AbroBuddy brings these factors together in one platform, helping students explore destinations and evaluate their study abroad plans through data-driven insights.

## ✨ Key Features

- **Country Comparison:** Explore study destinations based on tuition fees, cost index, currency, and happiness rankings.
- **Financial Analysis:** Evaluate the financial feasibility of studying abroad through tuition and living-cost considerations.
- **Risk Assessment:** Analyze destination-related risks and environmental factors.
- **Live Hazard Monitoring:** Integrates external data sources to monitor environmental and disaster-related conditions.
- **Air Quality Insights:** Provides air-quality information to help students understand environmental conditions.
- **Student Compatibility:** Evaluate destination suitability using student profiles and preference-based indicators.
- **User Authentication:** Provides user authentication functionality.
- **Admin Dashboard:** A dedicated interface for administrative monitoring.
- **Feedback System:** Allows users to share feedback about the platform.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS

### Backend
- Python
- FastAPI

### Data & Integrations
- Pandas
- CSV-based datasets
- USGS
- GDACS
- Open-Meteo

### Database
- SQLite

## 📁 Project Structure

```text
AbroBuddy/
│
├── backend/
│   ├── services/
│   ├── auth.py
│   ├── compatibility_engine.py
│   ├── data_loader.py
│   ├── database.py
│   ├── finance_engine.py
│   ├── main.py
│   └── risk_engine.py
│
├── datasets/
│   ├── abroad - Sheet1.csv
│   ├── happiness.csv
│   └── tuition_fees_50_countries.csv
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── requirements.txt
├── test_e2e.py
├── project_spec.md
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have the following installed:

- Python 3.10 or above
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/AbroBuddy.git
cd AbroBuddy
```

### 2. Set Up the Backend

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```bash
.venv\Scripts\activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Navigate to the backend directory:

```bash
cd backend
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The backend will generally be available at:

`http://127.0.0.1:8000`

FastAPI interactive API documentation:

`http://127.0.0.1:8000/docs`

### 3. Set Up the Frontend

Open a second terminal from the project root:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

`http://localhost:5173`

## 🔐 Environment Variables

Some integrations may require API credentials or configuration.

Create a `.env` file wherever your application expects its environment variables.

Never upload API keys, passwords, tokens, or other sensitive credentials to GitHub.

## 🚀 Project Objective

AbroBuddy aims to simplify the study abroad decision-making process by combining financial evaluation, destination insights, environmental monitoring, and student-specific suitability analysis into one accessible platform.

The goal is to help students make more informed decisions before taking one of the biggest educational and financial steps of their lives.

---

**Built with ❤️ for smarter study abroad decisions.**
