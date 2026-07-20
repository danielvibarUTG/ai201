# AI102 Student Handout - Lesson 01

## Today We Are Building

A mini website with three AI tools:

1. Emoji Translator
2. ASCII Image Generator
3. Mini Quiz Maker

## The Main Idea

Our website follows this path:

User types -> button click -> JavaScript reads text -> AI answers -> page updates

## Key Words

- **HTML** makes the page parts.
- **CSS** makes the page look better.
- **JavaScript** makes the page react.
- **API** lets our website talk to another app.
- **Prompt** means the instruction we give the AI.

## Code To Notice

This finds a button on the page:

```js
const emojiButton = document.querySelector("#emojiButton");
```

This waits for a click:

```js
emojiButton.addEventListener("click", async function () {
  emojiOutput.textContent = "Thinking...";
});
```

This changes the page text:

```js
emojiOutput.textContent = answer;
```

## Checkpoint

Before the end of class, make sure:

- your page opens
- your API key is saved
- one button can call the AI
- the answer appears on the page

## Challenge

Change one prompt and test how the AI answer changes.

Example:

```js
"Make a short quiz for a 12 year old."
```

Try changing it to:

```js
"Make a funny short quiz for a 12 year old."
```

