# ViewLingo Changelog

## Version 3.5.1 (December 22, 2026 KST)

- Turn on Click Through in the toolbar to select a dialogue option or use the app beneath a translation. Press Esc once to bring the controls back.
- Large translation areas now resize smoothly.
- Retry a capture after a temporary error.

## Version 3.5.0 (December 13, 2026 KST)

- Save phrases from Translation History and find them again by original text or translation.
- Choose a practice language in Daily Mission. Saved phrases and review dates stay on this Mac after the capture expires.
- Improved first-time setup and restarting translation after language-pack installation.

## Version 3.4.0 (December 3, 2026 KST)

- Live clears the previous translation sooner when game dialogue changes and fits longer translations within tables more reliably.
- Connect to LM Studio or Ollama on the same Mac and choose an engine for Live.
- Preview the original capture and translated overlay side by side before choosing and redacting images for a quality report.

## Version 3.3.0 (November 20, 2026 KST)

Choose a connected service for screen captures after you approve text sharing. If it’s unavailable, ViewLingo uses Apple Translation. On supported Macs, you can also compare translations with Apple Private Cloud Compute.

## Version 3.2.0

• Try optional AI translation comparison without an API key, with up to 10 requests a day on this Mac in supported regions. Availability may change; when the trial is unavailable, your existing Apple translation remains available.
• Simplified translation connections and made context and terminology easier to select before sending.
• Added optional OpenAI translation comparison with your own API key in supported App Store regions. Review text before sending; API charges are separate. Apple translation and Live stay on-device.
• Fixed missing covers over original text when a translation uses fewer lines, and clipped translation endings in dense paragraphs.
• Reduced missed and duplicate text in some complex photo backgrounds and kept separate Korean instructions from being combined.
• Fixed a case where a Live translation did not reappear after its previous display was cleared.
• Improved OCR startup preparation with a separate warmup request, keeping warmup out of the screen-reading request queue.
• Added progress and cancellation guidance when initial text recognition takes longer. First-use model preparation may still take time.
• Stopped repeated capture requests after a macOS denial and avoided unnecessary Screen Recording permission reset instructions.
• Improved cleanup of ongoing work when closing a capture window or quitting the app.

## Version 3.1.0

• Live keeps reading the screen while a caption is being translated, so it can pick up the next line sooner.
• Fixed capture stopping when you move or resize the viewfinder during its first translation. Results from an earlier position no longer appear after moving.
• Improved column boundaries in tables and multi-column text, and the separate translation window stays in place while new text is read.
• Improved recognition of short words on macOS 27 and alignment of Arabic text in the separate translation window.
• Use Help → Report a Problem to review a report, hide sensitive parts of an image, then open a mail draft or save a file.
• Use Shortcuts to translate an image on your Mac and pass the original and translated text to the next action.

## Version 3.0.0 (October 30, 2026 KST)

[Watch the ViewLingo 3.0 launch videos](https://viewlingo.foundby.kr/releases/viewlingo-3-0)

- Compare the original, Apple and optional DeepL translations side by side, choose your wording and copy the result. Start from the viewfinder or translation history
- Manage saved glossaries in DeepL settings, and choose the scene context and preferred terms for each comparison. Your key stays in Keychain, with a local monthly character limit
- Drag to add, reorder or remove languages. Refreshed settings and compact viewfinder controls make the next action easier to find; navigation and toolbars use native glass on macOS 26 and later
- Explore the translation glass with interactive onboarding examples, alongside a refreshed glass-inspired app icon

Default screen translation and Live stay with Apple on your Mac. Optional DeepL requires your own API key, a separate API account and internet; service charges may apply. Only text you explicitly request is sent, never screen images. See the [Privacy Policy](https://puritysb.github.io/ViewLingo/privacy.html).

## Version 2.6.1 (October 2026)

- Find and browse translation history more easily with full-text search across originals, translations and QR contents, plus improved keyboard navigation
- Fixed the 50-session limit when unlimited history is selected, and improved messages when history cannot be read, saved or deleted
- Added clearer feedback for failed or cancelled language-pack downloads, with a way to retry the affected language pair
- Fixed outdated results appearing after changing languages or text filters during Live translation. Colour and background changes now apply to translations already on screen

## Version 2.6.0 (October 13, 2026 KST)

- Read the original text and translation together in a separate window, or above or below your selected area. Choose your preferred display in Settings
- Fixed cases where Live translation kept showing an older translation after a new result was ready, including when text moved on screen
- Improved translation recovery when waking your Mac or returning to the app

## Version 2.5.4 (October 9, 2026 KST)

- Updated App Store previews to show area selection, translation and Live updates at real speed
- Added before/after screenshots and restored document, selection and Live-subtitle examples

This release updates the Store media. App behavior, translation, OCR and privacy are unchanged from 2.5.3.
The long-sleep translation failure in [#24](https://github.com/puritysb/ViewLingo/issues/24) remains under investigation.

## Version 2.5.3 (October 7, 2026 KST)

- Added Russian interface, permission text and App Store localization
- Improved language settings, localized history, translation-style previews and support links
- Made the first-translation guide clearer and gave Quick Start keyboard focus
- Fixed opening Settings from the menu bar; kept the capture shortcut on one line
- Quick Start and the optional rating link are in Settings > General
- Improved eligibility for review requests while retaining frequency limits and avoiding interruptions

Translation, OCR, Live mode and privacy behavior are unchanged from 2.5.2.
The long-sleep translation failure in [#24](https://github.com/puritysb/ViewLingo/issues/24) remains under investigation.

## Version 2.5.2 (October 2, 2026)

### Live Mode & Display
- Live translations stay perfectly still while the screen doesn't change, and swap cleanly the moment it does
- Every viewfinder now shows the Live button from the start
- Live, Retry and Close sit in a compact bar just outside the viewfinder, so they never cover the text you are reading ([#27](https://github.com/puritysb/ViewLingo/issues/27)); Live turns red while it is running
- Long translations keep their paragraph layout, and previous text is fully cleared on every update
- Live stays aligned when you move a viewfinder between displays with different resolutions
- Long, busy Live sessions stay well within their memory limit

### Recognition
- Tables, menus and label-and-value layouts are translated cell by cell
- Sharper Japanese and Korean recognition on macOS 27
- Malay text is recognized and translated reliably

### Setup & Settings
- Step-by-step help for turning on Screen Recording, and the Quick Start guide opens right under the menu bar on Macs with a crowded menu bar
- Translation history now follows the 7-day retention shown in Settings: if you never changed this setting, entries older than 7 days are removed. Choose "Unlimited" in Settings to keep everything
- New "Rate ViewLingo…" menu item; the app may occasionally ask for a rating after you close a viewfinder

The long-sleep translation failure in [#24](https://github.com/puritysb/ViewLingo/issues/24) is still under investigation.

## Version 2.5.1 (September 28, 2026)

- Fewer brief translation pauses caused by temporary delays
- Progress indicators and overlays are cleared when a translation fails
- Quick Start stays on the correct display, including secondary and full-screen displays
- The shortcut test distinguishes observed secure input, such as a password field, from a shortcut that was not detected
- Fixed interface text and layout in Settings, the menu bar and onboarding; added Brazilian Portuguese interface support
- Improved automatic recovery when a previously working language pair is reported unavailable

The long-sleep translation failure in [#24](https://github.com/puritysb/ViewLingo/issues/24) is still under investigation;
this release has not been confirmed to resolve that reported condition.

## Version 2.5.0 (September 2026)

### Languages
- Search languages in Settings by their name in your app language, their own name, or their code, and add them straight from the results
- Your chosen regional English target (for example British English) is kept instead of falling back to a default
- Regional source variants that recognize text the same way are shown as one choice; Simplified and Traditional Chinese stay separate
- Clearer guidance for choosing screen languages and downloading language packs in Settings and first-run setup

### Live Mode & Display
- When the original text changes, the previous Live translation is removed instead of being reused for the new text
- Translucent translated text is drawn once, with a cleaner outline, so letters no longer look doubled

## Version 2.4.4 (September 2026)

- Close, Retry and Live stay available when a selected area contains no text
- More reliable switching between Live translation, Retry and resizing
- Settings, permission prompts and language-pack downloads stay reachable while a translation window is open
- Setup restores your progress and language choices, including after a cancelled download

## Version 2.4.3 (September 2026)

- Fixed removed text sometimes remaining visible during Live translation
- Target-language regional variants are organized into submenus, keeping every supported choice
- New shortcut test, and a way to reopen Quick Start without resetting settings
- Quick Start can start a translation directly, with clearer Screen Recording permission guidance

## Version 2.4.2 (September 2026)

- Better recognition of small and vertical text in wide selections
- Escape reliably cancels screen-region selection
- Translated text is no longer shrunk when there is enough room
- Stronger text contrast on translucent overlays, including small text
- More consistent results when text changes during Live translation

## Version 2.4.1 (September 2026)

- Better readability on dark screens and when the background changes during Live translation
- Old translations no longer stay visible after the text disappears from the screen
- Automatically detected languages keep their result instead of being translated again and again
- Better paragraph wrapping, with access to the full text of longer translations
- Optional masking of the original text that respects your transparency settings
- Less waiting when the translation service stops responding, with an automatic retry

## Version 2.4.0 (August 2026)

### Viewfinder
- **Lock mode**: lock the viewfinder from the menu bar and every click and drag passes through to the app underneath — scroll the page or use video controls while Live translation keeps running on top. Esc once unlocks, twice closes
- Resizing now only happens in a narrow band along the border, so moving the viewfinder no longer turns into resizing
- The viewfinder no longer sits over the macOS menu bar

### Languages & Setup
- The language-pack download prompt only appears for languages on your list, and remembers when you decline
- First-run setup no longer blocks until every language pack is installed — start with what you have and download packs in-app

### Live Mode
- Fixed a case where a translation that had just finished was discarded instead of shown
- Overlays now adapt to dark content: on dark video or dark-mode pages, the translation band renders dark with light text instead of a light band with black text

## Version 2.3.0 (July 2026)

### Languages
- Language lists now show each language's own name alongside its name in your app language (e.g. "ไทย (Thai)")
- Fixed a stale cache that could hide supported languages behind a short fallback list — the likely cause of "please add Russian/Turkish" reports for languages that already worked
- Language pack installs are now picked up as soon as you return from System Settings
- Source-language list shows one row per language instead of one per regional variant (nine rows for English alone)
- Japanese is no longer mistaken for Traditional Chinese — everyday kanji no longer count as evidence of Chinese

### Performance
- First translation is faster: translation models now warm up at app launch with your actual language configuration
- Translations stream in as they finish instead of waiting for the whole capture, so dense screens fill in progressively
- Live Mode is calmer on video: capture pacing and re-translation debounce adapt to sustained high-change content, reducing flicker and heat
- Live Mode only re-translates changed segments; cached results render immediately

### Improvements
- When a missing language pack silently blocks translation, ViewLingo now says which languages are needed and offers to open the settings
- The rating prompt no longer appears on top of a fresh translation

## Version 2.2.0 (May 2026)

### Performance
- Faster capture: the viewfinder region is captured directly instead of cropping a full-screen shot
- Parallelized batch translation
- Live Mode: adaptive capture cadence, fewer redundant overlay refreshes
- Settings window renders only the active tab

### Bug Fixes
- Wrapped lines of a sentence are merged before translation, while lists, menus and tables keep their structure
- Live Mode overlays stay readable on varied content (stricter contrast threshold, minimum background opacity)
- Viewfinder windows no longer hide behind other app UI in more cases
- Fixed false translation-cache hits from over-aggressive key normalization

## Version 2.1.0 (February 2026)

### New Features
- **Vertical Text Rendering**: Full CJK vertical text support with automatic direction detection and Latin text rotation
- **Adaptive Font Sizing**: Smart font fitting for readable translations even with verbose language pairs (e.g., Japanese to English)
- **Control Double-Tap Shortcut**: fn+Control double-tap to instantly create a viewfinder with previous size
- **Table Layout Detection**: Automatic table structure recognition with preserved row/column layout

### Performance Improvements
- Dramatically faster text rendering with optimized font fitting engine
- Faster overlay updates with improved segment matching
- Instant translation response with optimized capture pipeline
- Improved memory management and view pool efficiency

### Bug Fixes
- Fixed Live mode text becoming invisible on dark backgrounds
- Fixed Live mode overlay backgrounds showing dense gray instead of matching page content
- Fixed Live mode empty text boxes and transparent background issues
- Fixed pixel-to-point coordinate conversion for more accurate overlays
- Fixed viewfinder corner clipping visual artifacts
- Normalized overlay text alignment for cleaner appearance

### UI/UX Improvements
- Improved overlay background opacity (70%) for better readability
- Clean rounded corners on all viewfinder layers
- Multiple keyboard shortcut options (configurable in Settings)

## Version 2.0.0

v2.0 Major Improvements:

macOS Compatibility &amp; Design

Fixed crashes on the latest macOS
• Resolved stability issues on macOS 26 for a seamless experience.

Refined viewfinder design
• Updated to match the latest macOS style with a cleaner, more transparent look.

Stability Enhancements

Improved Live Mode reliability
• Fixed issues where Live Mode could freeze or restart during long sessions.

Removed translation overlay ghosting
• Eliminated lingering text artifacts for a clearer view.

Performance Optimization

Better memory efficiency
• Runs faster and smoother with less system resource usage.

Smarter translation efficiency
• Reduced duplicate translation calls for quicker results.

Update to ViewTrans 2.0 now and enjoy optimized stability and design on the latest macOS!

## Version 1.2.0 (August 2025)

### Bug Fixes
- Fixed screen capture resource leak that could interfere with other screen sharing apps
- Fixed viewfinder not showing translations after quick creation
- Resolved race condition during viewfinder initialization

### Stability Improvements
- Improved memory management and resource cleanup
- Enhanced concurrency handling for more reliable operation

## Version 1.1.0 (August 2025)

### Performance Improvements
- Dramatically improved Live mode performance
- Reduced memory usage by up to 60%
- Better handling of streaming content

### Bug Fixes
- Fixed Japanese text detection in Live mode
- Fixed viewfinder getting stuck after force stop
- Fixed infinite loading on video sites
- Improved keyboard shortcut reliability

### Enhancements
- Better support for small text and subtitles
- More stable Live mode for extended use
- Clearer error messages and helpful tips

## Version 1.0.0 (July 2025)

### Initial Release
- Viewfinder translation with AR overlay
- Live translation mode
- Support for 10 languages
- 100% on-device privacy
- Native macOS design
