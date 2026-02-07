# Local Setup

This project runs a Next.js app with a MongoDB backend and an Ollama-powered chatbot.

## Requirements

- Node.js 18+ (LTS recommended)
- npm 9+
- A MongoDB database (Atlas or local)
- Ollama installed locally (for chatbot)
- Optional: Google OAuth credentials (for login)

## Install Dependencies

```bash
npm install
```

## Create .env.local

Create a file named `.env.local` in the repo root with these variables:

```bash
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
JWT_SECRET=replace_with_a_long_random_string

# MongoDB
MONGODB_URI=mongodb+srv://USER:PASSWORD@HOST/DB?retryWrites=true&w=majority

# Google OAuth (optional if you do not use Google login)
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Ollama (local dev)
# If you run Ollama locally, you can leave this unset.
# If you run Ollama on another machine, set the base URL.
# Example: http://localhost:11434 or http://192.168.1.10:11434
# OLLAMA_BASE_URL=http://localhost:11434

# Optional: override the model name used by the chatbot
# OLLAMA_MODEL=mistral
```

## Start MongoDB

If you use MongoDB Atlas, make sure the cluster is running and the URI is correct.

If you use a local MongoDB server, ensure it is running and update `MONGODB_URI` accordingly.

## Install and Run Ollama

1) Install Ollama:

```bash
# Windows: download installer from https://ollama.com
# macOS:
#   brew install ollama
# Linux:
#   curl -fsSL https://ollama.com/install.sh | sh
```

2) Start the Ollama service:

```bash
ollama serve
```

3) Pull the model used by the app:

```bash
ollama pull mistral
```

## Run the App

```bash
npm run dev
```

Open http://localhost:3000

## Notes

- If Google login is not needed, you can omit the Google OAuth variables.
- If Ollama is not running, chatbot requests will fail.
- For team members, share only non-secret defaults. Each developer should use their own `.env.local`.
