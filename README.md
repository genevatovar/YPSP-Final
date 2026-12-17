# Enter My World

Flipbook website for YPSP 307 Global Filipino Literature.

## Files
- `index.html`: page structure (welcome page and book)
- `style.css`: colors, fonts, layout, page-flip animation
- `script.js`: your content, page turning, and the flip sound
- `images/`: put your photos here

## Run it
Double-click `index.html` to open it in your browser. No install needed.

## Add your writing
Open `script.js` and edit the `entries` list at the top. Each entry has:
- `prompt`: the question from class
- `title`: your poem's title
- `pages`: two pages, each with its own `image` and `text`
  - `image`: a path like `"images/prompt1-a.jpg"`, or `null` for a placeholder
  - `text`: your writing between backticks. Line breaks show up as written.

Page 1 shows the title and prompt; page 2 is marked "continued".
To give a prompt a third page, add another `{ image: ..., text: ... }` block to its `pages`.

## Change the look
At the top of `style.css`, the `:root` block holds the colors and fonts
(for example `--stage` is the teal background and `--accent` is the orange).

## Change the welcome text
Edit the heading and paragraph inside `<section class="landing">` in `index.html`.
