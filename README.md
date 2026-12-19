![Legal Compliance Assistant — AI-assisted startup compliance exploration](.github/readme-banner.svg)

![Next.js](https://img.shields.io/badge/Next.js-24292F?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-0891B2?style=for-the-badge&logo=react&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-178344?style=for-the-badge&logo=mongodb&logoColor=white)
![AI](https://img.shields.io/badge/AI-9333EA?style=for-the-badge)

# Legal Compliance Assistant for Startups

An educational AI-assisted web application exploring compliance-related questions for startups. The repository includes a chatbot interface, API routes and document-upload functionality.

## Technology and code

| Area | Repository technology |
| --- | --- |
| Web application | Next.js, React, TypeScript |
| UI | Tailwind CSS and Radix UI components |
| AI integration | API routes and OpenAI SDK dependency |
| Data | MongoDB driver dependency |
| Chat | [Chatbot page](src/app/user/chatbot/page.tsx) · [Chat components](src/components/chatbot/) |
| API | [Legal bot route](src/app/api/legalbot/route.ts) · [Upload route](src/app/api/legalbot/upload/route.ts) |

## Local development

```bash
npm install
npm run dev
```

Configure the application's required database and API environment variables locally. Never commit real API keys or account credentials. The code and configuration should be reviewed before deployment.

> This project is for learning and general information. It does not provide legal advice, and generated answers should not be treated as authoritative compliance guidance. Consult a qualified professional for legal decisions.
