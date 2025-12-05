// Generate a unique session ID for this browser session
const sessionId = "session_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9)

const chatForm = document.getElementById("chatForm")
const messageInput = document.getElementById("messageInput")
const chatMessages = document.getElementById("chatMessages")
const sendBtn = document.getElementById("sendBtn")
const clearBtn = document.getElementById("clearBtn")

// Add message to chat
function addMessage(content, isUser = false) {
  const messageDiv = document.createElement("div")
  messageDiv.className = `message ${isUser ? "user" : "assistant"}`

  const messageContent = document.createElement("div")
  messageContent.className = "message-content"

  const label = document.createElement("strong")
  label.textContent = isUser ? "You:" : "AI Assistant:"

  const text = document.createElement("p")
  text.textContent = content

  messageContent.appendChild(label)
  messageContent.appendChild(text)
  messageDiv.appendChild(messageContent)

  chatMessages.appendChild(messageDiv)

  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight
}

// Show typing indicator
function showTypingIndicator() {
  const typingDiv = document.createElement("div")
  typingDiv.className = "message assistant"
  typingDiv.id = "typingIndicator"

  const typingContent = document.createElement("div")
  typingContent.className = "message-content"

  const typingIndicator = document.createElement("div")
  typingIndicator.className = "typing-indicator"
  typingIndicator.innerHTML = "<span></span><span></span><span></span>"

  typingContent.appendChild(typingIndicator)
  typingDiv.appendChild(typingContent)
  chatMessages.appendChild(typingDiv)

  chatMessages.scrollTop = chatMessages.scrollHeight
}

// Remove typing indicator
function removeTypingIndicator() {
  const typingIndicator = document.getElementById("typingIndicator")
  if (typingIndicator) {
    typingIndicator.remove()
  }
}

// Send message to backend
async function sendMessage(message) {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: message,
        session_id: sessionId,
      }),
    })

    const data = await response.json()

    if (response.ok) {
      removeTypingIndicator()
      addMessage(data.message, false)
    } else {
      removeTypingIndicator()
      addMessage("Error: " + (data.error || "Something went wrong"), false)
    }
  } catch (error) {
    removeTypingIndicator()
    addMessage("Error: Failed to connect to server", false)
    console.error("Error:", error)
  } finally {
    sendBtn.disabled = false
    messageInput.disabled = false
    messageInput.focus()
  }
}

// Handle form submission
chatForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  const message = messageInput.value.trim()
  if (!message) return

  // Add user message to chat
  addMessage(message, true)

  // Clear input
  messageInput.value = ""

  // Disable input while processing
  sendBtn.disabled = true
  messageInput.disabled = true

  // Show typing indicator
  showTypingIndicator()

  // Send message to backend
  await sendMessage(message)
})

// Handle clear button
clearBtn.addEventListener("click", async () => {
  if (!confirm("Are you sure you want to clear the conversation?")) {
    return
  }

  try {
    await fetch("/api/clear", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        session_id: sessionId,
      }),
    })

    // Clear messages (keep the initial greeting)
    chatMessages.innerHTML = `
            <div class="message assistant">
                <div class="message-content">
                    <strong>AI Assistant:</strong>
                    <p>Hello! I'm your AI assistant. How can I help you today?</p>
                </div>
            </div>
        `
  } catch (error) {
    console.error("Error clearing conversation:", error)
  }
})

// Auto-focus on input
messageInput.focus()
