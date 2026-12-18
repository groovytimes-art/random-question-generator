# Random Question Generator

A small static site (HTML/CSS/JS) that displays a random question from a JSON question bank.

**Live site:** https://groovytimes-art.github.io/random-question-generator/

## How to view

The page loads its questions from `questions.json`, which browsers only allow when the
site is served over the web. Opening `index.html` directly from your computer shows
5 sample questions and a note saying so.

- **Online:** open the live site above.
- **Locally, with VS Code:** install the Live Server extension, right-click `index.html`, and choose **Open with Live Server**.
- **Locally, with Python:** from this folder, run `python3 -m http.server` and open http://localhost:8000.

## Using it

- Click **Click for Question**, or press **Space** or **N**, to get another question.
- Every question is shown once, in random order, before any question repeats.

## Editing questions

Edit `questions.json` and commit. Each entry looks like:

```json
{ "question": "Would you rather time travel to the past or future?" }
```

## Files

- `index.html`: the whole page, including its styles and the script that loads `questions.json` and picks questions
- `questions.json`: the question bank
- `duck.webp`: the duck animation (`duck.gif` is the fallback for older browsers)
- `README.md`: this file

## License

CC0 / public domain
