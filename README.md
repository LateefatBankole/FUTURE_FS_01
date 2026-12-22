# Personal Portfolio Website

A full-stack personal portfolio website built to showcase my technical skills, development projects, professional experience, and contact information.

The application features a responsive React frontend and a Node.js/Express backend that handles contact form submissions through Gmail using Nodemailer.

## About the Project

This portfolio was developed as part of the **Future Interns Full Stack Web Development Internship Programme (2026)**.

The goal is to create a professional online presence where recruiters, potential employers, collaborators, and other developers can explore my work and contact me.

**Developer:** Lateefat Adetoun Bankole

**GitHub:** [LateefatBankole](https://github.com/LateefatBankole)

**LinkedIn:** [Lateefat Adetoun Bankole](https://www.linkedin.com/in/lateefat-bankole-39405724b)

**Email:** lateefatadetoun4@gmail.com

## Features

- Responsive portfolio interface.
- Professional introduction and biography.
- Technical skills organised into categories.
- Project showcase with category filtering.
- Light and dark mode toggle.
- Professional experience section.
- Downloadable CV.
- Functional contact form.
- Backend email delivery using Nodemailer and Gmail.
- SEO metadata and search engine crawler instructions.

## Technology Stack

### Frontend

- React
- JavaScript
- Vite
- HTML5
- CSS3

### Backend

- Node.js
- Express.js
- CORS
- dotenv
- Nodemailer

### Development Tools

- Git
- GitHub
- Visual Studio Code
- npm

## Project Structure

```text
FUTURE_FS_01/
│
├── client/
│   ├── public/
│   │   ├── resume.pdf
│   │   └── robots.txt
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   ├── main.jsx
│   │   └── data.js
│   ├── index.html
│   └── package.json
│
├── server/
│   ├── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Ensure you have the following installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/LateefatBankole/FUTURE_FS_01.git
```

### 2. Navigate to the project directory

```bash
cd FUTURE_FS_01
```

### 3. Set up the frontend

Open a terminal and run:

```bash
cd client
npm install
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

### 4. Set up the backend

Open a second terminal from the project root and run:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=your_google_app_password
```

Replace the example credentials with your own Gmail address and Google App Password.

**Important:** Never upload your `.env` file or expose your email credentials publicly.

Start the backend:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 5. Verify the backend

Visit:

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
  "ok": true
}
```

## Environment Variables

### Backend

| Variable   | Description                                       |
| ---------- | ------------------------------------------------- |
| PORT       | Backend server port                               |
| CLIENT_URL | Frontend origin allowed to access the backend     |
| EMAIL_USER | Gmail address used for sending contact messages   |
| EMAIL_PASS | Google App Password used for email authentication |

### Frontend

| Variable     | Description                 |
| ------------ | --------------------------- |
| VITE_API_URL | Base URL of the backend API |

For local development, the frontend defaults to `http://localhost:5000` if `VITE_API_URL` is not configured.

For production, configure `VITE_API_URL` with the deployed backend URL.

## API Endpoints

| Method | Endpoint       | Description                                      |
| ------ | -------------- | ------------------------------------------------ |
| GET    | `/api/health`  | Checks backend availability                      |
| POST   | `/api/contact` | Validates and processes contact form submissions |

The contact endpoint accepts:

```json
{
  "name": "Your Name",
  "email": "your@email.com",
  "message": "Your message"
}
```

Successful submissions are delivered to the configured Gmail address.

## Deployment

The intended deployment architecture is:

- **Frontend:** Vercel or Netlify, using `client` as the root directory.
- **Backend:** Render Web Service, using `server` as the root directory.

Production deployment and live URLs are pending configuration.

## Security

- Environment variables are stored in a private `.env` file.
- `.env` files and `node_modules` are excluded through `.gitignore`.
- Email credentials are not stored in frontend code.
- The backend validates required contact form fields and email addresses.

## Future Improvements

- Deploy the frontend and backend.
- Add stronger server-side validation and spam protection.
- Improve accessibility and user experience.
- Expand the portfolio with additional full-stack projects.

## Author

**Lateefat Adetoun Bankole**

Full Stack Web Development Intern | Future Interns

- GitHub: https://github.com/LateefatBankole
- LinkedIn: https://www.linkedin.com/in/lateefat-bankole-39405724b
- Email: lateefatadetoun4@gmail.com

---

_Built as part of the Future Interns Full Stack Web Development Internship Programme, 2026._
