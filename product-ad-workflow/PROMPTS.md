# Prompts

## ChatGPT · Creative planning

You are my creative planner for a 15-second luxury product ad, 9:16.

Product: [paste product.md]

Brand: [paste brand-guidelines.md]

Create:
1. A scene-by-scene storyboard with exact timing
2. Headline text for each scene, maximum 3 words per scene
3. Camera movement for each scene
4. Lighting and background for each scene
5. What could go wrong visually and how to avoid it

Do not write code or invent product claims, product details, or text that is not supported by the brief. Be specific; no generic advice. I will approve or revise the storyboard before it is built.

## Gemini · Product image generation

Generate this exact product on pure black background, studio lighting, gold rim light, centered, no text, no hands, no extra objects. Keep shape and logo exactly the same. Generate front, side, closeup.

## Gemini · Visual quality review

Review these frames like a luxury ad director. Check:
1. Is the product centered and sharp?
2. Does text overlap the product?
3. Is spacing premium or crowded?
4. Is any text misspelled or unreadable?

Give fixes as a numbered list I can paste to the builder.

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
