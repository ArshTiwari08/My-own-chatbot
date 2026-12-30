# VisionChat

MERN chatbot using the OpenAI Responses API. Needs Node 20.6+. MongoDB is optional.

## Run locally
Terminal 1:

    cd server
    npm install
    cp .env.example .env     # Windows: copy .env.example .env
    # edit .env and add your OPENAI_API_KEY
    npm run dev

Terminal 2:

    cd client
    npm install
    npm run dev

Open http://localhost:5173

## API
- POST /api/chat  `{"message":"Hello"}` returns `{"reply":"..."}` (optional: sessionId, history)
- GET /api/chat/:sessionId returns `{"messages":[...]}`

## Deploy (one Node service)
- Build: `cd client && npm install && npm run build && cd ../server && npm install`
- Start: `cd server && npm start`
- Set OPENAI_API_KEY, OPENAI_MODEL, MONGODB_URI (e.g. MongoDB Atlas) in the host's settings.

## Before going public
There is no login. The rate limit is per IP only, so set a spending limit in your OpenAI account.
Anyone who has a session ID can read that chat.
