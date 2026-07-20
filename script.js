// This website uses the OpenRouter chat completions API.
const apiUrl = "https://openrouter.ai/api/v1/chat/completions";

// querySelector finds an HTML element so JavaScript can use it.
const apiKeyInput = document.querySelector("#apiKey");
const modelInput = document.querySelector("#modelName");
const saveSettings = document.querySelector("#saveSettings");

const tabs = document.querySelectorAll(".tab");
const tools = document.querySelectorAll(".tool");

const emojiInput = document.querySelector("#emojiInput");
const emojiButton = document.querySelector("#emojiButton");
const emojiOutput = document.querySelector("#emojiOutput");

const asciiInput = document.querySelector("#asciiInput");
const asciiButton = document.querySelector("#asciiButton");
const asciiOutput = document.querySelector("#asciiOutput");

const quizInput = document.querySelector("#quizInput");
const quizButton = document.querySelector("#quizButton");
const quizOutput = document.querySelector("#quizOutput");

// localStorage remembers small text values in this browser.
apiKeyInput.value = localStorage.getItem("openrouterKey") || "";
modelInput.value = localStorage.getItem("openrouterModel") || modelInput.value;

// Save the API key and model name when the settings button is clicked.
saveSettings.addEventListener("click", function () {
  localStorage.setItem("openrouterKey", apiKeyInput.value.trim());
  localStorage.setItem("openrouterModel", modelInput.value.trim());
  alert("Settings saved for this browser.");
});

// Tabs let the page show one tool at a time.
tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    const toolName = tab.dataset.tool;

    tabs.forEach(function (button) {
      button.classList.remove("active");
    });

    tools.forEach(function (tool) {
      tool.classList.remove("active");
    });

    tab.classList.add("active");
    document.querySelector("#" + toolName + "Tool").classList.add("active");
  });
});

// This function sends a prompt to OpenRouter and returns the AI answer.
async function askAI(systemMessage, userMessage) {
  const apiKey = apiKeyInput.value.trim();
  const modelName = modelInput.value.trim();

  if (apiKey === "") {
    return "Please paste and save an OpenRouter API key first.";
  }

  if (userMessage.trim() === "") {
    return "Please type an idea first.";
  }

  const requestBody = {
    model: modelName,
    messages: [
      { role: "system", content: systemMessage },
      { role: "user", content: userMessage }
    ]
  };

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json",
        "HTTP-Referer": location.href,
        "X-OpenRouter-Title": "AI102 Beginner AI Web Tools"
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      return "API error: " + response.status + " " + response.statusText;
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    return "Network error. Check your internet connection and try again.";
  }
}

// Tool 1: Emoji Translator
emojiButton.addEventListener("click", async function () {
  emojiOutput.textContent = "Thinking...";

  const answer = await askAI(
    "Turn the user's sentence into emojis only. Do not explain.",
    emojiInput.value
  );

  emojiOutput.textContent = answer;
});

// Tool 2: ASCII Image Generator
asciiButton.addEventListener("click", async function () {
  asciiOutput.textContent = "Drawing...";

  const answer = await askAI(
    "Create ASCII art about the user's idea. Keep it around 64 characters wide. Use plain text only.",
    asciiInput.value
  );

  asciiOutput.textContent = answer;
});

// Tool 3: Mini Quiz Maker
quizButton.addEventListener("click", async function () {
  quizOutput.textContent = "Making quiz...";

  const answer = await askAI(
    "Make a short quiz for a 12 year old. Include 5 questions and an answer key.",
    quizInput.value
  );

  quizOutput.textContent = answer;
});
