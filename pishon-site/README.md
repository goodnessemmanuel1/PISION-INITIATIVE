# PISHON website (React + Vite)

A multi-page React site for PISHON Learning, Development and Community Initiative
(PISHON Global Initiative SCIO, Scottish Charity SC055839).

## Run it

    npm install
    npm run dev          # local development
    npm run build        # production site in dist/ (upload to any web host)
    npm run build:single # one self-contained index.html in dist-single/

## Structure

    src/
      App.jsx              page switcher, skip link, document title
      data/content.js      ALL written content (edit text here)
      pages/               Home, About, Programmes, Schools, Board, Resources, Faq, Contact
      components/          Layout (header/footer), common (icons, page head, CTA), River (hero art)
      lib/                 hooks (hash router, data loading), platform (optional Claude hosting), format
      styles.css           design system: Plus Jakarta Sans + Inter, white and blue
    public/
      content/board.json       board members shown on the Board page
      content/resources.json   resources shown on the Resources page
      resources/               put downloadable files here

## Adding a resource on your own hosting

1. Copy the PDF into `public/resources/` (e.g. `ai-imagination.pdf`).
2. Add an entry to `public/content/resources.json`:

       { "id": "ai-imagination", "title": "Can AI Replace Your Imagination?",
         "desc": "Think it, create it, then check AI.", "cat": "digital",
         "ages": "6-16", "url": "./resources/ai-imagination.pdf",
         "fileName": "ai-imagination.pdf", "size": 120000, "created": 1764950000000 }

   `cat` is one of: digital, sustain, reading, create, wellbeing, global, careers, adults, guides.

## Adding board members

Edit `public/content/board.json` (name, role, bio, order; use `"placeholder": true` for empty cards).

## Notes

- Navigation uses plain hash links (#about, #resources ...), so it works on any static host without server rules.
- The contact form prepares an email (mailto) because a static site cannot send mail itself.
  To send directly, connect it to a form service.
- When opened as a Claude artifact, editors also get in-page upload and board editing
  (see `src/lib/platform.js`); on other hosts those tools are simply absent.
