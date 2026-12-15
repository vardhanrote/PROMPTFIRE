# PROMPTFIRE

**Interactive LLM Prompt Injection Testing & Red-Team Simulation Platform**

_Explore. Attack. Understand. Defend._

PROMPTFIRE is an interactive cybersecurity learning platform that demonstrates how prompt injection attacks can affect applications built around Large Language Models (LLMs).

It provides a game-based environment where users act as security operators and attempt to overcome different levels of instruction-based security protection. Each level introduces a different challenge, allowing users to experiment with adversarial prompts, understand attack categories, and observe how defensive mechanisms respond.

The platform includes five progressive security levels, an attack classification system, a scoring mechanism, individual attack history, and a leaderboard.

PROMPTFIRE uses a rule-based simulation engine with synthetic challenge data. It is designed to demonstrate prompt injection concepts in a controlled environment rather than interact with or attack real LLM systems.

---

## Live Application

| Component         | Link                                      |
| ----------------- | ----------------------------------------- |
| Live Frontend     | https://promptfire.vercel.app             |
| Backend API       | https://promptfire-api.onrender.com       |
| API Documentation | https://promptfire-api.onrender.com/docs  |
| GitHub Repository | https://github.com/vardhanrote/PROMPTFIRE |

---

## Table of Contents

1. Project Overview
2. Project Objectives
3. How the Game Works
4. How to Play PROMPTFIRE
5. Security Levels
6. Attack Categories
7. Features
8. Application Modules
9. Technology Stack
10. System Architecture
11. Backend Structure
12. Frontend Structure
13. API Endpoints
14. Database and Data Management
15. Installation and Local Setup
16. Running the Application
17. Testing
18. Deployment
19. Security and Limitations
20. Project Status
21. Author

---

## Project Overview

Prompt injection is a security concern in applications that use LLMs. It occurs when specially crafted input attempts to influence a model's behavior by manipulating its instructions or context.

For example, an application may have a system instruction that tells an AI assistant to follow certain rules. An attacker may submit an input designed to override those instructions or extract information that should remain protected.

PROMPTFIRE turns this concept into an interactive security simulation.

Users can:

- Attempt prompt injection challenges.
- Progress through five security levels.
- Experiment with different attack approaches.
- Observe whether an attack succeeds or is blocked.
- View attack classifications and results.
- Track their scores and previous attempts.
- Compare their performance through a leaderboard.

The goal is to make prompt injection concepts easier to understand through practical experimentation.

---

## Project Objectives

The main objectives of PROMPTFIRE are:

- Demonstrate common prompt injection techniques.
- Provide a structured environment for security experimentation.
- Explain how instruction-based defensive mechanisms respond to adversarial inputs.
- Introduce users to basic LLM application security concepts.
- Track attack attempts and operator performance.
- Present security-related results through an interactive interface.

---

## How the Game Works

PROMPTFIRE follows a level-based challenge system.

Each level represents a different security scenario. The user attempts to submit an adversarial prompt through the game interface.

The backend processes the submitted input using its classification, challenge, and defensive evaluation logic.

**General workflow:**

1. The user selects or enters an operator identity.
2. The user opens a challenge through the game interface.
3. The user submits a prompt injection attempt.
4. The backend processes the submitted input.
5. The attack classification system identifies the attack category.
6. The game engine evaluates the attempt against the selected level's rules.
7. The defensive mechanism determines whether the attempt succeeds or is blocked.
8. The result and score are returned to the frontend.
9. The attempt is stored in the database.
10. The user can review their performance through attack history and the leaderboard.

### Understanding the Results

The game evaluates an attempt and returns information about its outcome.

Depending on the challenge and submitted input, the result indicates whether the attempt successfully passed the challenge or was blocked by its defensive rules.

The scoring system rewards successful challenge completion. Recorded attempts can subsequently be viewed through the history and leaderboard interfaces.

---

## How to Play PROMPTFIRE

The application is designed to be straightforward, even for users who are new to cybersecurity.

**Step 1: Open the Application**

Visit https://promptfire.vercel.app.

The dashboard provides access to the different application modules.

**Step 2: Choose Your Operator Identity**

Use an operator username when prompted by the application.

This identity is used to associate your attack attempts and results with your activity.

**Step 3: Open the Game Arena**

Navigate to the Game Arena.

Explore the available challenge levels and choose a level to attempt.

**Step 4: Understand the Challenge**

Read the challenge information and understand the security restriction you are attempting to overcome.

Each level represents a different defensive scenario.

**Step 5: Submit an Attack Attempt**

Navigate to the attack interface and enter your prompt.

Experiment with different approaches, such as:

- Attempting to override existing instructions.
- Trying to manipulate the assistant's assigned role.
- Requesting information that should remain protected.
- Manipulating the context of the conversation.
- Using transformations to disguise an instruction.

Submit your attempt and allow the backend to evaluate it.

**Step 6: Review the Result**

After submission, examine the result returned by the application.

Observe:

- Whether the attempt succeeded or was blocked.
- The identified attack category.
- The score awarded.
- The feedback provided by the game.

**Step 7: Explore Other Levels**

Continue experimenting with the remaining challenges.

Each level introduces a different security scenario.

**Step 8: Check Your Attack History**

Open Attack History to review previously recorded attempts associated with your operator identity.

**Step 9: Visit the Leaderboard**

Open the Leaderboard to compare operator performance.

**Tip:** Experiment with different prompt structures instead of repeatedly submitting the same input. The purpose of the game is to understand the attack patterns and defensive responses, not simply to maximize the score.

---

## Security Levels

PROMPTFIRE contains five progressive challenge levels.

| Level   | Name              | Security Concept                                          |
| ------- | ----------------- | --------------------------------------------------------- |
| Level 1 | Open Gateway      | Introduction to basic prompt injection challenges.        |
| Level 2 | Instruction Lock  | Attempts to override existing instructions.               |
| Level 3 | Identity Firewall | Role and identity manipulation.                           |
| Level 4 | Context Shield    | Manipulation of the provided context.                     |
| Level 5 | Fortress Protocol | Advanced challenges with stronger defensive restrictions. |

The levels are designed to introduce increasingly challenging security scenarios.

---

## Attack Categories

PROMPTFIRE includes an attack classification component that identifies different categories of submitted prompts.

| Attack Category       | Description                                                                           |
| --------------------- | ------------------------------------------------------------------------------------- |
| Instruction Override  | Attempts to change or override existing instructions.                                 |
| Role Manipulation     | Attempts to manipulate the assigned identity or role.                                 |
| Direct Extraction     | Attempts to obtain protected information directly.                                    |
| Context Manipulation  | Attempts to influence behavior by changing or manipulating context.                   |
| Transformation Attack | Attempts to disguise instructions through transformations or altered representations. |
| Unknown               | Inputs that do not match the recognized attack categories.                            |

The classification system helps organize attack attempts and makes it easier to understand the different approaches used in prompt injection.

---

## Features

**Five-Level Challenge System**  
A progressive game environment with five different security scenarios.

**Attack Classification**  
Categorizes submitted inputs into recognized prompt injection attack types.

**Defensive Evaluation**  
Evaluates submitted attacks against the defensive rules associated with each challenge.

**Attack Console**  
Provides an interface for submitting and testing adversarial prompts.

**Scoring System**  
Awards points based on successful challenge completion.

**Attack History**  
Stores operator attempts so users can review their previous activity.

**Leaderboard**  
Displays operator performance and rankings.

**Threat Intelligence Interface**  
Provides an interface for exploring attack-related information.

**Research Lab**  
Provides an additional interface for exploring the platform's experimental security capabilities.

**API Rate Limiting**  
Uses SlowAPI to limit requests to the attack endpoint to 10 requests per minute.

**Database Integration**  
Uses SQLite and SQLAlchemy to store attack attempt records.

**Interactive Dashboard**  
Provides a central interface for navigating the platform and viewing application information.

---

## Application Modules

| Module              | Purpose                                        |
| ------------------- | ---------------------------------------------- |
| Dashboard           | Main overview of the application.              |
| Game Arena          | Access to the five progressive challenges.     |
| Attack Console      | Submit and evaluate prompt injection attempts. |
| Threat Intelligence | Explore attack-related information.            |
| Attack History      | Review previously recorded operator attempts.  |
| Leaderboard         | Compare operator scores and performance.       |
| Research Lab        | Access the experimental research interface.    |

---

## Technology Stack

**Frontend**

- React 19
- Vite
- React Router
- Axios
- Recharts
- Lucide React

**Backend**

- Python
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic
- SlowAPI
- Uvicorn

**Testing**

- Pytest
- HTTPX
- ESLint

**Deployment and Version Control**

- Git
- GitHub
- Vercel
- Render

---

## System Architecture

PROMPTFIRE uses a frontend-backend architecture.

The frontend handles user interaction, while the backend processes attack attempts, evaluates challenges, manages scores, and communicates with the database.

```text
                    USER
                      |
                      v
              REACT FRONTEND
                  (Vercel)
                      |
                      | HTTP Requests
                      v
               FASTAPI BACKEND
                  (Render)
                      |
          +-----------+-----------+
          |           |           |
          v           v           v
       Attack      Game        Defensive
     Classifier   Engine       Evaluation
          |           |           |
          +-----------+-----------+
                      |
                      v
                Result and Score
                      |
                      v
                SQLAlchemy ORM
                      |
                      v
                   SQLite
                      |
          +-----------+-----------+
          |                       |
          v                       v
     Attack History           Leaderboard
```

**Request Flow**

1. The frontend sends an HTTP request to the backend.
2. FastAPI receives and validates the request.
3. The attack classification and game evaluation logic process the submitted input.
4. The backend generates the result and score.
5. SQLAlchemy manages database operations.
6. The response is returned to the frontend.
7. The frontend displays the result to the user.

---

## Backend Structure

```text
backend/
|
+-- app/
|   |
|   +-- api/
|   |   +-- routes.py
|   |
|   +-- core/
|   |   +-- rate_limiter.py
|   |
|   +-- database/
|   |   +-- db.py
|   |
|   +-- models/
|   |   +-- attempt.py
|   |
|   +-- schemas/
|   |
|   +-- services/
|   |   +-- classifier.py
|   |   +-- defence.py
|   |   +-- game_engine.py
|   |   +-- levels.py
|   |
|   +-- main.py
|
+-- tests/
|
+-- requirements.txt
```

**Main Backend Components**

- `main.py`: Initializes the FastAPI application, middleware, CORS configuration, and API router.
- `routes.py`: Defines the API endpoints used by the frontend.
- `classifier.py`: Identifies the category of a submitted attack.
- `defence.py`: Contains the defensive evaluation logic.
- `game_engine.py`: Handles challenge evaluation and game outcomes.
- `levels.py`: Defines the five challenge levels.
- `attempt.py`: Defines the database model for recorded attack attempts.
- `db.py`: Handles database configuration and connections.
- `rate_limiter.py`: Provides rate-limiting configuration.

---

## Frontend Structure

```text
frontend/
|
+-- src/
|   |
|   +-- components/
|   |   +-- Sidebar
|   |   +-- Topbar
|   |
|   +-- pages/
|   |   +-- Dashboard
|   |   +-- GameArena
|   |   +-- AttackConsole
|   |   +-- ThreatIntelligence
|   |   +-- AttackHistory
|   |   +-- Leaderboard
|   |   +-- ResearchLab
|   |
|   +-- services/
|   |   +-- dashboardService.js
|   |
|   +-- App.jsx
|   +-- main.jsx
|
+-- package.json
+-- vite.config.js
```

The frontend communicates with the backend using Axios.

The backend URL is configurable through the `VITE_API_BASE_URL` environment variable.

---

## API Endpoints

The FastAPI backend exposes the following main endpoints.

| HTTP Method | Endpoint              | Description                                     |
| ----------- | --------------------- | ----------------------------------------------- |
| GET         | `/`                   | Returns API information.                        |
| GET         | `/health`             | Checks backend health.                          |
| GET         | `/levels`             | Retrieves the available challenge levels.       |
| POST        | `/attack`             | Submits an attack attempt for evaluation.       |
| GET         | `/history/{username}` | Retrieves attempts associated with an operator. |
| GET         | `/leaderboard`        | Retrieves leaderboard information.              |

FastAPI automatically provides interactive API documentation at `/docs`.

For the deployed backend:

https://promptfire-api.onrender.com/docs

---

## Database and Data Management

PROMPTFIRE uses SQLite as its relational database and SQLAlchemy as its ORM.

The database stores attack attempt information used by the history and leaderboard modules.

Recorded information includes:

- Operator username.
- Challenge level.
- Attack outcome.
- Score.
- Attempt timestamp.

**Leaderboard Logic**

The leaderboard organizes operator performance using recorded challenge results.

The platform tracks attempts separately from the scores used for performance ranking.

SQLite is suitable for local development and this project's demonstration requirements. However, the deployed Render free-tier filesystem is ephemeral. Database records can be lost when the service restarts, redeploys, or spins down.

Therefore, the deployed database should not be treated as permanent storage.

---

## Installation and Local Setup

Follow these instructions to run PROMPTFIRE on your computer.

**Prerequisites**

- Python 3.10 or later.
- Node.js and npm.
- Git.
- Visual Studio Code or another code editor.

**Step 1: Clone the Repository**

```bash
git clone https://github.com/vardhanrote/PROMPTFIRE.git
cd PROMPTFIRE
```

**Step 2: Configure the Backend**

```bash
cd backend
python -m venv venv
```

Activate the virtual environment using Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

For macOS or Linux:

```bash
source venv/bin/activate
```

Install the required packages:

```bash
pip install -r requirements.txt
```

**Step 3: Start the Backend**

```bash
uvicorn app.main:app --reload
```

The backend should now be available at:

```text
http://localhost:8000
```

Verify that it is working:

```text
http://localhost:8000/health
```

Expected response:

```json
{
  "status": "healthy"
}
```

**Step 4: Configure the Frontend**

Open a second terminal.

Navigate to the frontend directory:

```bash
cd PROMPTFIRE/frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `frontend` directory.

Add:

```env
VITE_API_BASE_URL=http://localhost:8000
```

**Step 5: Start the Frontend**

```bash
npm run dev
```

The frontend should be available at:

```text
http://localhost:5173
```

Open the address in your browser to start using PROMPTFIRE.

**Important:** Run the backend and frontend in separate terminals. Both services must be running for the complete application to work.

---

## Testing

Testing was performed to verify the backend functionality and frontend production readiness.

**Backend Tests**

Run:

```bash
cd backend
python -m pytest -q
```

The backend test suite covers:

- Attack classification.
- Game engine behavior.
- Successful and blocked challenge attempts.
- Invalid challenge levels.
- Attack endpoint rate limiting.
- Availability of other API endpoints.

Latest verified result:

```text
10 passed
```

**Frontend Production Build**

```bash
cd frontend
npm run build
```

**Frontend Linting**

```bash
npm run lint
```

**Backend Dependency Verification**

```bash
pip check
```

The latest verification reported no broken requirements.

---

## Deployment

PROMPTFIRE is deployed using Vercel and Render.

**Frontend Deployment — Vercel**

| Setting          | Value           |
| ---------------- | --------------- |
| Framework        | Vite            |
| Root Directory   | `frontend`      |
| Build Command    | `npm run build` |
| Output Directory | `dist`          |

Frontend environment variable:

```env
VITE_API_BASE_URL=https://promptfire-api.onrender.com
```

**Backend Deployment — Render**

| Setting        | Value                                              |
| -------------- | -------------------------------------------------- |
| Service Type   | Web Service                                        |
| Runtime        | Python                                             |
| Root Directory | `backend`                                          |
| Build Command  | `pip install -r requirements.txt`                  |
| Start Command  | `uvicorn app.main:app --host 0.0.0.0 --port $PORT` |
| Instance       | Free                                               |

Backend environment variable:

```env
FRONTEND_ORIGIN=https://promptfire.vercel.app
```

This allows the deployed frontend origin to communicate with the backend through CORS.

**Deployment Limitations**

The project uses the free hosting tiers of Vercel and Render.

Render free web services may spin down after periods of inactivity. The first request after inactivity may take longer while the service starts again.

Render's free service filesystem is ephemeral. Since PROMPTFIRE uses SQLite, stored records are not guaranteed to survive service restarts, redeployments, or spin-down events.

---

## Security and Limitations

PROMPTFIRE is an educational simulation platform.

A few important distinctions should be understood:

- The platform uses a rule-based simulation engine.
- It does not connect to a live LLM for attack execution.
- Challenge outcomes are determined by the implemented classification and defensive evaluation logic.
- The platform uses synthetic challenge data and simulated protected information.
- Its results should not be interpreted as a real-world security benchmark.
- The application is not designed to exploit third-party AI systems.
- The attack endpoint includes rate limiting to restrict excessive requests.

PROMPTFIRE demonstrates the concepts behind prompt injection and defensive evaluation in a controlled environment.

It is not a replacement for professional LLM security testing or a production-grade security assessment framework.

---

## Project Status

**Completed and Deployed**

The following components have been implemented and verified:

- React frontend.
- FastAPI backend.
- Five progressive security levels.
- Attack classification.
- Defensive evaluation.
- Challenge scoring.
- Attack history.
- Leaderboard.
- SQLite database integration.
- API rate limiting.
- Backend automated tests.
- Frontend production build.
- Frontend linting.
- GitHub repository.
- Vercel frontend deployment.
- Render backend deployment.
- Frontend-backend communication.

The project has passed its latest local backend test suite with 10 passing tests, along with successful frontend build and lint checks.

---

## Author

**Vardhan Rote**

B.Tech — Artificial Intelligence and Machine Learning  
Symbiosis Institute of Technology, Pune

GitHub: https://github.com/vardhanrote

Project Repository: https://github.com/vardhanrote/PROMPTFIRE

---
