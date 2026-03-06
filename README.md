# GenWeb.ai – AI Powered Website Builder Platform

GenWeb.ai is an **AI-powered SaaS platform that generates complete websites from natural language prompts**.
Users simply describe the website they want, and the system automatically generates **responsive HTML, CSS, and JavaScript code** using Large Language Models.

The platform also allows users to **modify websites using AI chat prompts, preview changes in real-time, and deploy websites with unique shareable URLs**.

This project demonstrates **AI-assisted code generation, prompt engineering, SaaS architecture, and full-stack system design**.

---

# 🚀 Features

## 🌐 AI Website Generation

Users can generate entire websites using a single prompt.

Example prompt:

"Create a portfolio website for a software developer with a hero section, about section, projects, and contact form."

The AI generates:

* Responsive HTML
* CSS styling
* Interactive JavaScript components

---

## 🧠 LLM Powered Code Generation

The platform uses **Large Language Models (LLMs)** to generate production-ready code.

AI generates:

* Complete webpage layouts
* Responsive design
* Navigation systems
* UI components

Prompt engineering ensures **clean, structured, and functional code output**.

---

## 💬 AI Website Editing Chat

Users can modify their generated websites through an **AI chat interface**.

Example prompts:

* "Change the theme to dark mode"
* "Add a testimonials section"
* "Improve the navigation bar"

The AI updates the website code accordingly.

---

## 👀 Live Preview Environment

Generated websites can be previewed instantly inside the application using **iframe sandbox rendering**.

Features include:

* Real-time code execution
* Safe preview environment
* Instant design feedback

---

## 🗂️ Versioned Website History

The platform stores:

* User prompts
* Generated code
* AI responses

This allows users to **track and restore previous versions** of their websites.

---

## 💳 Credit Based SaaS Model

Website generation and AI edits consume credits.

Users can purchase additional credits to generate more websites.

---

## 💰 Payment Integration

Secure payment system integrated for credit purchases.

Payments update user credit balance automatically.

---

## 🔐 Authentication System

Users can securely sign in using:

* Google Authentication
* JWT based sessions
* Cookie authentication

---

# 🏗️ Tech Stack

## Frontend

* React.js
* Framer Motion
* Axios
* Live Preview Rendering

## Backend

* Node.js
* Express.js
* MongoDB
* JWT Authentication

## AI Integration

* OpenRouter API
* DeepSeek / LLM models

## Payments

* Stripe / Razorpay

## Deployment

* Render

---

# ⚙️ System Architecture

User enters website prompt
↓
Frontend sends prompt to backend
↓
Prompt engineering system formats request
↓
LLM generates HTML, CSS, JS
↓
Backend processes AI response
↓
Frontend renders website preview
↓
User can edit using AI chat

---

# 📂 Project Structure

GenWebAI
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── hooks
│   │   ├── utils
│   │   └── services
│
├── server
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── services
│   └── utils

---

# 🧑‍💻 Installation

## Clone Repository

git clone https://github.com/your-username/genweb-ai.git
cd genweb-ai

---

## Install Dependencies

Frontend

cd client
npm install

Backend

cd server
npm install

---

## Start Application

Backend

npm run dev

Frontend

npm run dev

---

# 🔐 Environment Variables

Create `.env` file inside the server folder.

Example:

PORT=8000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret
OPENROUTER_API_KEY=your_openrouter_key
STRIPE_SECRET_KEY=your_payment_key

---

# 🌐 Deployment

The project is deployed using **Render**.

Deployment steps:

1. Push code to GitHub
2. Connect repository to Render
3. Configure environment variables
4. Deploy frontend and backend
5. Connect MongoDB Atlas

---

# 📈 Future Improvements

* AI generated UI components library
* Drag and drop website editor
* One-click domain deployment
* AI design customization
* Website performance optimization

---

# 👨‍💻 Author

Mohammed Yasar
MERN Stack Developer | AI Applications Builder

GitHub: https://github.com/MohammedYasar132

---

# ⭐ Support

If you like this project, please give it a ⭐ on GitHub.
