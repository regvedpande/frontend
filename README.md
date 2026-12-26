![Gemini Tutor — CONVERSATIONAL WEB CLIENT](docs/portfolio/cover.svg)

# Gemini Tutor | React Client

[![CI checks](https://github.com/regvedpande/frontend/actions/workflows/ci-checks.yml/badge.svg)](https://github.com/regvedpande/frontend/actions/workflows/ci-checks.yml)

`React` &nbsp; `Framer Motion` &nbsp; `Create React App`

A conversational tutor interface that submits questions to a separate HTTP API. The client presents conversation history, a loading state, keyboard-accessible controls and safe connectivity feedback.

[Run locally](#run-locally) · [Source](#source) · [Portfolio](https://github.com/regvedpande)

---

## At a glance

| Web client | What to explore |
| :--- | :--- |
| **Conversation history** | Configurable API |
| **Request feedback** | See the implementation and project-specific notes below. |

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

---

<sub>Regved Pande · [Engineering portfolio](https://github.com/regvedpande)</sub>
