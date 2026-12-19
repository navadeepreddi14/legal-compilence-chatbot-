# Startup compliance assistant

A Next.js application for exploring startup compliance questions. The interface brings together chat history, document input and model-generated responses.

## Source map

- [Chat page](src/app/page.tsx) manages conversation state.
- [Input component](src/components/chatbot/ChatInput.tsx) handles messages and attachments.
- [Chat route](src/app/api/legalbot/route.ts) connects to Ollama.
- [Upload route](src/app/api/legalbot/upload/route.ts) handles document input.

## Run a development copy

1. Install Node.js and npm, then run `npm ci`.
2. Start a local Ollama server and install the model you intend to use. Set `OLLAMA_BASE_URL` in `.env.local` to its base URL, for example `http://localhost:11434`. Set `OLLAMA_MODEL` to the installed model name. The route defaults to `mistral`.
3. Start a local MongoDB instance. Add `MONGODB_URI=mongodb://127.0.0.1:27017/chat_dev` to `.env.local`. The [database module](src/lib/mongodb.ts) reads it during the build. Use an isolated development database and configure authentication separately.
4. Run `npm run dev` and open the local address it prints. Check a sample question and verify the error state with the model offline.
5. Run `npm run lint` and `npm run build` before deployment.

## Data handling

Use fictional examples and redacted documents. Check the model destination before sending any text. Generated responses can contain errors. Verify jurisdiction and current requirements with qualified counsel before acting.
