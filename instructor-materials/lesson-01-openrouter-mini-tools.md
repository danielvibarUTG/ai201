# Lesson 01 - OpenRouter Mini AI Tools

## Time

60 minutes

## Student Goal

By the end of class, students can say:

"I can explain how a website sends a message to an AI and shows the answer on the page."

## Big Idea

An AI web app has four main steps:

1. The user types something.
2. JavaScript reads what the user typed.
3. JavaScript sends that text to an API.
4. The website shows the AI's answer.

## Instructor Prep

- Open `index.html` in a browser.
- Paste a limited OpenRouter classroom key.
- Test all three tools before students arrive.
- Keep the finished files open as a reference.

## Vocabulary

- **HTML**: the page parts, like headings, boxes, and buttons.
- **CSS**: the page style, like colors and spacing.
- **JavaScript**: the page behavior, like what happens after a click.
- **API**: a way for one app to ask another app for information.
- **Prompt**: the instruction we give to the AI.
- **JSON**: a data format JavaScript can send and read.

## Lesson Flow

### 1. Warm-Up - 5 minutes

Ask:

"If your website could ask an AI for help, what would you want it to make?"

Expected answers:

- jokes
- images
- study questions
- emojis
- stories

Connect their answers to today's app: one page with three small AI tools.

### 2. Demo - 5 minutes

Show the finished AI102 app.

Demo in this order:

1. Emoji Translator
2. ASCII Image Generator
3. Mini Quiz Maker

Keep the demo short. Students should see the destination, then start building.

### 3. Code Reading - 10 minutes

Open `index.html`.

Point out:

- every tool has a text box
- every tool has a button
- every tool has an output area

Then open `script.js`.

Point out:

- `querySelector` finds page parts
- `addEventListener` waits for clicks
- `askAI` sends the API request
- `textContent` changes what the page says

### 4. Build Checkpoint - 20 minutes

Students make sure they can:

- save an API key
- type into one text box
- click one button
- see an AI response

Instructor script:

"The browser does not magically know what we typed. JavaScript has to find the text box,
read its value, send it to the AI, wait for the answer, and place the answer into the page."

### 5. Prompt Design - 10 minutes

Show this example:

```js
"Turn the user's sentence into emojis only. Do not explain."
```

Ask students what might happen if we remove:

```js
"Do not explain."
```

Then let students customize one prompt.

Safe examples:

- Make the quiz easier.
- Make the quiz about science.
- Make the emoji answer shorter.
- Make the ASCII art smaller.

### 6. Wrap-Up - 10 minutes

Students answer:

1. What does HTML do?
2. What does JavaScript do?
3. What is an API?
4. What is a prompt?

End with one sentence:

"Today we built a website that can send instructions to an AI and show the answer."

## Common Bugs

- **Nothing happens after clicking.**
  Check the browser console and make sure the script file is loaded.

- **API key error.**
  Make sure the key was pasted and saved correctly.

- **CORS or network error.**
  Try using a local dev server or test from the deployed GitHub Pages URL.

- **AI gives too much explanation.**
  Make the system prompt more specific.

## Extension Challenge

Add a fourth tool called "Kind Compliment Maker" that gives a positive message based on
something the user is proud of.

