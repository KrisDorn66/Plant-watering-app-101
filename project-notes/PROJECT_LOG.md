# Project log

Keep this up to date as you go — a few lines per work session is enough. It's much harder to reconstruct at the end.

**Team name:** Kristen is best, above the rest ;)
**Startup name:** Help Wheels
**Live site link:** [[[[https://studious-lamp-96wrp654qxgvh7qpr-3000.app.github.dev/index.html?serverWindowId=ffaefc15-82a4-4e30-9fb2-c74cec9b5cf2](https://studious-lamp-96wrp654qxgvh7qpr-3000.app.github.dev/#home)](https://studious-lamp-96wrp654qxgvh7qpr-3000.app.github.dev/)](https://krisdorn66.github.io/Plant-watering-app-101/)](https://krisdorn66.github.io/Plant-watering-app-101/)

---

## Work sessions

### Session 1 — 2026-11-26 — driver: Kristen

- **Goal for this session:** Build out the Help Wheels concept in the existing StFX student website prototype: describe the service, add realistic sample rides, explain its service fee, improve Save feedback, and add colorful car and map details.
- **Key prompts we gave Copilot** (paste the important ones):
  1. “Make me a website that connects STFX university students without a car to students with a car. Call it Help Wheels.”
  2. “Update `data.js` and the text in `index.html` so the site describes our startup. Don't change the layout yet.”
  3. “When I click save a ride, nothing happens.”
  4. “Can you add options for rides that are to montreal? this will show that it's also a way for people to get home for the holidays, reading breaks, instead of flights.”
  5. “Can you add more in the about page, saying that Help Wheels take 20% of the price before it's given to the customer”
  6. “add little cars and maps throughout the whole website to bring color”
- **What worked:** Updated the site title and homepage, Explore, and About copy to explain how Help Wheels connects StFX students who need rides with students willing to drive. Replaced the six generic examples with fictional grocery, Antigonish, Halifax and New Glasgow rides, then added two Montreal rides for reading break and holiday travel. Added the 20% service-fee explanation. Improved Save/unsave feedback so the button updates in place, the saved count announces the result, and blocked browser storage is reported. Added decorative, screen-reader-hidden cars and route-map details across the pages, with the larger illustration hidden on narrower screens. Checked JavaScript syntax, HTML parsing, CSS brace balance, ride data, Save/unsave and storage-failure behavior, and diff formatting.
- **What broke, and how we fixed it:** An initial broader layout change was reverted. The existing Save handler did save rides, but rebuilding the list made its feedback easy to miss; it now updates the clicked button in place and announces the result. Browser-storage failure now gets explicit feedback.
- **Committed?** yes — included in the “project log 1” and follow-up feature commits.

### Session 2 — 2026-11-26 — driver: Kristen

- **Goal for this session:** Add a page where drivers can share their information and planned trips.
- **Key prompts we gave Copilot** (paste the important ones):
  1. “create a page on my website where drivers can post their information and trips”
- **What worked:** Added a “Post a trip” page with driver name, vehicle, route, departure, seats, fare, and optional notes. New trips are saved in the current browser and appear in Explore, where they can be searched. Added responsive form styling, accessible feedback, and a notice explaining that this prototype uses fictional details and does not share posts between visitors. Checked JavaScript syntax, HTML structure and in-page navigation, and diff formatting.
- **What broke, and how we fixed it:** Nothing reported.
- **Committed?** yes — included in the “Driver input,” “Project log 2,” and follow-up feature commits.

### Session 3 — 2026-11-26 — driver: Kristen

- **Goal for this session:** Make the website title and main heading more prominent and experiment with a thinner cursive style.
- **Key prompts we gave Copilot** (paste the important ones):
  1. “make the title of my website bigger, and a better font, like cursive”
  2. “skinny cursive font”
- **What worked:** Increased the title and hero-heading sizes and changed both to a thinner cursive style.
- **What broke, and how we fixed it:** No technical problem was reported. The cursive treatment was later replaced when the design direction changed to a more professional sans-serif style.
- **Committed?** yes — included in the “Font” commits.

### Session 4 — 2026-11-27 — driver: Kristen

- **Goal for this session:** Improve the visual and informational consistency of Help Wheels by removing cursive branding, adding mixed rider reviews, clarifying available trip destinations, documenting the driver-verification process, applying the StFX navy-and-white identity, and adding polished brand and button interactions.
- **Key prompts we gave Copilot** (paste the important ones):
  1. “Can you change the font to make it more professional, not cursive anymore”
  2. “Can you add some reviews to the review section, both good and bad”
  3. “make it clear that the long trips aren't only to montreal, but right now there arent any other long trips posted”
  4. “make the two e's in wheels look like wheels”
  5. “undo change”
  6. “In the about section, talk a little bit about the driver selection process, and before being published as a driver, they go thrugh 3rd party verification of their liscence”
  7. “chnage the website colors to navy blue and white, to reflect Stfx colors”
  8. “change the font to ranade”
  9. “make the blue a little more vibrant, it seems black”
  10. “Make the Help Wheels logo drift in like a car”
  11. “Every time a button is clicked on the website, have the saying ‘Hail and Health’ pop up for 2 seconds, and then the customer is led to the page”
  12. “make it take up the whole screen”
  13. “add a little animated wink at the end of hail and health”
  14. “make it 1 second, and the hail and health smaller”
- **What worked:** Changed the brand name and hero heading to a professional sans-serif font stack. Added six fictional rider reviews across ratings from 1 to 5 stars in `data.js`, while preserving the browser-based review form and keeping default and submitted reviews separate. Updated homepage, Explore, metadata, and About copy so Montreal is presented as an example destination rather than the only long-distance option, with an explicit notice that no other long-distance trips are currently posted. Added an About-page explanation that prospective drivers provide their details and complete third-party licence verification before publication. Reworked the shared CSS palette to vibrant navy and white, loaded the Ranade font with fallback fonts, and strengthened contrast across cards and maps. Added a car-style entrance animation for the logo and an accessible, full-screen “Hail and Health” overlay with a brief animated wink. JavaScript syntax was checked after the updates.
- **What broke, and how we fixed it:** The cursive font rules were found in two specific heading and brand styles; both were replaced with the existing professional font variable. The review implementation initially loaded browser-saved reviews alone; it was adjusted to combine fictional starter reviews with submitted reviews, and submitted reviews are still stored separately in localStorage. An experimental wheel-styled brand change was added and then removed completely at the user's request, restoring the plain brand text. The About, homepage, Explore, and metadata text initially implied that Montreal was the main or only long trip; the copy was revised to describe local and long-distance travel and show Montreal as one example. Several fixed green and warm colors outside the original variables remained after the palette change, so they were replaced with navy, pale-blue, and white equivalents. The first navy value looked too dark, so it was brightened to a more vibrant accessible blue. The first full-screen greeting implementation was too prominent and lasted two seconds; the text size was reduced and the overlay and navigation delay were shortened to one second. Because repeated clicks could trigger actions twice, the click handler now tracks delayed elements and prevents duplicate interaction while the greeting is active.
- **Committed?** yes — included in the “Project log 3,” “Font,” “Verification,” and “Final Touches” commits.


## Things that broke (running list)

| Date | What went wrong | What we tried | What finally fixed it |
|---|---|---|---|
| 2026-11-26 | The first title treatment used cursive, which did not fit the later professional visual direction. | Enlarged the headings and tried a thinner cursive style, then reassessed the branding. | Replaced the cursive styling with a professional sans-serif font in the later design pass. |
| 2026-11-26 | An initial broader layout change went beyond the intended scope. | Reverted that layout change. | Kept the existing layout and made only the requested content and feature updates. |
| 2026-11-26 | Save/unsave feedback was easy to miss after the ride list refreshed. | Updated the clicked button and announced the result in the saved-rides status. | Keep the list in place and provide immediate, accessible feedback. |
| 2026-11-26 | Browser storage can be blocked or unavailable, so a save may not persist. | Checked the storage result instead of assuming it succeeded. | Show explicit feedback when storage is unavailable. |
| 2026-11-27 | Cursive and script font rules remained on the brand name and hero heading. | Replaced them with the existing sans-serif `--font` variable and bold weight. | Re-run searches for old cursive font names and remove every remaining cursive reference. |
| 2026-11-27 | The review page had no starting examples and could treat saved reviews as the complete list. | Added mixed fictional 1–5 star reviews and separated starter reviews from browser-submitted reviews. | Combine starter and submitted reviews for display while storing only submitted reviews in localStorage. |
| 2026-11-27 | Homepage and Explore copy could imply that Montreal is the only long-distance destination. | Revised homepage, metadata, and Explore text to describe general local and long-distance trips. | Explicitly state that Montreal is an example and that no other long-distance trips are posted yet. |
| 2026-11-27 | An experimental wheel-letter brand treatment was outside the requested final design after it was removed. | Restored plain brand text in JavaScript and removed the associated CSS styles. | Keep the brand name as ordinary text unless a finalized, accessible design is requested. |
| 2026-11-27 | Fixed green and warm colors remained in cards, maps, notices, and About graphics after the first navy palette request. | Replaced the remaining fixed colors with navy, pale-blue, and white values. | Use shared CSS variables for all major colors and search for fixed hex values during final review. |
| 2026-11-27 | The Ranade typeface could fail to load from its external source, and the original blue could appear nearly black. | Added Segoe UI and Arial fallbacks and brightened the brand blue while retaining a darker hover state. | Use a locally hosted font file for a real deployment if external font loading is not guaranteed. |
| 2026-11-27 | The greeting delay could repeat actions or allow navigation and form submission timing to become inconsistent. | Captured button and page-link clicks, showed the overlay, delayed one action, and tracked already delayed elements. | Keep the delay centralized and test every button and navigation path together in a browser before release. |

## What a real version would need

Everything we wanted but faked or left out — real logins, a real database, payments, security, moderation, an app, staff, etc. For each one, say **why** it's needed and roughly **how hard or expensive** you think it would be.

| Feature we faked or skipped | Why a real company would need it | How hard / expensive? |
|---|---|---|
| User accounts and student eligibility | Secure sign-up, profiles, and a way to confirm that riders and drivers belong to the StFX community would make trips accountable and limit access to the intended users. | Medium to high: integrate an authentication service and build account, recovery, and verification flows; ongoing support is needed. |
| Shared backend and database | Trips, reviews, and saved information currently live in each visitor's browser, so posts do not reach other users and can be lost when browser data is cleared. A real service needs synchronized data, server-side validation, backups, and access controls. | High: build and operate an API and database, with ongoing hosting and maintenance costs. |
| Payments and driver payouts | The prototype describes a 20% service fee but does not collect fares or pay drivers. A real service needs checkout, the 80/20 split, refunds, cancellations, and dispute handling. | High: integrate a payment provider, meet its requirements, and budget for transaction fees and financial operations. |
| Driver licence verification | The About page describes third-party licence checks, but the prototype does not perform them. A real service needs a secure verification workflow and a way to approve or reject drivers while retaining as little sensitive data as possible. | Medium to high: connect a vetted verification provider and pay per check; define review and exception handling. |
| Driver review and ride-history checks | Licence verification alone does not show whether a driver is reliable. A real service would need to assess driver reviews and ride history, investigate repeated concerns, and take appropriate action to protect riders. | Medium to high: build secure review and ride records, define fair evaluation and appeal processes, and dedicate staff to investigate reports. |
| Route matching and trip updates | Sample rides and text search demonstrate the idea, but real riders need accurate routes, available seats, timely trip changes, and notifications. | Medium to high: add mapping/geocoding and notification services, then maintain them as the service grows. |
| Safety, moderation, and customer support | Real trips involve strangers and can lead to unsafe conduct, fraudulent listings, or disputes. Riders need reporting and blocking, review moderation, cancellation help, and a clear incident-response process. | High and ongoing: build moderation tools and staff a trained support function, especially as trip volume grows. |
| Security, privacy, and legal requirements | A production service would handle identity, contact, trip, and possibly payment information. It needs secure access, data minimization, retention rules, clear privacy terms, and advice on transportation, liability, and insurance obligations. | High and ongoing: security engineering and audits, legal advice, and appropriate insurance all add recurring costs. |
| Production hosting and operations | The static prototype has no production service monitoring or operational support. A real company needs reliable hosting, HTTPS, backups, deployment checks, monitoring, and a plan for outages. | Medium to start, then ongoing cloud and engineering costs that increase with usage. |

## Reflection (fill in at the end)

1. What surprised you most about building software with AI?
What surprised me the most about building software with AI was the speed and simplicity of the product. I assumed my initial prompt where I communicated my idea and asked it to build a website would've taken at least 10 minutes. Not only was it done fast, but the website it built was simple and easy to navigate right from the start. It goes to show that AI, when used with the correct instructions, and limitations, it can certainly outperform and be more efficient than humans. It's important to note that the final result took many small prompts to get it where it is now. 
2. Which parts were easy, and which were hard? Why do you think that is?
The easiest parts were the fact that AI created what I wanted, with the desired subpages, features and illustrations. It made the overall process easier because it saved me tons of time. Searching for the exact car that matches the drivers post and description on the website would've taken me ages, and AI did it in minutes. I think the reason for this is the capabilities AI has. It was interesting to see this firsthand, since I usually just use AI for help with school, not for building websites and making them attractive. I wouldn't say that there were hard parts of using AI for me, but a lot of trial and error. It took small prompts for it to replicate exactly what I wanted but once I learnt that, the issue was resolved. The most challenging part was figuring out how to navigate the GitHub code space and committing changes. 
3. If a competitor had the same AI tool, how long would it take them to copy your site?
I think it would take them about a day. But, as mentioned, Help Wheels isn't just a website. It's built on human trust, community and connection. This is what would take the longest to copy. But, if a competitor actually wanted to implement this, it would take much longer. Payment, driver verification, insurance and moderation research would take a long time, as well as implementing it into the website. 
