# Codex

**An interactive coding education platform for learning programming through lessons, quizzes, and practice.**

Codex is a web-based learning project designed to help beginners explore programming concepts in a structured and engaging way. It includes lesson content, interactive questions, learning progress features, and a simple coding interface.

## Features

- **Programming lessons** — learning content for HTML, CSS, JavaScript, and introductory Python.
- **Interactive quizzes** — multiple-choice, fill-in-the-blank, true/false, and code-order questions.
- **Learning progress** — XP, levels, streaks, and achievement badges in the learning experience.
- **User model** — a Mongoose model with password-hashing support.
- **Web interface** — built with HTML, CSS, and JavaScript.
- **Node.js backend** — Express server and API route structure.

> **Project status:** Codex is a work in progress. Some backend, database, authentication, and coding-execution features may need further integration and testing.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express |
| Database layer | MongoDB, Mongoose |
| Authentication utilities | bcryptjs, JSON Web Token |
| Development tools | npm, Git, GitHub |

## Project Structure

```text
codex/
├── backend/
│   ├── Controllers/
│   ├── routes/
│   └── server.js
├── index.html
├── style.css
├── script.js
├── lessons.js
├── compiler.html
├── compiler.js
├── db.js
├── User.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (which includes npm)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/totendrahiremath/codex.git
cd codex
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the backend server

```bash
npm start
```

The server is configured to start at:

```text
http://localhost:3000
```

Open that address in your browser to access the web interface.

For development with automatic restarts, use:

```bash
npm run dev
```

## Important Security Note

The current `/run` endpoint in the backend executes submitted C code using a system compiler. It is **not sandboxed**. Do not expose this endpoint to the public internet or use it with untrusted code until it has been replaced with a properly isolated execution environment with strict time, memory, and permission limits.

## Future Improvements

- Complete and test server-side registration and login.
- Connect user data and learning progress to MongoDB.
- Improve the coding practice experience and language support.
- Add automated tests and a CI workflow with GitHub Actions.
- Deploy the application only after security and configuration checks.

## Contributing

Suggestions and improvements are welcome. If you find a bug or have an idea, open a GitHub issue to discuss it.

## Author

**Totendra Hiremath**

- GitHub: [@totendrahiremath](https://github.com/totendrahiremath)

---

*Built as a learning project to explore web development, backend programming, and interactive coding education.*
