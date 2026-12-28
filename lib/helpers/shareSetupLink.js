'use client';

/** Copies a new user's password setup link so the admin can share it. */
export async function shareSetupLink(result, personType) {
  const setup = result?.password_setup;
  if (!setup || setup.email_sent) return;

  const loginId = result?.student?.id || result?.staff?.id;
  const link = setup.setup_link;

  try {
    await navigator.clipboard.writeText(link);
    alert(
      `Saved. ${setup.message}\n\nLogin ID: ${loginId}\n` +
        `The ${personType}'s setup link (valid 72 hours) has been copied to your clipboard.`,
    );
  } catch {
    window.prompt(
      `Copy this setup link and share it with the ${personType} (valid 72 hours):`,
      link,
    );
  }
}
