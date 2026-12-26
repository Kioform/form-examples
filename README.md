# Kioform form examples

Small integration examples for websites that need to receive contact form submissions without operating a form-processing backend.

## Plain HTML — run locally first

Requires Node.js 20+ and no npm dependencies.

```sh
node mock-server.mjs
```

Open http://127.0.0.1:4173. Submit dummy values to exercise the form. The mock binds only to loopback, does not email or store submissions, and is not a production server.

```sh
node --test test/mock.test.mjs
```

The test verifies native POST markup, required fields, labels, honeypot structure, and mock responses for successful, invalid and spam submissions. It does not send requests to Kioform.

## Use a real Kioform endpoint

1. Create an endpoint form in your own Kioform workspace.
2. Copy its public **submission URL** (not the hosted form share URL or a private API key).
3. Replace the form's `action="/submit"` in `index.html` with that HTTPS URL.
4. Host the page with your static website provider; test with a dedicated form and dummy data, then verify the submission and notification configuration. Avoid putting secrets in browser code.

See the [HTML contact form guide](https://kioform.com/blog/html-contact-form-without-backend) and [Kioform documentation](https://docs.kioform.com/).

## Next.js App Router

Copy [nextjs/app/contact/page.tsx](nextjs/app/contact/page.tsx) into an existing Next.js App Router application. Set `NEXT_PUBLIC_KIOFORM_SUBMISSION_URL` in your project environment to the public HTTPS submission URL. Run your project's existing development and build commands; the page uses a native HTML POST and no API route.

For inline AJAX response handling, see the [React and Next.js guide](https://kioform.com/blog/react-nextjs-contact-form). This copyable Next.js example is not an independently built Next.js project; verify it in your project's framework version before deploying.

## Validation and scope

The HTML markup and local mock HTTP test pass; full browser E2E and Next.js compilation have not been run in this environment. The mock is a teaching aid, not an implementation of Kioform's complete endpoint contract. No private source, credentials, production form IDs, or customer data are included. Never commit a private API key. 

MIT license applies to these example files only, not to Kioform's proprietary application.
