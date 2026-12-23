# SpicyChat Guides

Community-maintained guides and reference material for SpicyChat.

**Site:** https://spicychat-guides.drache.uk/

## Main sections
- /start/ — guided learning path from idea to tested, published character
- /troubleshooting/ — problem-first searchable help hub linking to existing guides

- /bots/ — bot creation, writing behavior, creator workflow, systems, images, models/settings and publishing
- /persona/ — Persona basics/formatting and Persona Commands
- /lorebook/ — basics, public sharing, Group Lorebooks, advanced keywords and system-heavy uses
- /rulebook/ — Rulebook basics, templates, advanced design, system integration and playtesting
- /group/ — multi-character bots and Group Chats
- /guides/ — everything in one searchable list
- /llm/ — separate guides written for an assisting LLM
- /reference/ — original Discord source threads and public JSON references
- /qol/ — independent DragonScript SpicyChat QoL guide covering installation, features, safe setup, privacy, platform support and troubleshooting

## Current status

Guides now use **Checked**, **Needs review** and **Changes often**. Checked means a page was reviewed against its listed sources, not that SpicyChat cannot change. Needs review is for older/community drafts; Changes often is for quickly changing models, images and similar tools. The dates and original sources remain visible.

The human pages are not Discord reposts. Discord-based guides condense/reorganize source discussions, while feature guides can also use official documentation. The original sources stay linked from each guide.

The source exports are not committed to the public repository. Original Discord threads stay linked from the guide metadata/source page.

SpicyChat Guides is an independent community project and is not affiliated with, endorsed by, or sponsored by SpicyChat.

## Public JSON reference files

- `/tags.json` — **90 chatbot-tag names**, taken from the fully expanded Chatbot creation tag picker in SpicyChat web v4.7.2, captured October 21, 2026
- `/rulebook-tags.json` — **61 Rulebook Explore tag names** in four groups, captured from SpicyChat web v4.8.7 on November 1, 2026; this is an Explore-filter snapshot, not an editor-picker audit
- `/lorebook-tags.json` — **227 Lorebook-tag names**, captured from editor v4.5.2 on October 6, 2026; not verified against the current picker
- `/blocked-words.json` — community-curated blocked-word/moderation reference

## Hunter's original files (updated October 12, 2026)

- `/llm/hunter/` — current original files, past versions, and one pending Word document.
- `/llm/hunter-files.json` — inventory with download links, versions, sizes and status.
- `/llm/originals/` — 15 original files preserved with their original filenames, plus a manifest.
- Current: Single Character v6, Multi-Character v3, World Bot v2, TTRPG v2, Unified Lorebook v6. Research v1, Tagging v2, Reference v1 and Understanding SpicyChat.AI remain unchanged.
- Previous files remain downloadable, including Unified Lorebook v4 and v5 (neither supersedes v6).
- `Understanding Single-Character Bots.docx` is still pending GitHub upload. It is a separate book, not a replacement for `Understanding SpicyChat.AI.docx`.

Human guides continue to be edited separately from the original LLM files and remain public WIP drafts for review.

## Guide pages: Guide / Original views

Each human-readable guide now has two tabs:

- **Guide** — maintained, rewritten and condensed, with the public **WIP · not complete** label until reviewed.
- **Original** — linked Discord threads, original LLM files, official documentation, and (where imported) the original Discord message texts, authors, dates, and direct message links. These message texts are not paraphrased by the page renderer.

Each transcript loads only when someone opens **Original**, and long threads show messages in batches to avoid mounting hundreds of posts at once. The original Discord capture may be incomplete; the site must not imply that every message in a live thread was exported. Original message data is stored in `/assets/originals/{guide-id}.json`.

The initial source messages for Persona Commands, Lorebook Basics, and Advanced Lorebooks are already committed. Additional full source-export snapshots are prepared as a changed-files ZIP for uploading to the matching folder. No source messages are fabricated for guides that lack imported originals; their source links remain visible.

Hunter's original TXT/MD files remain unmodified in `/llm/originals/` with past versions archived. The separate `Understanding Single-Character Bots.docx` is a pending original upload.

## New WIP guide topics (October 2026)

All of these stay public with WIP · not complete labels, with a cleaned Guide view and an Original tab linking back to their source material.

- `/bots/fields/` — what belongs in each character field
- `/bots/greetings/` — usable opening messages and user agency
- `/bots/anypov/` — inclusive character setups without accidental POV locks
- `/bots/plist-vs-prose/` — compact lists, prose and hybrids
- `/bots/repetitive-responses/` — parroting, looping and generic response diagnosis
- `/rulebook/templates/` — six editor recipes based on official beta docs, **not verified importable JSON**
- `/bots/moderation/` — CalifornianJosh's community moderation guide, with added interpretation and false-positive reporting
- `/bots/example-dialogue/` — secondary guide on speech/behavior demonstration
- `/lorebook/troubleshooting/` — secondary guide diagnosing keywords, retrieval and context issues

Existing `/bots/testing-feedback/` was expanded with a practical test matrix and report template. Existing Rulebook Basics was checked against updated beta documentation and the conflicting guidance around removing/replacing Rulebooks was flagged.

Original Discord threads and Hunter files remain separately linked; draft text must not be presented as unmodified originals.


## Rulebooks Discord source update (October 15, 2026)

- Primary supplied source: `feedback_rulebooks` Discord channel export, two JSON pages, **1,683 unique messages** from October 6–15, 2026.
- Community source URL: https://discord.com/channels/1108377954389594236/1557097057787846726
- Both `/rulebook/basics/` and `/rulebook/templates/` now link the original discussion, the October 13 shipped release, and the planned v4.7.0 announcement.
- Both Rulebook Original tabs link directly to the Discord discussion at https://discord.com/channels/1108377954389594236/1557097057787846726; they deliberately do **not** import or host the full feedback transcript.
- The provided channel export was used for researching the cleaned-up guides, not for republication. Do not upload `rulebooks-feedback.json` to this site.
- The October 13 release notes confirm Unlisted visibility, remove/switch behavior, meter triggers, quarter-minute Story Clock steps, and **800-character descriptions**, whereas the official documentation currently says 300 for description length and its FAQ still contradicts the shipped Rulebook switching feature.
- The October 13 v4.7.0 roadmap describes features planned for the following week, **not already released**. Don't convert those proposals into current instructions until deployment is verified.
- The separate `announcements`, `concept_immersive_mode` and `feedback_gallery` exports were only briefly reviewed; do not treat the immersive-mode concept as a shipped feature.


## Attachment-enabled Rulebook export review (October 15, 2026)

- Latest HTML export: two `feedback_rulebooks` pages with **1,685 distinct exported message IDs**, spanning October 6–15. This is separate from the previous two-page JSON snapshot that counted 1,683; the two snapshots should not be treated as byte-identical.
- The HTML presents **196 attachment links**: 191 local files, including screenshots and two text reports, plus five videos left as external Discord CDN links. Links with expiring CDN tokens may not remain accessible.
- Attached reports used to refine human guides: `Rulebooks_Beta_Test_Report.txt` (chongoos, v4.5.6, Oct 9) and `message.txt` (torinthiakyna, Persona Accessibility Familiarity, Oct 7).
- The screenshots verify that certain UI states and bugs were observed, not that every issue remains unfixed in later releases. The October 14 tag/filter redesign and creator-debug comments are **planned**, not shipped in this captured period.
- `/rulebook/basics/` and `/rulebook/templates/` now discuss these findings with attributed direct-message links. Both Original tabs remain **Discord links only**; do not commit the channel transcript, screenshots, or attachment bundle to the public guide site.
- Extra supplied channels: public/group Lorebooks, Story Mode, beta tester help, and broad chat. They were skimmed for cross-system issues and have not been republished.

## Official documentation refresh (October 19, 2026)

Official source index: https://docs.spicychat.ai/llms.txt

**Rulebooks:** official docs now contain 11 subguides. Reviewed the overview, first-build walkthrough, in-chat use, meters, meter movement, influence rules, playtest, JSON/AI import and troubleshooting/limits. Three listed subpages (visibility/version details, examples to clone, common recipes) were linked from the docs index but unavailable to our retrieval at review time; do not claim their full text was verified.

Documented changes reflected in our WIP guides:
- 10 total meters, **8 visible** (+N more after first 4); new Pick one and Collection.
- event-based/periodic Dice, scheduled timing, persistent or time-limited outcomes, and meter-conditioned triggers.
- highest-priority AI rule wins among matches on each meter (the old “largest impact” claim is historical).
- Only when, Set to, keyword and trigger behavior, Number “Detect from messages”, and 60 AI questions per turn.
- creator-enabled manual adjustments of eligible Shown values; Private edits apply from the next message; Public/Unlisted after review.
- JSON import up to 2 MB, AI Skill generation workflow, starter templates, cloning, Playtest traces and current limits (2–6 tags for Public/Unlisted, including a Focus tag).
- the October 13 roadmap remains quoted only as dated history, rather than presenting its now-documented features as unavailable.

**Lorebooks:** current official guide confirms Public/Private, public profile/discovery/favorites, JSON import, 5,000 entries and 2,000 characters per entry, and one attached Lorebook per character.

**Other reviewed docs:** Group Chat (2–10 bots, context behavior), Semantic Memory 2.0 / Memory Manager, Search Command and Director Mode; these now have source-linked clarifications in the appropriate human guide.

Original source policy remains unchanged: Rulebooks' Original tabs link to Discord and official docs; no channel transcript is hosted. Hunter's original files remain byte-unchanged. Every edited human guide stays publicly visible as WIP. This comparison checked published documentation, not authenticated in-app operation on every browser/app version.

## Test Your Bot guide

The dedicated `/bots/test-your-bot/` WIP guide contains a five-pass pre-publication test workflow covering opening behavior, unexpected routes, longer-chat consistency, relevant optional systems, regressions and a simple release scorecard. It is intentionally free of fictional examples and sample dialogue. The existing `/bots/testing-feedback/` guide remains focused on interpreting problems and collecting diagnostic feedback; both are linked from Bot Creation. The Original tab uses direct Discord discussion and official documentation links rather than mirroring the channel export.

## Guide navigation and local test checklist

The `/start/` learning path offers seven linked steps and optional branches for AnyPOV, compact personalities, Lorebooks, Rulebooks, multiple characters and memory. `/troubleshooting/` groups 19 reported problem types into three areas and filters locally in the browser. Both route visitors to existing human guides, rather than duplicating those guides.

Individual guide pages have links to these hubs, related-reading suggestions, attributed source categories and review metadata when the review date is known. `lastReviewed` is a **content review date**, not proof of live platform testing; `officialChecked` records a separately confirmed documentation cross-check. A missing date is displayed as not recorded rather than invented.

The `/bots/test-your-bot/` page provides an optional interactive ten-area scorecard using `assets/bot-checklist.js`. Its status choices are **Not tested**, **Pass**, **Needs work**, and **N/A**. Selections stay in the visitor's browser using localStorage, can be reset, and can be exported as a text file. The feature does not upload private conversations or the checklist statuses to a server.

To reduce overlap, `/bots/testing-feedback/` concentrates on interpreting and reporting problems while `/bots/test-your-bot/` owns the testing procedure. The character-field guide now links to the specialized Greeting and Example Dialogue pages rather than restating their full walkthroughs. Existing Discord Original links and all original Hunter documents remain unchanged.

All human guides remain WIP and publicly browseable.

### Tag reference verification (October 21, 2026)

- The chatbot list was compared **name for name and in order** with an owner-provided saved `https://spicychat.ai/chatbot/create` HTML page, with the **All tags** picker fully expanded. The source reported **web version 4.7.2**.
- **90 names** appeared in the picker. The previous October 7 JSON contained **91**. The only difference was **`Step-Family`**, absent from the new capture; there were **no added tags**. `tags.json` was updated to exactly match the 90 captured names and now records source/version/date metadata.
- **`NSFW` and `Low Quality` both visibly appeared as button options inside the creator's tag picker.** The saved HTML verifies that they were displayed; it does not itself prove any specific tag's successful submission or how moderation treats it.
- The editor displays **0/12**, consistent with the official [character-tag guide](https://docs.spicychat.ai/product-guides/creating-chatbots/tags), which requires at least two tags on public characters.
- The Lorebook picker was not part of this capture. `lorebook-tags.json` stays at **227 names from v4.5.2 (October 6)** until a separate Lorebook editor capture can be compared.
- Editor captures reflect the available options at that version and time; future deployments or account-specific conditions may differ. Do not publish the full saved HTML because it contains personal interface and extension state.

## Official documentation recheck (October 29, 2026)

Reviewed the current official [SpicyChat documentation index](https://docs.spicychat.ai/llms.txt) and opened the Rulebooks overview, all three Rulebook subguides that were unavailable at the earlier audit (Visibility, review and versions; Examples to clone; Common recipes), relevant Rulebook meter/priority/testing references, plus character creation, tag limits, avatar, Lorebooks, Group Chats, Semantic Memory/Memory Manager, Personas, Director Mode/Search, moderation, context, importing and creator analytics.

The **current Rulebooks docs** establish:
- **15 meters total**, 8 Shown in the chat strip; **Panel only** is a third visibility choice and does not use a strip slot.
- **Private** needs no review; **Unlisted** requires review but no cover or minimum tags; **Public** requires review, cover and at least 2 tags including Focus.
- Unlisted/Public have **Save for testing**, separate **Submit for review**, and **Update submission** controls; drafts do not overwrite already approved versions while review is pending.
- All reviewed submissions need a working movement driver on every meter, and the editor enforces the current validation checks.
- The seven named Starters include **Energy and Mood**. New official content documents the exact Starter construction and additional recipe patterns.
- Official limits include 12 levels, 20 keyword groups per meter, 10 triggers per meter, 30 combined rules and 60 AI questions per message; the Rulebook description is 800 characters.

Applied confirmed corrections to the Rulebook Basics and Rulebook Templates guides, added current official links to their Original tabs, and expanded relevant publication checks in Test Your Bot. Clarified Lorebook attachment, edits in ongoing chats and keyword placeholders. Other reviewed guides needed no material change from their previous wording.

This was a documentation audit, not authenticated end-to-end testing of each site feature. The Rulebook Discord original threads remain linked, **not mirrored**. Do not use the stored October 21 HTML captures as proof of an October 29 tag-picker update; the chatbot and Lorebook JSON lists keep their previously verified source dates.


## Rulebook Explore release check (November 1, 2026)

Saved SpicyChat web v4.8.7 Rulebooks Explore HTML confirms the Rulebooks browse/create navigation and the expanded tag filters. `/rulebook-tags.json` records all **61 filter tags** grouped as **Focus (17), Genre (22), Mechanics (10), NSFW themes (12)**. These are tag names, not the per-tag result counts beside them. Separate Explore controls include **Narrow by Language**, **Rules visible**, **NSFW**, and sorting. The `Rules visible` control is a feature filter, not a tag. The listing showed 383 results at capture time; this is a changing count and not a fixed catalog total.

Do not publish the saved account HTML or the inspector export. A public Explore-filter capture does not prove all names are available in the creator tag picker. The earlier Rulebook beta Discord notes are kept as dated historical observations, not descriptions of current bugs. Guide sections still marked WIP remain subject to review.

## November 4, 2026 guide refresh

- `/bots/creator-analytics/` — reading Creator Analytics (requests, depth, ratings, Net Likes), CSV export, and the separate monthly Creators Leaderboard; official source definitions and community interpretation tips.


Three new **WIP** guides are available:
- `/rulebook/advanced/` — multiple meters, conflicting evaluations, faction/survival systems, and playtesting. Third-party public Rulebook cards are research leads, not verified builds.
- `/rulebook/integration/` — what belongs in a character, Persona, Lorebook, Rulebook or Memory Manager, including Rulebook priority.
- `/lorebook/sharing/` — Public Lorebooks, reusable worlds, Group Lorebooks and publication/review checks.

Existing guides now document the November 3 Memory Manager rework (staff-announced rollout), Public and Group Lorebooks, the **Journal** Rulebook meter, AI Rulebook Skill and JSON import workflow, and Group Rulebook limitations. The official Lorebook documentation has also been rechecked for editor limits, JSON import, visibility and search features. Historical beta discussions remain identified as historical observations.

Sources: https://docs.spicychat.ai/llms.txt ; https://docs.spicychat.ai/product-guides/rulebooks/meters ; https://docs.spicychat.ai/product-guides/rulebooks/troubleshooting-faq-and-limits ; https://docs.spicychat.ai/product-guides/rulebooks/import-export-and-ai ; https://docs.spicychat.ai/product-guides/lorebook ; https://www.reddit.com/r/SpicyChatAI/comments/1xm18o2/comment/19s2iql1zkzxg/ .

## November 14, 2026 — official documentation and continuity review

Added WIP guide `/bots/story-continuity/` covering durable identity versus changing outfit/mood/relationship state, field responsibilities, Rulebook and Lorebook scope, and reproducible long-RP regression tests. The triggering private Discord voice transcript informed what to investigate but is not published or treated as authoritative platform documentation.

Updated `/bots/memory-context/` to reflect SpicyChat's **rewritten official Memory** system (automatic memory only after active context fills; roughly 15 back-and-forths between memory updates thereafter; per-person, one-fact entries; pinned/user-added retention; early unpinned memories not sent; chat-message Save to memories; current Memory Manager UI). Replaced outdated 8–10-message batch guidance and the older pending-rollout explanation. Related Bot Creation, field placement, Example Dialogue, Persona, Lorebook Context and Rulebook Integration pages now explain changeable story state without claiming an undocumented prompt order.

Verified source pages (November 14, 2026): https://docs.spicychat.ai/product-guides/premium-features/memory ; https://docs.spicychat.ai/product-guides/premium-features/memory-manager ; https://docs.spicychat.ai/advanced/tokens-and-context ; https://docs.spicychat.ai/product-guides/creating-chatbots/advanced-settings ; https://docs.spicychat.ai/product-guides/creating-chatbots/personality .


## November 16, 2026 — Chat Appearance and Rulebook rollout

- `/bots/chat-appearance/`: new WIP guide based on SpicyChat's November 13 public release and the current official Chat Appearance documentation. Covers colors, six themes, 68 fonts, seven layouts, mobile/composer controls, speaker colors, saved/shared presets and visual-only hiding of OOC commands.
- `/bots/markdown-huds/`: explains the difference between native presentation settings, text-only roleplay HUDs and Rulebooks, plus optional browser-extension conflicts.
- `/rulebook/basics/`: records SpicyChat's November 10 official announcement that Rulebooks are available to everyone, including Free users; earlier paid/beta limits are historical.

Native Chat Appearance/extension compatibility recommendations are guidance, not a claim of successful app-wide testing. No user HTML/export was published.

Sources: https://docs.spicychat.ai/product-guides/character-chats/chat-appearance ; https://www.reddit.com/r/SpicyChatAI/comments/1xvhn4u/your_chat_your_way_chat_appearance_is_here/ ; https://www.reddit.com/r/SpicyChatAI/comments/1xssb1q/rulebooks_are_now_available_to_everyone/ .


## November 16, 2026 — DragonScript QoL companion guide

Added `/qol/` as a full WIP user guide. It is intentionally separate from SpicyChat's own creator manuals: QoL is an independently maintained optional extension and Android companion. The guide covers installation, feature groups, first-run settings, private/local data, optional cloud sync, native-vs-local Memory and Lorebooks, experimental creator tools, Rulebook diagnostics, backups, platform differences, and support workflow.

Source reviewed: `drachescript/spicychat-qol-extension` main at v0.2.84, `spicychat-qol-android` and `spicychat-qol-website`. Custom Lite and several Memory/Lorebook workflows remain experimental per upstream documentation. Nothing was changed in those QoL repositories; this commit modifies only `spicychat-guides`.

## Writing tone (November 16, 2026)

Use the tone of the site's own homepage and creator discussions, not polished corporate or generic AI-written guide copy. Plain, casual, readable English; short explanations with practical examples, natural contractions, and a little personality when appropriate. Lowercase conversational wording is fine. Avoid repetitive disclaimers, overly formal “best practices” framing, walls of perfectly parallel bullets and unexplained jargon. Keep exact feature names, limitations, links, and safety caveats accurate. Don't deliberately insert typos or turn the articles into Discord chat logs. The QoL guide was rewritten as the first full example; future edits should follow that style, and other guides can be reviewed individually rather than automatically rephrased en masse.

## November 16, 2026 — main creator-guide batch

Added `/bots/importing-characters/`, `/bots/avatar-images/` and `/bots/conversation-images/`. Rewrote the main Bot Creation, Character Fields, Greetings, Persona Basics, Lorebook Basics, Writing Style, Tagging/Implied Themes and Models & Generation Settings guides in a more casual, practical tone. The older V3/Qwen guide now explicitly distinguishes historical community experiments from current image tools.

The Troubleshooting hub has quick checklists for user control, Lorebook keywords, imports, model repetition and images, plus searchable links for the new pages. Guide cards and article pages now show one of three statuses: Checked, Needs review and Changes often. The All Guides list can filter by status.

The public character importer documentation only guarantees Name, Greeting and Personality prefill; advanced fields may need manual review. A PNG only carries card data if it is actually a character-card PNG. Third-party implied themes are not official SpicyChat tags. Older image documentation mentions model-specific behavior that may not represent newer generators.

Source check (November 16): https://docs.spicychat.ai/advanced/importing-characters ; https://docs.spicychat.ai/faqs ; https://docs.spicychat.ai/product-guides/creating-chatbots ; https://docs.spicychat.ai/product-guides/creating-chatbots/greeting ; https://docs.spicychat.ai/product-guides/creating-chatbots/personality ; https://docs.spicychat.ai/product-guides/creating-chatbots/tags ; https://docs.spicychat.ai/product-guides/premium-features/user-personas ; https://docs.spicychat.ai/product-guides/lorebook ; https://docs.spicychat.ai/product-guides/creating-chatbots/avatar ; https://docs.spicychat.ai/product-guides/premium-features/conversation-images ; https://docs.spicychat.ai/advanced/generation-settings ; https://docs.spicychat.ai/advanced/generation-settings/generation-presets .



## November 18, 2026 — official release notes review

The official SpicyChat Discord announcement from November 18 (screenshot supplied in the Docs & Guides conversation) reports **Text Meters**, **hidden individual Rulebook triggers**, and fixes for the Rulebook HUD, Story Clock and Editor. These are now noted in Rulebook Basics, Advanced and Templates. The Meters and movement documentation checked that day still describes the older meter types; do not invent Text Meter JSON fields, supported drivers or hidden-trigger visibility semantics until the editor/docs confirm them. These are current release announcements, not verified exported test files.

The same announcement gives a **Story Mode first look**: the player becomes a writer instead of acting as their Persona, and writer's notes steer the plot without appearing in story text. It is initially rolling out to some subscribers; no dedicated Story Mode document appeared in the official `llms.txt` index at review time. The OOC/Director Mode and Rulebook Integration guides explain the distinction without claiming those tools are interchangeable.

**Get A Taste context: 6K; True Supporter: 12K** per the November 18 release post. The official Tokens & Context page still showed the old 4K/8K numbers on November 18 and must not override the newer release. Paid-plan model picker now elevates frequently used models; GLM 5.3 Flash is available to True Supporter. The docs may lag the live model list.

Official docs checked: https://docs.spicychat.ai/llms.txt ; https://docs.spicychat.ai/product-guides/rulebooks/meters ; https://docs.spicychat.ai/product-guides/rulebooks/making-meters-move ; https://docs.spicychat.ai/product-guides/rulebooks/visibility-review-and-versions ; https://docs.spicychat.ai/advanced/tokens-and-context ; https://docs.spicychat.ai/product-guides/premium-features/ai-models .


## November 18, 2026 — Josh Explaining Tokens thread update

Expanded the Lorebook Basics and Lorebook Context/Tokens pages with Josh's sticky-note explanation and the practical difference between a fact being true and the character knowing it (John's death example). His updated text was pasted into the Docs & Guides conversation; no Discord deep link was provided, so we did not invent a new citation or publish the original thread text verbatim.

The maintained official Lorebook documentation currently confirms: keywords are checked in the last **four chat messages**, whether sent by the user or character; matched entries remain active for about **two turns**; repeated mentions extend activation; entries do not recursively trigger each other; the Lorebook budget is around **20% of the context window**. Those specifics replace the former unverified "roughly four messages" duration note. Old tier-specific token totals in the Lorebook docs may lag the November 18 subscription context upgrades.

Generation Settings now explains Top-P as *cumulative probability mass*, not a percentage of all possible words, and Top-K as a cap on the next-token candidate set, not a fixed character vocabulary. The guide now distinguishes Temperature from creativity/mood labels. Context, Story Continuity, Character Fields, Advanced Creation and "Stop speaking for user" now clarify that SpicyChat does not publicly guarantee Josh's approximate prompt ordering, the Greeting always being forgotten, a specific word being able to "enforce" behavior, or the "pink elephant" theory of negations.

Community observations and authoring suggestions are retained as suggestions rather than verified platform implementation or universal prompt rules. Sources checked: https://docs.spicychat.ai/product-guides/lorebook ; https://docs.spicychat.ai/advanced/generation-settings ; https://docs.spicychat.ai/advanced/tokens-and-context ; https://docs.spicychat.ai/product-guides/premium-features/memory ; https://docs.spicychat.ai/product-guides/creating-chatbots/advanced-settings .


## November 18, 2026 — user-provided chat-image guide exports

Reviewed two bulk exports: “General Guide for the Conversation Image Generator / Chat Image Generator” (40 messages, primarily Oct 30–Nov 1, 2026, Qwen) and “Chat Image Generator V2 Guide and Discussion — a guide from personal experience” (roughly 1,400 messages, 2025–May 2026). These are community discussions, not verified platform documentation; attached media are not copied to the site.

Updated `/bots/image-generation/` (Qwen/V3), `/bots/conversation-images/`, and `/bots/avatar-images/` for reference-image quality, a Private test-bot workflow, scene/clothing reminders, Persona-image option, multi-character limitations, composite masked-reference tests and experimental camera-angle advice. Added `/bots/legacy-v2-images/` to keep V2 LoRA/weighted-prompt observations from being confused with Qwen workflows.

Current official documents checked: https://docs.spicychat.ai/product-guides/premium-features/conversation-images ; https://docs.spicychat.ai/advanced/image-prompts ; https://docs.spicychat.ai/product-guides/creating-chatbots/avatar . The former still documents DreamShaper-8 and may lag the community's 2026 Qwen reports. Community hypotheses about training, input analysis and prompt internals are marked as unverified, with exact behavior to be tested in the live editor.

Community originals: https://discord.com/channels/1108377954389594236/1565620726843838485/1565620726843838485 ; https://discord.com/channels/1108377954389594236/1343317636888399884/1343317636888399884 .


## November 19, 2026 — full QoL and Archive guides; rendering and favicon fixes

Fixed the shared guide renderer's unescaped apostrophe that caused a JavaScript syntax error and blanked the QoL guide (and other dynamic guide pages). Validated the repaired source with JavaScript syntax compilation. Expanded the standalone /qol/ walkthrough to cover actual v0.2.87 main source features, including optional Archive Community Themes, Blocking Presets, the Memory/Context Keeper distinction, creator tools, verified exports, sync, Android and troubleshooting. GitHub experimental provider availability is deliberately not claimed for all users.

Added /archive/ for browsing public historical records, versions, status meanings, deleted bots/Lorebooks/Rulebook listings, Recovery Lab, Merge Lab, stats and public QoL integrations. Archive functionality and evidence limits were checked against drachescript/spicychat-archive's README and page definitions. No Archive or QoL repository files were modified.

Added the user-selected favicon https://spicychatqol.drache.uk/assets/icons/full_icon.jpg across all HTML pages. New pages should use the same icon. QoL and Archive guide pages contain their own readable fallback contents in HTML even if a future renderer script cannot load. A validation script checks static HTML icon coverage, JS syntax and guide catalog registration.

The official SpicyChat Rulebook Meters and movement guides still lacked Text Meters and hidden-trigger editor specifics, and no official Story Mode page existed in llms.txt when checked November 19. The Tokens & Context page still listed older 4K/8K tier values; the November 18 official Discord announcement remains the newer source for 6K/12K.


## November 20, 2026 — current tag reference and glossary

Rebuilt `/bots/tagging/` from Josh's full Tagging thread and the repository's creator-picker evidence. Eight collapsible categories contain short descriptions of all labels in the combined tag reference, with a page-local search control. This is paraphrased, not a verbatim reprint. The page distinguishes POV, NTR/cheating directions, official tag spellings, historical names and requested tags.

`tags.json` now combines the **90** labels captured on Oct 21 2026 in the SpicyChat v4.7.2 creator picker with **Specified POV**, additionally observed in a creator-supplied SFW selector reference preserved in the original Tagging & Discovery LLM Guide v2 (capture date unknown). This **91-name reference is NOT a complete live November picker verification**; the official docs do not list all selector options. Historical Step-Family stays outside the selectable reference, while Archive intentionally preserves it for old bot search. DILF, Robot, Kemonomimi and DeadDove remain requested/unverified.

Sources: https://docs.spicychat.ai/product-guides/creating-chatbots/tags ; https://support.spicychat.ai/support/solutions/articles/153000260676-my-character-has-a-low-quality-tag ; https://github.com/drachescript/spicychat-guides/blob/main/llm/originals/Tagging%20%26%20Discovery%20LLM%20Guide%20v2.txt ; https://discord.com/channels/1108377954389594236/1235507803217723444/1235507803217723444 .


## November 22, 2026 — official staff clarification review

Checked SpicyChat's official documentation index, Rulebook Meters, Making meters move, Tokens & Context, Personas and Lorebooks. Text Meters / per-trigger hiding remain absent from detailed Rulebook docs, and the Tokens & Context page still lists older 4K/8K paid-tier figures, whereas the official November 18 Discord release announced 6K/12K. Do not replace the newer release numbers with the stale docs or fabricate undocumented meter inputs.

SpicyChat staff replied on November 19:
- Story Mode is rolling out randomly to subscribers; directions are hidden by default and its Suggest button presents three LLM-generated story directions. Added an explicitly early-release `/bots/story-mode/` guide and clarified its relationship to OOC/Director Mode.
- Persona Lorebooks entered beta. The staff reply said there are no current plans to increase the Persona limit requested in the thread, but did not publish a Persona Lorebook editor, limits or complete priority/trigger rules. The Persona, Lorebook and integration guides call this beta only.
- Individual messages, generated conversation images included, can be deleted from the latest website's message menu or through long press on the official Android app. Added the steps to Conversation Images, separate from QoL.

Official staff sources: https://www.reddit.com/r/SpicyChatAI/comments/1xzuclo/comment/19sv2ubtl7heo/ ; https://www.reddit.com/r/SpicyChatAI/comments/1xztj82/comment/19sv0h1qao5hf/ ; https://www.reddit.com/r/SpicyChatAI/comments/1y08njr/comment/19svf7wdbjxpe/ . Documentation: https://docs.spicychat.ai/llms.txt ; https://docs.spicychat.ai/product-guides/rulebooks/meters ; https://docs.spicychat.ai/product-guides/rulebooks/making-meters-move ; https://docs.spicychat.ai/advanced/tokens-and-context ; https://docs.spicychat.ai/product-guides/premium-features/user-personas ; https://docs.spicychat.ai/product-guides/lorebook .

## November 24, 2026 — Archive for Dummies recovery walkthrough

Added `/archive/for-dummies/` based on the uploaded Archive for Dummies page and the current Archive repository's `guide/index.html`. This new practical tutorial complements the general `/archive/` guide. It covers finding bot IDs, searching with only a name/picture, checking Archive evidence and old versions, saving private chat exports, exact Recovery Lab workflow, draft provenance, making a new character, Lorebook/Rulebook limits and common problems.

The guide clearly distinguishes reconstruction from undeleting: Archive cannot restore the original bot ID, chat, private definition or platform moderation status. Chat parsing is local according to the Archive source; optional external AI sharing is separately identified. Added a static full-content fallback, links from the existing Archive guide and Troubleshooting, and the established site-wide favicon. Only `spicychat-guides` is changed.

## November 24, 2026 — Archive for Dummies detailed expansion

Expanded `/archive/for-dummies/` into a comprehensive walkthrough with source-verified Recovery Lab behavior: gathering original evidence; search-by-ID and without-ID paths; archived versions and eight-field readiness; image URLs and picture download; accepted chat file formats, the 20 MB import limit, message preview/roles, OOC and regenerated-message switches; bounded conversation sampling; faithful vs personalized recovery; offline Quick Draft and Expand; optional Browser AI; endpoint/consent/privacy for External AI; prompt-building; evidence provenance; the working editor's restore actions; export-package, field JSON, Character Card V2 JSON/PNG and image failure paths; a fictional worked example; detailed troubleshooting; and a final checklist.

Implementation sources read from `drachescript/spicychat-archive`: `guide/index.html`, `assets/recovery.js`, `assets/recovery-tools.js`, `assets/recovery-local.js`, `assets/recovery-assistant.js` and Recovery Lab tests. Importantly, source says the prompt takes a bounded conversation sample rather than every imported message, and the recovery package excludes raw messages while derived field contents may still contain private details. Existing page route and guide links are preserved. Only `spicychat-guides` changes.


## December 23, 2026 evidence update
- Public desktop QoL v0.3.33, Android v0.1.89+167 and Toolkit v1.3.8 verified from release/source records; not live device acceptance or browser-store parity.
- Archive optimization v59 processes 768/768 stored shards (1,518,938 records), versus v37's partial 540/768; not a live census. Statistics directory lists 27 datasets, and For You coverage is incremental. See the current guide sections for exact timestamps and denominators.
- Both official documentation domains returned HTTP 403 in the live review browser. Indexed official guidance was checked, but incompatible tier tables and unresolved staff questions remain qualified. No new native runtime or Rulebook import/playtest claims, telemetry or private data publication.
