# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences in equal share, using the same interface:

- **Insurance advisers in an agency** (bureau or tablet), who run the simulation in front of the client, present it, then hand over the PDF report or the commercial proposal.
- **Tunisian salaried taxpayers on their own**, often on a phone, discovering how much income tax they can save with life insurance and a CEA.

## Product Purpose

Compute the Tunisian income-tax saving (IRPP, amounts in TND, to the millime) obtained with life insurance (assurance vie) and the Compte Épargne en Actions (CEA), find the optimal amount, project the capital, and turn the result into documents an adviser can hand over. Success: a first-time visitor understands their saving within seconds; an adviser can run, explain and export a full simulation during a client meeting.

## Positioning

A free, installable, offline-capable simulator that applies the real Tunisian rules of both products separately (plafonds, 45 % / 60 % minimum tax, 8-year and 5-year rules) and goes from the tax figure to adviser-grade deliverables (PDF report, proposal with signatures, Excel workbook, client presentation), with no server and no data sent.

## Operating Context

Agency meetings (adviser and client side by side, sometimes a second screen), personal use on mobile, offline use in agencies without network. Outputs: PDF report, commercial proposal, Excel workbook, .ics calendar, shareable link with QR code, PNG tax receipt.

## Capabilities and Constraints

Static site (HTML/CSS/vanilla JS, no build step) deployed on GitHub Pages; PWA with service worker; French, English and Arabic (RTL); amounts keep the Tunisian format in every language. All existing functions must be preserved (tax engine, projection, Monte-Carlo, strategy, contract and scenario comparison, couple, goals, stress tests, rachat, prévoyance, portfolio, palette Ctrl K, undo/redo, reminders, presentation, guided simulation, simple/expert mode). Mobile down to 320 px.

## Brand Commitments

- The agency colour setting (applied to the interface and the PDFs) stays.
- Light / Dark / Auto theme choice stays.
- The Orbite banner, the "other simulators" cards and the shared "MJ" author signature are shared across the author's apps and stay as they are.
- Author: Mohamed Aziz Jaouadi (LinkedIn link in the signature).
- Visual direction chosen by the owner: sober private-bank feel, trust first; the interface must not look AI-generated.

## Evidence on Hand

No testimonials, client logos or usage figures exist; none may be invented. Tax rules live in `js/baremes.js` and are labelled "à confirmer avec les textes officiels".

## Product Principles

1. The figure is the hero: the tax saving and the amounts are read before anything else.
2. Trust over excitement: precise, calm, institutional; no effect that does not explain something.
3. One interface for advisers and individuals: simple by default, expert on demand.
4. Every result can leave the screen as a document the client keeps.

## Accessibility & Inclusion

WCAG AA contrast, keyboard use, screen-reader announcements, RTL Arabic, reduced-motion support, touch targets for tablets and phones.
