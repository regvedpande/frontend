# Gemini Tutor | React Client

**React · Framer Motion · Create React App**

A conversational tutor interface that submits questions to a separate HTTP API. The client presents conversation history, a loading state, keyboard-accessible controls and safe connectivity feedback.

## Run locally

```bash
git clone https://github.com/regvedpande/frontend.git
cd frontend
npm ci
npm start
```

The client requires a backend that accepts a POST body of `{"question":"..."}` and returns `{"answer":"..."}`. Copy [.env.example](.env.example) to `.env.local` and set the endpoint if it differs from the default.

## Source

- [Chat orchestration](src/components/ChatWindow.js)
- [Question form](src/components/InputForm.js)
- [Message rendering](src/components/MessageBubble.js)
- [Responsive styles](src/styles.css)

The separate tutor service is not included here. AI responses should be verified before relying on them.

[Back to engineering portfolio](https://github.com/regvedpande)
