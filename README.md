<div>
  <img width="100%" src="https://capsule-render.vercel.app/api?type=waving&height=100&section=header&reversal=false&fontSize=70&fontColor=FFFFFF&fontAlign=50&fontAlignY=50&stroke=-&descSize=20&descAlign=50&descAlignY=50&theme=green" />
</div>

# AI Resume Builder

Create, edit, and download professional resumes with AI assistance. Start from scratch or upload a PDF to build an editable resume.

<p align="center">
  <img src="assets/Home%20Page.png" alt="AI Resume Builder home page" />
</p>

![Login](assets/Login.gif)
![Home](assets/Home.gif)
![Resume Builder](assets/Resume.gif)

## Features

- Create, edit, rename, and delete resumes
- Upload a PDF and extract its content into an editable resume
- Organize personal details, summary, work experience, education, projects, and skills
- Use AI to enhance professional summaries and job descriptions
- Choose a resume template and customize its accent color
- Upload a profile image and optionally remove its background
- Preview and download resumes as PDFs
- Publish and share a public resume link
- Register and sign in to manage your resumes

## Tech Stack

- **Backend**: Express, Mongoose, JWT, bcrypt
<p align="center">
    <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
    <img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose" />
    <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens" />
    <img src="https://img.shields.io/badge/bcrypt-072F5F?style=for-the-badge" />
</p>

- **Frontend**: Vite, React, Tailwind CSS, Redux Toolkit
<p align="center">
    <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
    <img src="https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
    <img src="https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white" />
</p>

- **Database**: MongoDB
<p align="center">
    <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
</p>

- **AI and image services**: OpenAI-compatible API, ImageKit

## Environment Variables

Create a `.env` file in the `server/` directory with:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_ai_api_key
OPENAI_BASE_URL=your_openai_compatible_api_base_url
OPENAI_MODEL=your_model_name
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Create a `.env` file in the `client/` directory with:

```env
VITE_BASE_URL=http://localhost:3000
```

Configure the AI key, base URL, and model for your OpenAI-compatible provider. Set `VITE_BASE_URL` to the backend server's URL.

## Installation

```bash
# In server/
cd server
npm install
npm run server
```

In a second terminal:

```bash
# In client/
cd client
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Social Media

<div align="center">
  <a href="https://www.linkedin.com/in/zubair-abid-profile/" target="_blank">
    <img src="https://img.shields.io/static/v1?message=LinkedIn&logo=linkedin&label=&color=0077B5&logoColor=white&labelColor=&style=for-the-badge" height="40" alt="linkedin logo" />
  </a>
</div>

<div>
  <img width="100%" src="https://capsule-render.vercel.app/api?type=waving&height=100&section=footer&reversal=false&fontSize=70&fontColor=FFFFFF&fontAlign=50&fontAlignY=50&stroke=-&descSize=20&descAlign=50&descAlignY=50&theme=green" />
</div>
