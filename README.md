# 🌌 Eternal Chronicles

Welcome to **Eternal Chronicles**! A magical web application that allows users to record, explore, and cherish their life stories through interactive questionnaires and beautifully rendered storybooks.

![Eternal Chronicles](https://via.placeholder.com/1200x600.png?text=Eternal+Chronicles)

---

## 🔗 Live Demo

🌟 **Experience the magic:** [Eternal Chronicles on Vercel](https://eternal-chronicles.vercel.app) *(Update this link with your actual Vercel deployment URL)*

---

## 🚀 Project Overview

Eternal Chronicles consists of three main components:

- **LifeStory**: A modern, magical looking frontend built with React, Vite, Three.js, and GSAP for immersive storytelling.
- **Client**: An alternative frontend interface utilizing React, Tailwind CSS, Framer Motion, and GSAP.
- **Server**: A robust backend powered by Node.js, Express, and MongoDB (Mongoose) to securely store and retrieve user stories.

---

## 🛠️ Technology Stack

### Frontend (LifeStory & Client)
- **React 18/19** & **Vite**
- **Three.js** (`@react-three/fiber`, `@react-three/drei`) for 3D magic backgrounds.
- **GSAP** & **Framer Motion** for smooth, cinematic animations.
- **Tailwind CSS** for responsive, utility-first styling.
- **Zustand** for lightweight state management.
- **html2pdf.js / jspdf** for exporting your chronicles.

### Backend (Server)
- **Node.js** & **Express.js**
- **MongoDB** & **Mongoose** for data persistence.
- **Cors** & **Dotenv** for security and environment configuration.

---

## 💻 Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/Varad-Shadow/Eternal-Chronicles.git
cd Eternal-Chronicles
```

### 2. Setup the Server

Navigate to the `server` directory, install dependencies, and configure environment variables.

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory and add your MongoDB connection string:
```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend server:
```bash
npm run dev
```

### 3. Setup the Frontend

You can choose to run either the `LifeStory` or `client` app.

**For LifeStory (Recommended):**
```bash
cd ../LifeStory
npm install
npm run dev
```

**For Client:**
```bash
cd ../client
npm install
npm run dev
```

---

## 🌐 Deployment (Vercel)

The frontend applications (`LifeStory` and `client`) are optimized for deployment on Vercel.

1. Connect your GitHub repository to Vercel.
2. Select either the `LifeStory` or `client` directory as the Root Directory.
3. Vercel will automatically detect the Vite framework and apply the correct build settings (`npm run build`).
4. Deploy and update the Live Demo link at the top of this README.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
