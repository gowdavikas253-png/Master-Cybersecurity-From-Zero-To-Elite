export const DISCLAIMER_ACK_KEY = 'kataksh_range_disclaimer_ack_v1';

export const DISCLAIMER_TITLE = 'Educational Purpose & AI-Generated Content Disclaimer';

export const DISCLAIMER_PARAGRAPHS: string[] = [
  'This website is an AI-generated educational resource created for learning and demonstration purposes only.',
  'The Virtual Cyber Range, terminals, and lab environments shown on this site are simulations and do not provide real interactive systems.',
  'No real systems are provisioned or attacked. All content is intended solely for educational awareness.',
  'For real hands-on practice, please use the linked official platforms (TryHackMe, PortSwigger Academy, etc.).',
  'The creators assume no responsibility for any misuse of the information presented.',
];

export function hasAcknowledgedDisclaimer(storage: Pick<Storage, 'getItem'> | null | undefined): boolean {
  if (!storage) return false;
  try {
    return storage.getItem(DISCLAIMER_ACK_KEY) === 'true';
  } catch {
    return false;
  }
}

export function acknowledgeDisclaimer(storage: Pick<Storage, 'setItem'> | null | undefined): void {
  if (!storage) return;
  try {
    storage.setItem(DISCLAIMER_ACK_KEY, 'true');
  } catch {
    // ignore storage quota or privacy-mode errors
  }
}
