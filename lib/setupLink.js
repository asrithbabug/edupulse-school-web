'use client';

/**
 * After creating a parent or staff login: when no email could be sent (many
 * parents have none), show the set-password link so the admin can share it,
 * e.g. on WhatsApp.
 */
export async function shareSetupLink(result, who) {
  const setup = result?.password_setup;
  if (!setup || setup.email_sent) return;

  const loginId = result?.student?.id || result?.staff?.id;
  const link = setup.setup_link;

  try {
    await navigator.clipboard.writeText(link);
    alert(
      `Saved. ${setup.message}\n\nLogin ID: ${loginId}\n` +
        `The ${who}'s setup link (valid 72 hours) has been copied to your clipboard.`,
    );
  } catch {
    // Clipboard access can be blocked on HTTP or by browser permissions.
    window.prompt(
      `Copy this setup link and share it with the ${who} (valid 72 hours):`,
      link,
    );
  }
}
