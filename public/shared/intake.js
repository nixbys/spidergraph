// Threat-profile intake: turns the Playbook's Section 0 answers into a suggested
// Stack Builder tier, the domains to start with, a one-line summary and a Markdown
// copy the reader can keep. Pure functions only (no DOM, no storage), so
// test/intake.test.js covers them; public/pages/privacy-stack-builder.js and
// public/pages/home.js do the rendering and saving.
//
// Section 0 of the Playbook is the single source for the questions: a change in
// its wording or options means a change in INTAKE_QUESTIONS here.
/* exported INTAKE_QUESTIONS, INTAKE_DOMAINS, suggestFromIntake, intakeMarkdown, intakeIsOld */

const INTAKE_QUESTIONS = {
  protect: {
    q: 'What you protect (pick up to 3)',
    options: {
      identity: 'Identity',
      financial: 'Financial access',
      location: 'Location',
      communications: 'Communications',
      source: 'Source material',
      reputation: 'Reputation',
    },
  },
  adversary: {
    q: 'Who might target you (adversary)',
    options: {
      opportunistic: 'Opportunistic (data brokers, bots, scammers)',
      targeted: 'Targeted (a specific person, such as a stalker or competitor)',
      state: 'State-level',
    },
  },
  cost: {
    q: 'What failure would cost (cost of failure), for each thing you protect',
    options: {
      low: 'Low (spam, annoyance)',
      high: 'High (money, physical safety)',
    },
  },
  friction: {
    q: "How much hassle you'll accept (friction tolerance)",
    options: { low: 'Low', medium: 'Medium', high: 'High' },
  },
  budget: {
    q: 'Budget',
    options: {
      free: 'Free only',
      some: 'Some spend',
      nolimit: 'No fixed limit',
    },
  },
};

// Stack Builder domain -> Playbook section number and anchor.
const INTAKE_DOMAINS = {
  'Identity & Accounts': { n: 1, anchor: '1-identity-account-foundation' },
  Authentication: { n: 2, anchor: '2-authentication-hardware-security' },
  Endpoint: { n: 3, anchor: '3-operating-systems-endpoint' },
  Network: { n: 4, anchor: '4-network-infrastructure' },
  Communications: { n: 5, anchor: '5-communications' },
  Data: { n: 6, anchor: '6-data-storage-backup' },
  Financial: { n: 7, anchor: '7-financial-transactional' },
  'Digital Footprint': { n: 8, anchor: '8-osint-digital-footprint' },
};

// Which domains protect each asset, most direct first.
const PROTECT_DOMAINS = {
  identity: ['Identity & Accounts', 'Authentication'],
  financial: ['Financial', 'Identity & Accounts'],
  location: ['Digital Footprint', 'Endpoint'],
  communications: ['Communications', 'Endpoint'],
  source: ['Data', 'Communications'],
  reputation: ['Digital Footprint', 'Identity & Accounts'],
};

// The Playbook's closing note: with nothing else to go on, start with accounts,
// two-factor login and your public footprint.
const DEFAULT_DOMAINS = [
  'Identity & Accounts',
  'Authentication',
  'Digital Footprint',
];

const TIER_NAMES = { 1: 'Budget', 2: 'Mid', 3: 'No-Limit' };

// answers: { protect: [ids], adversary, cost: {id: 'low'|'high'}, friction, budget }
// Any answer may be missing (skipped). Returns { tier, tierName, domains, summary }.
function suggestFromIntake(answers) {
  const a = answers || {};
  let tier = { free: 1, some: 2, nolimit: 3 }[a.budget] || 2;
  // Section 0: most people only face opportunistic threats, and over-engineering
  // for more wastes money; a high-friction setup gets abandoned.
  if (a.adversary === 'opportunistic' || a.friction === 'low')
    tier = Math.min(tier, 2);

  const order = Object.keys(INTAKE_DOMAINS);
  const score = {};
  const add = (d, n) => {
    score[d] = (score[d] || 0) + n;
  };
  const picks = (a.protect || []).filter((p) => PROTECT_DOMAINS[p]).slice(0, 3);
  for (const p of picks) {
    const weight = a.cost && a.cost[p] === 'high' ? 2 : 1;
    PROTECT_DOMAINS[p].forEach((d, i) => add(d, i === 0 ? weight * 2 : weight));
  }
  if (a.adversary === 'opportunistic') add('Identity & Accounts', 1);
  if (a.adversary === 'targeted') add('Digital Footprint', 1);
  if (a.adversary === 'state') {
    add('Communications', 1);
    add('Endpoint', 1);
  }
  let domains = Object.keys(score)
    .sort((x, y) => score[y] - score[x] || order.indexOf(x) - order.indexOf(y))
    .slice(0, 3);
  if (!picks.length) domains = DEFAULT_DOMAINS.slice();

  const who =
    {
      opportunistic: 'Opportunistic threats',
      targeted: 'Targeted threats',
      state: 'State-level threats',
    }[a.adversary] || 'Threats not specified';
  const summary = `${who}, ${TIER_NAMES[tier]} tier: start with ${domains.join(', ')}`;
  return { tier, tierName: TIER_NAMES[tier], domains, summary };
}

function intakeIsOld(takenISO, now) {
  if (!takenISO) return false;
  const taken = new Date(takenISO);
  const limit = new Date(taken);
  limit.setMonth(limit.getMonth() + 6);
  return (now || new Date()) > limit;
}

// The "write it down" copy Section 0 asks for.
function intakeMarkdown(answers, result, takenISO, playbookUrl) {
  const a = answers || {};
  const label = (key, v) =>
    (v && INTAKE_QUESTIONS[key].options[v]) || 'Skipped';
  const protect = (a.protect || []).map(
    (p) =>
      `${INTAKE_QUESTIONS.protect.options[p]} (cost of failure: ${label('cost', a.cost && a.cost[p])})`,
  );
  const lines = [
    '# My threat model',
    '',
    `Taken on ${takenISO.slice(0, 10)}. Revisit every 6 months (Playbook Section 0).`,
    '',
    `## ${INTAKE_QUESTIONS.protect.q}`,
    '',
    ...(protect.length ? protect.map((p) => `- ${p}`) : ['- Skipped']),
    '',
    `## ${INTAKE_QUESTIONS.adversary.q}`,
    '',
    label('adversary', a.adversary),
    '',
    `## ${INTAKE_QUESTIONS.friction.q}`,
    '',
    label('friction', a.friction),
    '',
    `## ${INTAKE_QUESTIONS.budget.q}`,
    '',
    label('budget', a.budget),
    '',
    '## Suggestion',
    '',
    `- Target tier: ${result.tierName}`,
    '- Start with:',
    ...result.domains.map(
      (d) =>
        `  - ${d}: ${playbookUrl}#${INTAKE_DOMAINS[d].anchor} (Playbook section ${INTAKE_DOMAINS[d].n})`,
    ),
    '',
    result.summary,
    '',
  ];
  return lines.join('\n');
}
