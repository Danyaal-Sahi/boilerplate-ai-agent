# AI Chat Agent Boilerplate

A simple AI-powered chat agent built with Python/Flask backend and vanilla HTML/CSS/JS frontend, integrated with OpenAI's GPT API.

## Features

- 💬 Real-time chat interface
- 🤖 GPT-4 powered responses
- 🔄 Conversation history management
- 🎨 Modern, responsive UI
- 🧹 Clear conversation functionality
- 📱 Mobile-friendly design

## Prerequisites

- Python 3.8 or higher
- OpenAI API key

## Setup Instructions

### 1. Install Dependencies

\`\`\`bash
pip install -r requirements.txt
\`\`\`

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

\`\`\`bash
cp .env.example .env
\`\`\`

Edit `.env` and add your OpenAI API key:

\`\`\`
OPENAI_API_KEY=sk-your-actual-api-key-here
\`\`\`

### 3. Run the Application

\`\`\`bash
python scripts/app.py
\`\`\`

The application will start on `http://localhost:5000`

## Project Structure

\`\`\`
.
├── scripts/
│   └── app.py              # Flask backend server
├── templates/
│   └── index.html          # Main HTML template
├── static/
│   ├── styles.css          # Styling
│   └── script.js           # Frontend JavaScript
├── requirements.txt        # Python dependencies
├── .env.example           # Example environment variables
└── README.md              # This file
\`\`\`

## API Endpoints

### POST `/api/chat`
Send a message to the AI agent.

**Request Body:**
\`\`\`json
{
  "message": "Your message here",
  "session_id": "optional_session_id"
}
\`\`\`

**Response:**
\`\`\`json
{
  "message": "AI response",
  "session_id": "session_id"
}
\`\`\`

### POST `/api/clear`
Clear conversation history for a session.

**Request Body:**
\`\`\`json
{
  "session_id": "session_id"
}
\`\`\`

## Customization

### Change AI Model
Edit `scripts/app.py` and modify the model parameter:
\`\`\`python
response = client.chat.completions.create(
    model='gpt-4o',  # Change to gpt-4, gpt-3.5-turbo, etc.
    # ...
)
\`\`\`

### Modify System Prompt
Update the system message in `scripts/app.py`:
\`\`\`python
{'role': 'system', 'content': 'Your custom system prompt here'}
\`\`\`

### Customize Styling
Edit `static/styles.css` to change colors, fonts, and layout.

## Production Considerations

- Replace in-memory conversation storage with a database (Redis, PostgreSQL, etc.)
- Add user authentication and authorization
- Implement rate limiting
- Use environment-specific configurations
- Add error logging and monitoring
- Deploy with a production WSGI server (gunicorn, uWSGI)

## License

MIT
