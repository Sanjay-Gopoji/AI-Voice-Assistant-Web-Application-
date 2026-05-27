# AI Voice Assistant

A browser-based AI voice assistant built using HTML, Tailwind CSS, JavaScript, Node.js, and Express. The assistant listens for wake words, accepts voice commands, generates AI responses, fetches news, and responds using text-to-speech.

## Features

* Wake word detection (`Nova`)
* Speech recognition using Web Speech API
* AI-powered responses using OpenRouter API
* News headlines using News API
* Text-to-speech responses
* Dark/Light mode
* Responsive UI with Tailwind CSS

## Tech Stack

* HTML
* Tailwind CSS
* JavaScript
* Node.js
* Express.js
* OpenRouter API
* News API

## Project Structure

```bash id="mh6xwl"
project-folder/
│
├── index.html
├── server.js
├── package.json
├── package-lock.json
├── .env
├── .gitignore
```

## Installation

### 1. Clone the Repository

```bash id="1cwh04"
git clone <your-repo-link>
cd <project-folder>
```

### 2. Install Dependencies

```bash id="zwzjlwm"
npm install
```

### 3. Create `.env`

```env id="v2sx87"
OPENROUTER_API_KEY=your_openrouter_api_key
NEWS_API_KEY=your_news_api_key
```

## Run the Project

### Start Backend Server

```bash id="r8w1ra"
node server.js
```

You should see:

```bash id="4j98k9"
Server running on port 3000
```

### Start Frontend

Open `index.html` using:

* VS Code Live Server
* or any local server

## Usage

1. Open the application in the browser
2. Allow microphone permissions
3. Click the microphone button
4. Say the wake word:

```bash id="5z2s49"
Nova
```

5. Give a command

Example:

```bash id="oc4d5u"
What's the latest news?
```

## .gitignore

```gitignore id="ax8m91"
node_modules
.env
```

## Future Improvements

* Multilingual support
* Weather integration
* Better conversational memory
* Mobile/Desktop app support

