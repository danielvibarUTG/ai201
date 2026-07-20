// This is the OpenRouter website address for chat-style AI requests.
const apiUrl = "https://openrouter.ai/api/v1/chat/completions";

// This is the model our app asks OpenRouter to use.
const modelName = "openai/gpt-4o-mini";

// These variables connect JavaScript to our HTML elements.
const apiKeyInput = document.querySelector("#apiKey");
const saveKeyButton = document.querySelector("#saveKeyButton");

const emojiInput = document.querySelector("#emojiInput");
const emojiButton = document.querySelector("#emojiButton");
const emojiOutput = document.querySelector("#emojiOutput");

const asciiInput = document.querySelector("#asciiInput");
const asciiButton = document.querySelector("#asciiButton");
const asciiOutput = document.querySelector("#asciiOutput");

const quizInput = document.querySelector("#quizInput");
const quizButton = document.querySelector("#quizButton");
const quizOutput = document.querySelector("#quizOutput");

// localStorage saves small pieces of text in this browser.
apiKeyInput.value = localStorage.getItem("openrouterKey") || "";

// When the user clicks this button, save the API key.
saveKeyButton.addEventListener("click", function () {
  localStorage.setItem("openrouterKey", apiKeyInput.value);
  alert("Saved! This browser will remember the key.");
});

// This function sends one question to the AI and gives back one answer.
async function askAI(systemMessage, userMessage) {
  const apiKey = apiKeyInput.value.trim();

  if (apiKey === "") {
    return "Please paste your OpenRouter API key first.";
  }

  // The body is the information we send to OpenRouter.
  const requestBody = {
    model: modelName,
    messages: [
      { role: "system", content: systemMessage },
      { role: "user", content: userMessage }
    ]
  };

  // fetch is JavaScript's way to call an API on the internet.
  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + apiKey,
      "Content-Type": "application/json",
      "HTTP-Referer": location.href,
      "X-OpenRouter-Title": "AI201 Mini AI Tools"
    },
    body: JSON.stringify(requestBody)
  });

  // If something goes wrong, show a helpful message.
  if (!response.ok) {
    return "API error: " + response.status + " " + response.statusText;
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

// Tool 1: turn a sentence into emojis.
emojiButton.addEventListener("click", async function () {
  emojiOutput.textContent = "Thinking...";

  const answer = await askAI(
    "Turn the user's sentence into emojis only. Do not explain.",
    emojiInput.value
  );

  emojiOutput.textContent = answer;
});

// Tool 2: draw a picture using keyboard characters.
asciiButton.addEventListener("click", async function () {
  asciiOutput.textContent = "Drawing...";

  const answer = await askAI(
    "Create ASCII art about the user's idea. Keep it about 64 characters wide and 64 lines tall. Use only plain text characters.",
    asciiInput.value
  );

  asciiOutput.textContent = answer;
});

// Tool 3: make a parent-friendly study quiz.
quizButton.addEventListener("click", async function () {
  quizOutput.textContent = "Making quiz...";

  const answer = await askAI(
    "Make a short quiz for a 12 year old. Include 5 questions and an answer key. Keep it clear and friendly.",
    quizInput.value
  );

  quizOutput.textContent = answer;
});
