# Portfolio Website: Frontend

The frontend application for my personal portfolio website, developed using React, JavaScript, Vite, HTML5 and CSS3.

It provides a responsive interface where visitors can explore my professional profile, technical skills, development projects, experience and contact information.

This is part of **FUTURE_FS_01** (Task 1) of the Future Interns Full Stack Web Development Internship Programme, 2026. For the full project documentation, including backend setup, see the [root README](../README.md).

## Developer

**Lateefat Adetoun Bankole**

- GitHub: [LateefatBankole](https://github.com/LateefatBankole)
- LinkedIn: [Lateefat Adetoun Bankole](https://www.linkedin.com/in/lateefat-bankole-39405724b)
- Email: lateefatadetoun4@gmail.com

## Features

- Responsive user interface.
- Professional introduction and biography.
- Technical skills organised into categories.
- Project showcase with category filters.
- Light and dark mode toggle.
- Professional experience section.
- Downloadable CV.
- Contact form connected to the Express backend.
- Links to GitHub, LinkedIn and email.
- SEO metadata.

## Technology Stack

- React
- JavaScript
- Vite
- HTML5
- CSS3

## Project Structure

Key files are shown below.

```text
client/
│
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── resume.pdf
│   └── robots.txt
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   └── data.js
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20.19 or higher (or 22.12 or higher), as required by Vite
- npm

### 1. Install dependencies

From the `client` directory, run:

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Open the application

Visit:

```text
http://localhost:5173
```

The contact form needs the backend to be running. See the [root README](../README.md) for backend setup.

## Configuration

The portfolio's personal information is maintained in:

```text
src/data.js
```

This file contains:

- Profile information.
- Professional biography.
- GitHub and LinkedIn links.
- Contact email.
- Technical skills.
- Project details.
- Professional experience.

The frontend communicates with the backend contact API. By default, the application uses:

```text
http://localhost:5000
```

To configure a different backend address, create a `.env` file in the `client` directory:

```env
VITE_API_URL=https://your-backend-url
```

Replace the example URL with the actual backend URL. After changing environment variables, restart the Vite development server.

## Contact Form

The contact form collects:

- Name
- Email address
- Message

It sends the submitted information to:

```text
POST /api/contact
```

The backend validates the information and sends the message through Nodemailer.

## Resume

The downloadable CV is stored in:

```text
public/resume.pdf
```

The portfolio provides a download link to this file. To update the CV, replace the file and keep the name `resume.pdf`.

## Build for Production

To generate an optimised production build, run:

```bash
npm run build
```

The generated production files will be available in:

```text
dist/
```

To preview the production build locally:

```bash
npm run preview
```

## Related Repository

This frontend is part of the full-stack portfolio project.

GitHub repository: [FUTURE_FS_01](https://github.com/LateefatBankole/FUTURE_FS_01)

The backend application is in the `server` directory of the same repository.

## Author

**Lateefat Adetoun Bankole**

Full Stack Web Development Intern | Future Interns

- GitHub: https://github.com/LateefatBankole
- LinkedIn: https://www.linkedin.com/in/lateefat-bankole-39405724b
- Email: lateefatadetoun4@gmail.com

---

_Part of the Future Interns Full Stack Web Development Internship Programme, 2026._
