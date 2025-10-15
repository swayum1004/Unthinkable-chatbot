# AI Customer Support Bot - "Nexus"

This is a fully functional AI customer support chatbot built as part of an assignment. It uses a custom React frontend, an n8n backend for workflow automation, and Google's Gemini model for response generation.

## Features
- **Conversational AI**: Powered by Google Gemini with a custom persona.
- **Persistent Memory**: Remembers conversation history using a MySQL database and the browser's localStorage.
- **Custom Frontend**: A clean and appealing chat interface built with React.
- **Backend Automation**: Logic is handled by a self-hosted n8n workflow running in Docker.

## Technologies Used
- **Frontend**: React.js (Vite)
- **Backend**: n8n (Self-hosted via Docker)
- **AI Model**: Google Gemini
- **Database**: MySQL (in Docker)
