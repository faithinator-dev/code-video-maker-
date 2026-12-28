# Prompts

## Gemini · Creative direction

You are my creative director for a 15-second luxury product ad, 9:16.

Product: [paste product.md]

Brand: [paste brand-guidelines.md]

Give me:
1. A scene-by-scene storyboard with exact timing
2. Headline text for each scene, maximum 3 words per scene
3. Camera movement for each scene
4. Lighting and background for each scene
5. What can go wrong visually

Do not write code yet. Be specific, no generic advice.

## Gemini · Product image generation

Generate this exact product on pure black background, studio lighting, gold rim light, centered, no text, no hands, no extra objects. Keep shape and logo exactly the same. Generate front, side, closeup.

## ChatGPT · Animation build

You are my animation builder. Build a 15-second 9:16 product ad in ONE index.html file using HTML, CSS and JavaScript only. No external libraries.

Use my context below. Do not invent new text.

[paste product.md + brand-guidelines.md + approved storyboard]

Requirements:
- Canvas size 1080x1920, scaled to fit screen
- Product image: 01-assets/product-front.png
- Scene timing exactly as storyboard
- Smooth ease-in-out movement, slow zoom, fade and slide text
- Gold particles in background, subtle
- Add Play and Restart button
- Comment each scene in code

Give me complete code, then tell me exactly where to save it and how to open it.

## Gemini · Quality review

Review these frames like a luxury ad director. Check:
1. Is product centered and sharp?
2. Does text overlap product?
3. Is spacing premium or crowded?
4. Is any text misspelled or unreadable?

Give fixes as a numbered list I can paste to a coder.

## ChatGPT · Targeted fixes

Fix only these issues, do not redesign anything else:

[paste the numbered fixes]

Give me the full updated index.html.
