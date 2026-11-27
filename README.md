# UniGuide - International Student Portal

A comprehensive, responsive, multilingual student information portal for international applicants and students at Lobachevsky University (UNN). The interface supports Russian, English and Arabic, including RTL layout for Arabic.

## Run locally

1. Extract the project folder.
2. On Windows, double-click `start-local.bat`.
3. Or run `python -m http.server 8000` from this folder.
4. Open `http://localhost:8000`.

The site is static and has no build step or third-party UI dependencies. The service worker and offline shell work on localhost or HTTPS. Opening `index.html` directly is suitable for a quick preview, but service-worker features require localhost or HTTPS.

## Main features

- Three-language interface: Russian, English and Arabic, with automatic RTL layout.
- Optional dark theme with a persistent preference, accessible toggle and matching browser theme color.
- 27 information topics across admission, study, documents and visa, accommodation, and support, plus direct links to university portals and offices.
- Search across titles, summaries and article text in all available languages.
- Category filters, alphabetical sorting and saved articles.
- Personal first-steps checklist saved locally in the visitor's browser.
- Quick links to official admission, student portal and international-office resources.
- Article details with official source links and review date.
- Share and print actions for individual information topics.
- Direct phone and email links for relevant university departments.
- Responsive desktop, tablet and mobile layouts.
- Keyboard focus states, skip link and reduced-motion support.
- Offline shell caching through a service worker.
- No analytics, tracking scripts, external fonts or advertising libraries.

## Source and accuracy policy

The guide is an independent student information project. It is not the official website of Lobachevsky University and does not replace university instructions or advice from university staff. Each topic links to the relevant official UNN page. Admission rules, migration requirements, prices, schedules and document lists may change; users should confirm current details with the linked source and the responsible university office before acting.

The source links were reviewed on 23 November 2026. This is a review date, not a guarantee that every linked page will remain unchanged.

See `CONTENT_SOURCES.md` for the source register used in the guide.

## Privacy and data

No account or personal information is required. Saved topics and checklist progress are stored only in the visitor's browser using local storage. The site does not send this information to a server.

## Deployment

The project can be hosted on any static HTTPS host. Upload the contents of this folder without changing relative paths. For public deployment, set the final domain in Open Graph metadata and test the service worker under that domain.

## Future production integrations

A server database, editorial admin panel, university login, live portal integration, automated source monitoring and push notifications are not included. Those features require a secure backend, hosting, privacy review and written approval for any university system access. The current version does not pretend to be connected to university internal systems.
