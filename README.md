# Markdown Notes – Full-Stack Notes Application

Markdown Notes is a Google Keep-inspired full-stack note-taking application that allows users to create, organize, manage, and revisit their notes through a clean and intuitive interface.

Built with React.js, Node.js, Express.js, and PostgreSQL, the application includes user authentication, note management, rich-text editing, and AI-powered features to make organizing and understanding information easier.

## 🌐 Live Demo

**[Visit Markdown notes:](https://markdownnotes-puce.vercel.app/)**

## ✨ Features

### 📝 Note Management
- Create, edit, and delete notes.
- Organize notes using a responsive masonry-style layout.
- Pin important notes for quick access.
- Archive notes to keep the workspace organized.
- Move deleted notes to the trash.
- Customize notes with background colors and images.
- Rich-text editing using Tiptap.

### 🔐 Authentication
- User registration and login.
- Session-based authentication.
- Secure user-specific note management.
- Protected application routes.

### 🤖 AI-Powered Features
- **AI Note Summarization:** Generate concise summaries of lengthy notes.
- **Cached Summaries:** Store generated summaries to avoid unnecessary repeated AI requests.
- **Ask AI:** Interact with AI using note summary context.
- Designed to make large amounts of saved information easier to understand.

### 🎨 User Interface
- Responsive and interactive interface.
- Smooth animations and transitions.
- Dynamic note layouts.
- Material UI icons and components.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Material UI
- Tiptap
- Framer Motion
- Axios
- React Router
- React Markdown
- React Masonry CSS

### Backend
- Node.js
- Express.js
- PostgreSQL
- Express Session
- REST API

### AI Integration
- Groq API
- Large Language Models (LLMs)

### Deployment
- Vercel
- PostgreSQL hosting

## 🏗️ Application Architecture

The application follows a client-server architecture:

```text
                 User
                   |
                   v
             React Frontend
                   |
                   v
              Axios API
                   |
                   v
             Express Backend
                   |
          +--------+--------+
          |                 |
          v                 v
      PostgreSQL         Groq API
          |                 |
          v                 v
     User & Notes       AI Responses
       Storage
```

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/ghost8585852/google-keeps-clone.git
```

### 2. Navigate to the project

```bash
cd google-keeps-clone
```

### 3. Install frontend dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the appropriate application directories and configure the required environment variables.

Example configuration:

```env
VITE_API_URL=http://localhost:5000
```

Configure the backend separately with your PostgreSQL connection details, session settings, and AI API credentials.

**Never commit API keys, database passwords, or session secrets to GitHub.**

### 5. Start the frontend

```bash
npm run dev
```

The Vite development server will start, and you can access the application through the local URL displayed in your terminal.

### 6. Start the backend

Navigate to your backend directory and install its dependencies:

```bash
npm install
```

Start the backend using its configured development command.

*Note: The frontend and backend are maintained separately. Configure their environment variables and database before running the complete application.*

## 📌 Key Learning Outcomes

Building this project  helped me gain practical experience with:

- Developing a full-stack application using React and Node.js.
- Designing and integrating REST APIs.
- Implementing authentication and session management.
- Working with relational databases using PostgreSQL.
- Managing application state and asynchronous API requests.
- Integrating LLM APIs into an existing application.
- Implementing AI summarization and context-based interactions.
- Deploying and troubleshooting a full-stack application.

## 🔮 Future Improvements

- Improved note search and filtering.
- Drag-and-drop note organization.
- Advanced AI memory and retrieval.
- Improved note-sharing functionality.
- Better mobile experience.

## 👨‍💻 Developer

**Harsh**

GitHub: [@ghost8585852](https://github.com/ghost8585852)

---

⭐ If you find this project interesting, consider giving the repository a star!
