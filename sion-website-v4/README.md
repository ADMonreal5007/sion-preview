# Sion Erectors — homepage concept

No frameworks, packages, or build commands. The video embeds and form submission use external services. Open index.html in a browser for visual review, or serve through a local HTTP server for form testing. The separate `sion-preview-v4.html` outside this source package is an all-in-one review copy.

## Deployment
1. Upload index.html, styles.css, script.js, and assets/ to a GitHub repository root.
2. Connect the repository to a static host that permits the intended commercial use (e.g., Cloudflare Pages). Select no framework, no build command, and the repository root as output directory.
3. Add your custom domain through the hosting dashboard and follow its DNS instructions.

## Test the inquiry form
- The form uses a normal HTTPS POST to FormSubmit.co, with reCAPTCHA left enabled and the provider’s confirmation page. No API key or backend is needed.
- The temporary recipient is angelomonr@gmail.com; email subject: Sion Erectors — TEST project inquiry.
- Publish the site or serve it over HTTP(S). Submit a sample inquiry, check the test inbox (including spam), click the FormSubmit activation link, then submit another sample to verify delivery. Opening the local HTML file directly is for visual review only.
- The email address is visible in public HTML until replaced with the opaque endpoint provided in the activation email. Replace it before sharing publicly if desired. Do not use real customer information in the demo; FormSubmit processes and retains submission data under its own terms.
- GitHub Pages can be used for a design demonstration subject to its terms; use a static host permitting commercial use for the production business site.
- Both HTML versions include noindex/nofollow for the preview. This is not access control. Remove the directive when launching the approved site.

## Before publishing
- Confirm that Sion Erectors is the correct client and verify the business name, phone, location, project descriptions, and all proposed marketing copy. Phone and email were supplied by the user; the city still requires confirmation.
- Replace the original concept wordmark with the official logo when available. The user prefers retaining the architectural SVG illustration unless the client requests a change; it remains labeled as an illustration. Replace five small crops from the user's screenshot with original project photographs. Confirm rights for public use.
- Two user-supplied YouTube testimonials display remote YouTube thumbnails (with a styled fallback if unavailable). On HTTP(S), clicking loads a privacy-enhanced iframe using strict-origin-when-cross-origin; direct YouTube links remain available. Local file previews open YouTube directly to avoid missing-referrer error 153. Verify actual playback and embedding permissions on the deployed site.
- Replace the test destination with the client’s approved email or opaque endpoint, configure and verify delivery, review privacy disclosures and test spam protection. The live test email has not been activated or verified.
- Review accessibility, performance, SEO, privacy requirements, and cross-browser compatibility after production content and integrations are added.

Design is original, based on the dark/corporate construction aesthetic described on the public Trilonex marketplace listing. The linked interactive Webflow preview and client's live site could not be inspected. No template code or assets were copied.
