# PROMPT LOG - PurokLink
Lab 1 - Your Own Community Web App

## Prompt 1 - Initial Setup
**Prompt:** Create a single-file community web app called PurokLink for Purok 2, Brgy. Tambo with Home, Announcements, Local Stores, Services, and Events sections.

**What I did:** Reviewed the generated HTML structure, checked the sections and navigation.
**Result:** Base layout created.

## Prompt 2 - FR-01: Add Announcement
**Prompt:** Implement FR-01: The resident can add an announcement with title, category, location, details, date. Save to localStorage and show at the top of the list.

**What I did:** Tested adding an announcement, checked if it appears immediately.
**Result:** Working. New announcement shows at the top.

## Prompt 3 - Validation
**Prompt:** Add validation: blank title or blank details should show an error and not save.

**What I did:** Tried saving with blank title. Confirmed it shows an alert and does not save.
**Result:** Fixed. Empty inputs are rejected.

## Prompt 4 - Persistence Test
**Prompt:** Make sure announcements and stores are still there after page refresh using localStorage.

**What I did:** Added an announcement, refreshed the page, checked if it is still there.
**Result:** Working. Data persists after refresh.

## Prompt 5 - FR-02: Add Store + Search / Filter
**Prompt:** Add a second feature: The resident can add a local store and search/filter stores by keyword and category.

**What I did:** Tested search for "barbecue" and filter for "Groceries". Checked empty state message.
**Result:** Working via Pull Request.

## Prompt 6 - Contact Form
**Prompt:** Add a contact form that saves messages to localStorage and shows them in a Recent Messages list.

**What I did:** Sent a test message, refreshed, confirmed message count updates.
**Result:** Working.

## Prompt 7 - Professional UI Polish
**Prompt:** Make the design more professional: dashboard stats, cards, modals for Add Announcement and Add Store, responsive for mobile.

**What I did:** Checked on mobile view, checked modal open/close.
**Result:** Final version ready for v0.1.0.
