# MK_PROMPTS_WORLD | Website Documentation & Master Spec

This document details the complete design, structure, and implementation of the **MK_PROMPTS_WORLD** website. It also contains the **Master Prompt** to rebuild or migrate this application in the future.

---

## 📁 1. Project Directory Structure

```text
mk-prompts-world/
│
├── index.html       # Main HTML markup (sections, modals, forms)
├── style.css        # Premium dark starry styling, flight path animations & layout
├── app.js           # Core JS state controllers, localStorage sync, customizer engine
├── package.json     # Optional developer scripts (dev server, builds)
└── WEBSITE_DOCS.md  # Project summary & Master Prompt (This file)
```

---

## 🔄 2. Complete User & Admin flow

### A. User Journey
1. **Starry Entry Page**: The user lands on a deep space screen containing a glowing outline of a world map and a flying paper plane. They click **Enter World**.
2. **Showcase Gallery**: The landing screen fades out to reveal the prompt gallery containing romantic AI-art thumbnails, search query filters, and tags.
3. **Copy Prompt & Success Popup**:
   - User clicks **Details** on any card.
   - They click **Copy Full Prompt** which writes to clipboard and shows a "Prompt copied! 🎉" toast.
   - 350ms later, a follow-up popup appears asking them to *"Follow for MORE updates"* on Instagram.
4. **AI Customizer Tool**:
   - In the prompt modal, the user can click **Customize Prompt** (if enabled by Admin).
   - An AI bot-themed form displays 3 to 5 questions (e.g. name, outfits, colors).
   - When the user answers, the engine replaces only the exact placeholder words in the template. The customized prompt is copied via a custom copy button.
5. **Feedback**: User clicks **Feedback & Rating** in the footer, leaves a 1-5 star rating and comment, which is stored in the database.

### B. Creator / Admin Journey
1. **Portal Login**: Admin double-clicks the profile image (top-left) or clicks **Creator Portal** (footer), enters the secret access key (default: `mkloveart`).
2. **Dashboard Tabs**:
   - **Analytics**: Displays total visits, total copies, average rating, and a copy counter table for each prompt.
   - **Manage Prompts**: Allows uploading new prompt cards (title, tags, category, short desc, base64 image file, prompt template with `{variables}`, and custom questions corresponding to those variables) or deleting old ones.
   - **Profile & Logo**: Allows updating display page name, logo file, Instagram link, followers display text, and changing the **Creator Access Key (Password)**.
   - **User Feedbacks**: Displays ratings, author names, and comments.

---

## ⚡ 3. The Rebuild Master Prompt

Copy and paste the prompt below into any AI coding assistant to rebuild this exact website from scratch:

```text
Create a premium, elegant, and user-friendly Single Page Application (SPA) named "MK_PROMPTS_WORLD" using HTML5, Vanilla CSS3, and JavaScript (ES6+). The website showcases AI image prompts and allows followers to search, customize, copy prompts, and leave feedback. Avoid using TailwindCSS or third-party CSS frameworks. Use custom HSL/RGB colors, modern typography, glassmorphism, and smooth micro-animations.

Core Architectural Requirements:
1. Offline Database (localStorage): Use client-side localStorage to persist prompt collections, visitor metrics, copies metrics, feedbacks list, admin credentials (default password: 'mkloveart'), and creator profile details. Wrap all localStorage calls in try-catch blocks to prevent crashes in restricted browser modes.
2. Index-page DOM Readiness: Wrap app initialization in a readyState check (document.readyState === "loading") to ensure event handlers bind correctly in all hosting environments (like Netlify/CDNs).

Core Features & UI Components:
1. Animated Landing Intro Screen:
   - Deep starry background with subtle grids.
   - An SVG of a world map and a paper flight airplane. The airplane must animate along a bezier curve, rotating to follow the tangent direction of the flight.
   - Brand logo "MK LOVE ART", heading "Welcome to MK PROMPTS WORLD", and a glowing "Enter World" button that fades out the landing screen and reveals the main content.
2. Header & Profile Badge:
   - Creator profile picture logo (clicking it triggers Admin Login).
   - Creator page name and username display.
   - Instagram Integration Badge: Displays handle (@mk_prompts_world), follower count (e.g., 120K followers), and links directly to their Instagram page.
3. Interactive Showcase Gallery:
   - Search bar: Real-time keyword filter (filters by title, tags, description, category, and prompt template content).
   - Category tag filters: "All Collection", "Love & Couples", "Long Distance", "Aesthetic Art", "4K Posters", and "Customizable" (items with custom questions).
   - Responsive Grid: Cards displaying category badge, image, tags, title, description, copy metrics, and a "Details" button.
4. Modals & Dialogs (ensure both 'hidden' and 'active' classes are managed on opening/closing to prevent display:none overlaps):
   - Prompt Details Modal: Large image preview, tags, description, code container block displaying the prompt, "Copy Full Prompt" button, and "Customize Prompt" button.
   - Copy Toast Notifications: Floating alerts that fade in at the bottom-right ("Prompt copied!").
   - Follow-up Popup: Triggers 350ms after copying a prompt. Displays a success message, "Follow for MORE updates", and a direct link button "Connect with MK Love Art".
   - Feedback & Rating Modal: Star rating (1-5 stars) and a comments textarea. Submissions save to localStorage.
   - Admin Login Modal: Password input (Enter Access Key) to unlock the creator dashboard. Secret password defaults to 'mkloveart'.
5. AI Prompt Customizer Tool:
   - Standard chatbot themed split modal (Left: Chat Form, Right: Live Output Preview).
   - Bot bubble explaining customization. Renders 3-5 inputs based on customization questions configured by the Admin for that prompt.
   - Input keyup/input handler updates placeholder variables (e.g. {boy_name}) dynamically in the template live preview.
   - Custom copy button to save the customized prompt.
6. Creator / Admin Dashboard:
   - Sidebar tab navigation with four tabs:
     a) Analytics & Stats: Displays total visits, total copies, average rating, and a copy metrics data table.
     b) Manage Prompts: A collapsible upload form (title, tags, category, short desc, image file, prompt template with curly braces variables, and a questions builder to add up to 5 questions with variable placeholders, labels, and defaults) and a list of existing prompts with delete buttons. Images must be stored in localStorage as Base64 data URLs.
     c) Settings: Form to configure Creator Page Name, Instagram Username handle, Instagram Link, Followers text, Profile Logo upload, and change the "Creator Access Key" (password).
     d) User Feedbacks: Lists rating stars, names, dates, and comments. Includes a "Delete All Feedbacks" action button.
```
