# AI102 Beginner AI Web Tools

A tiny beginner web app for UTG Academy AI102 students.

The project uses:

- HTML for page structure
- CSS for simple styling
- JavaScript for button clicks and API calls
- OpenRouter for AI model access

## Website Sections

- AI tool workspace
- lesson sequence
- instructor resources
- parent-facing course summary

## Student Tools

1. Emoji Translator
2. ASCII Image Generator
3. Mini Quiz Maker

The Mini Quiz Maker is included because it is useful, easy to understand, and
impressive for parents: students can instantly make a study quiz from any school
topic.

## How To Run

Open `index.html` in a browser, or host the repo with GitHub Pages.

Paste an OpenRouter API key into the settings box, then click **Save Key On This Computer**.

The app is static, so it does not need a custom backend or build step.

## API Key Safety

This is a teaching project, so the API key is used directly in the browser.
That is simple for students, but it is not secure for a public website.

For class demos, use a limited OpenRouter key with a small spending limit.
For a real public website, use a backend server so the key stays hidden.

## Instructor Materials

Instructor materials are in `instructor-materials/`.

The first course-material pass includes:

- course overview
- reusable lesson template
- Lesson 01 instructor guide
- Lesson 01 student handout
- Lesson 01 HyperFrames-style video storyboard
- Lesson 01 parent summary
- reusable course-material pipeline

## OpenRouter API

This app calls:

`https://openrouter.ai/api/v1/chat/completions`

OpenRouter uses bearer token authentication:

`Authorization: Bearer YOUR_API_KEY`
