# ILMUchat Design System

[Open the published documentation](https://lucaswkh.github.io/ilmuchat-design-system/)

![ILMUchat design foundations and interface examples](cover.png)

## React migration · v0.2.0

Explore 14 documentation pages covering design principles, colour tokens, typography, spacing, reusable components and conversational AI. The conversation uses scripted replies. Attachments and form submissions are local simulations.

## Development

Use Node 24. From the repository root run

    cd app
    npm install
    npm run dev

Edit the components in app/src. Shared values live in tokens.json. Playground.jsx contains the product button, icons and common switches. Cards.jsx, Dialogs.jsx and Notifications.jsx implement the interactive examples. Button.jsx is the simplified example used by the React Guide.

## Publish

Run these commands inside app

    npm run build
    node stage.mjs

Review the updated root index.html and assets alongside your source changes and commit them together. The stage script copies only the production build and leaves previous assets intact. Remove obsolete generated assets after checking that the new build has no references to them. GitHub Pages publishes the repository root on main. A feature branch does not update the public site.

## Review checklist

- Open each navigation link on a phone and a desktop.
- Switch the site theme while comparing light and dark buttons.
- Try the card skeleton, attachment previews, dialog forms and toast placements.
- Stop and resume a simulated conversation.

Built by Lucas Wong.
