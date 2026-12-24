/** Enquiry for VibeCode Rescue. Shared by the form, its browser script and the agent files,
 *  so it imports nothing: the whole module ships to the browser. */
export const rescueSubject = 'VibeCode Rescue: app assessment request';

export interface RescueField {
  id: 'name' | 'application' | 'technology' | 'stage' | 'problems' | 'outcome' | 'budget' | 'timeline';
  label: string;
  hint?: string;
  required?: boolean;
  multiline?: boolean;
  options?: string[];
  maxLength?: number;
  autocomplete?: 'name';
}

export const rescueFields: RescueField[] = [
  { id: 'name', label: 'Your name', required: true, maxLength: 100, autocomplete: 'name' },
  { id: 'application', label: 'Your application', hint: 'What it does, and a link if it is online.', required: true, maxLength: 300 },
  { id: 'technology', label: 'Technology', hint: 'The AI tool you used, and the framework, database and hosting if you know them.', maxLength: 300 },
  { id: 'stage', label: 'Where it is today', options: ['Not launched yet', 'Live, and something is broken', 'Live, and struggling to scale', 'Live, and needs ongoing maintenance'] },
  { id: 'problems', label: 'Current problems', hint: 'What goes wrong, and when. Plain words are fine.', required: true, multiline: true, maxLength: 1200 },
  { id: 'outcome', label: 'Desired outcome', hint: 'What should be true when this is done?', multiline: true, maxLength: 600 },
  { id: 'budget', label: 'Budget', hint: 'A range and currency, or “not sure yet”.', maxLength: 100 },
  { id: 'timeline', label: 'Timeline', hint: 'Any date you are working towards.', maxLength: 100 },
];

export type RescueEnquiry = Partial<Record<RescueField['id'], string>>;

export function buildRescueBody(values: RescueEnquiry): string {
  const answers = rescueFields.map((f) => `${f.label}:\n${values[f.id]?.trim() || 'Not specified'}`);
  return `Hi Mursaleen,\n\nI would like an assessment of my application.\n\n${answers.join('\n\n')}\n`;
}

export function buildRescueMailto(email: string, values: RescueEnquiry): string {
  // Mail apps expect CRLF line breaks in a mailto body (RFC 6068).
  const body = buildRescueBody(values).replace(/\r?\n/g, '\r\n');
  return `mailto:${email}?subject=${encodeURIComponent(rescueSubject)}&body=${encodeURIComponent(body)}`;
}

/** JSON Schema of the same fields, for /openapi.json. */
export const rescueEnquirySchema = {
  title: 'AppRescueEnquiry',
  type: 'object',
  required: rescueFields.filter((f) => f.required).map((f) => f.id),
  properties: Object.fromEntries(
    rescueFields.map((f) => [f.id, { type: 'string', description: [f.label, f.hint].filter(Boolean).join('. '), ...(f.options && { enum: f.options }) }]),
  ),
};
