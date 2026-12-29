# 🌱 Produce Ledger AI
### AI-Powered Produce Freshness Detection & Price Prediction Platform

Produce Ledger AI is an intelligent agricultural technology platform designed to improve produce quality assessment and price estimation through Artificial Intelligence and Machine Learning. It combines deep learning-based freshness classification with machine learning-based wholesale and retail price prediction, providing intelligent insights for the Sri Lankan agricultural market.

The platform includes a React web application, a Flutter mobile application, and a FastAPI backend that integrates the AI models and application services.

---

## 🚀 Key Features

### 🍎 AI Freshness Detection
- Classifies fruits and vegetables as Fresh or Rotten.
- Uses EfficientNetB0 with transfer learning.
- Supports image-based produce analysis.
- Provides prediction confidence and freshness scores.

### 📊 Intelligent Price Prediction
- Uses XGBoost regression models for wholesale and retail price estimation.
- Considers district-based market differences.
- Incorporates seasonal and environmental factors.
- Analyzes supply, demand, transportation costs, and middleman-related factors.
- Supports district-specific price insights for Sri Lanka.

### 📸 Hybrid Produce Inspection
- Combines freshness classification and price prediction.
- Supports batch image inspection.
- Analyzes multiple produce images in a single request.
- Provides average freshness insights.
- Determines price eligibility based on freshness results.

### 💰 Affordable Produce Recommendations
- District-based affordable product recommendations.
- Estimated produce prices and sorting options.
- User favourites management.

### 🔐 Authentication & User Management
- User registration and email OTP verification.
- JWT-based authentication.
- Secure access to protected API endpoints.
- User profile and district management.

### 📱 Mobile Application
- Developed using Flutter and Dart.
- Android mobile application interface.
- Integrated with the existing FastAPI backend.
- Mobile dashboard and feature-based navigation.
- Camera and gallery-based produce image selection.

---

## 🧠 AI & Machine Learning Models

### 1. Freshness Classification – EfficientNetB0

The freshness detection model uses EfficientNetB0 with transfer learning to classify seven produce categories into fresh and rotten conditions.

**Supported produce categories:**

| Produce | Classes |
|---|---|
| Apple | Fresh / Rotten |
| Banana | Fresh / Rotten |
| Cucumber | Fresh / Rotten |
| Okra | Fresh / Rotten |
| Orange | Fresh / Rotten |
| Potato | Fresh / Rotten |
| Tomato | Fresh / Rotten |

- Total classes: 14
- Input image size: 224 × 224 × 3
- Architecture: EfficientNetB0
- Training approach: Two-stage transfer learning
- Data augmentation and class weighting applied during training.

### 2. Price Prediction – XGBoost

Two XGBoost regression models are used for produce price estimation:

- Wholesale Price Prediction Model
- Retail / Market Price Prediction Model

**Main prediction factors:**
- Produce category
- District and region
- Season (Maha / Yala)
- Rainfall, temperature, and humidity
- Supply level and demand index
- Distance from Dambulla Economic Centre
- Transportation costs
- Middleman count
- Freshness information

*Note: Price predictions are model-generated estimates, not live market quotations.*

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Web Frontend | React.js, Vite, JavaScript |
| Mobile Application | Flutter, Dart |
| Backend | Python, FastAPI |
| Deep Learning | TensorFlow, Keras, EfficientNetB0 |
| Machine Learning | XGBoost, Scikit-learn |
| Database | MongoDB |
| Authentication | JWT, Email OTP |
| API Communication | REST API, Dio, Axios |
| Mobile Security | Flutter Secure Storage |
| Development Tools | VS Code, Android Studio, Git, GitHub |

---

## 🏗️ System Architecture

```text
                  PRODUCE LEDGER AI
                         |
          +--------------+--------------+
          |              |              |
      Web App       Mobile App      Backend
       React          Flutter        FastAPI
          |              |              |
          +--------------+--------------+
                         |
                    REST APIs
                         |
             +-----------+-----------+
             |                       |
       Freshness Detection      Price Prediction
         EfficientNetB0             XGBoost
             |                       |
             +-----------+-----------+
                         |
                      MongoDB
```

---

## 📁 Project Components

The platform is organized into three main components:

```text
Produce-Ledger-AI/
│
├── frontend/                 # React web application
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/                  # FastAPI backend
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   └── requirements.txt
│
└── produce_ledger_mobile/    # Flutter mobile application
    ├── lib/
    │   ├── core/
    │   ├── features/
    │   ├── models/
    │   ├── services/
    │   └── shared/
    └── pubspec.yaml
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Python 3.11+
- Node.js and npm
- Flutter SDK
- Android Studio
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd Produce-Ledger-AI
```

### 2. Backend Setup

```bash
cd backend

python -m venv venv
```

Activate the virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the required environment variables and MongoDB connection in your backend configuration.

Ensure the trained model files are placed in the expected `app/models/` directory.

Start the FastAPI server:

```bash
uvicorn app.main:app --reload
```

API documentation:

```text
http://localhost:8000/docs
```

### 3. Web Application Setup

```bash
cd frontend

npm install
```

Configure the API base URL using your environment configuration.

Start the development server:

```bash
npm run dev
```

### 4. Flutter Mobile Application Setup

```bash
cd produce_ledger_mobile

flutter pub get
```

For an Android emulator, configure the backend URL as:

```text
http://10.0.2.2:8000/api
```

Run the application:

```bash
flutter run
```

For a physical Android device, use your computer's accessible local network IP address instead of `10.0.2.2`.

---

## 🔗 Main API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/verify-registration` | Email OTP verification |
| POST | `/api/auth/login` | User authentication |
| POST | `/api/predict-freshness` | Freshness classification |
| POST | `/api/predict-hybrid` | Hybrid prediction |
| POST | `/api/predict-hybrid-batch` | Batch inspection |
| POST | `/api/predict-price` | Produce price prediction |
| GET | `/api/price-options` | Available price options |
| GET | `/api/districts` | Available districts |
| GET | `/api/profile` | User profile |
| PATCH | `/api/profile` | Update profile |
| GET | `/api/recommendations/affordable` | Affordable produce recommendations |

---

## 🌍 Project Objectives

- Improve produce freshness assessment through AI-based image classification.
- Provide district-specific wholesale and retail price estimates.
- Support informed agricultural and purchasing decisions.
- Integrate deep learning and machine learning into a unified platform.
- Provide accessible AI-powered agricultural insights through web and mobile applications.

---

## 🔮 Future Enhancements

- Advanced agricultural market analytics.
- Expanded produce classification categories.
- Improved price prediction using real-world market datasets.
- Multilingual application support.
- Additional mobile application capabilities.
- Cloud deployment and production optimization.

---

## 👨‍💻 Developer

**Vinura Nanayakkara**

Information & Communication Technology Undergraduate  
General Sir John Kotelawala Defence University

- GitHub: https://github.com/Vinurananayakkara
- LinkedIn: https://www.linkedin.com/in/vinura-nanayakkara-270aa8342/
- Portfolio: https://nanayakkara-projects.vercel.app/

---

⭐ If you find this project interesting, consider giving the repository a star!

**Produce Ledger AI – Making smarter produce decisions through Artificial Intelligence.**
