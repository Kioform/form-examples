// Copy into an existing Next.js App Router project.
// This native HTML POST does not require a client component or API route.
export default function ContactPage() {
  const endpoint = process.env.NEXT_PUBLIC_KIOFORM_SUBMISSION_URL;
  let valid = false;
  try {
    valid = Boolean(endpoint && new URL(endpoint).protocol === 'https:');
  } catch {
    // Leave the form unconfigured rather than sending to a relative URL.
  }
  if (!valid) {
    return <main><h1>Contact us</h1><p>Set NEXT_PUBLIC_KIOFORM_SUBMISSION_URL to your public HTTPS submission endpoint.</p></main>;
  }
  return (
    <main>
      <h1>Contact us</h1>
      <form action={endpoint} method="post">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required />
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required />
        <input name="website_url" tabIndex={-1} autoComplete="off" hidden />
        <button type="submit">Send message</button>
      </form>
    </main>
  );
}
