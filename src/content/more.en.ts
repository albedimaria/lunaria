import type { MoreStrings } from './more.it';

const days = (n: number) => (n === 1 ? '1 day' : `${n} days`);

export const moreEn: MoreStrings = {
  quiz: {
    title: 'Today’s question',
    right: 'Correct answer',
    wrong: 'The answer is a different one',
    rightOption: 'correct',
    yourOption: 'your answer',
    read: (article) => `Read: ${article}`,
  },

  her: {
    groupKnow: 'Understand',
    groupHer: 'About her',
    groupYou: 'For her',
    groupCycles: 'Her cycles',
  },

  profile: {
    title: 'Her profile',
    note: 'What comforts her, what to avoid, company or space.',
    intro: 'Fill it in together, at a quiet moment. Her own words are the best ones. It stays on this phone.',
    closeness: 'On difficult days she prefers',
    closenessOptions: { compagnia: 'Company', spazio: 'Space', dipende: 'It depends on the day' },
    fields: {
      comfort: { label: 'What comforts her', placeholder: 'for example, a blanket and a series to watch together' },
      avoid: { label: 'What to avoid', placeholder: 'for example, offering solutions when she only wants to let off steam' },
      pain: { label: 'What helps when she is in pain', placeholder: 'for example, the hot-water bottle' },
      signs: { label: 'How to tell that it is a hard day', placeholder: 'for example, she answers in few words' },
      talk: { label: 'How she prefers to talk about it', placeholder: 'for example, in the evening, without phones' },
    },
    updated: (date) => `Updated on ${date}. Preferences change: look at it together again now and then.`,
    inDay: 'From her profile',
    howToTalk: 'How to talk about it',
  },

  report: {
    title: 'Cycle report',
    row: 'Report on the last cycle',
    ready: 'A cycle has ended',
    readyText: (length) => `It lasted ${days(length)}. See moods, signs and a comparison with the previous ones.`,
    range: (from, to) => `${from} to ${to}`,
    empty: 'The first report appears when the next cycle starts.',
    length: 'Length',
    period: 'Period',
    periodUnknown: 'end not logged',
    lengthDiff: (n, cycles) => {
      const reference = cycles === 1 ? 'the previous cycle' : `the average of the ${cycles} previous cycles`;
      if (n === 0) return `The same as ${reference}.`;
      return `${days(Math.abs(n))} ${n > 0 ? 'longer' : 'shorter'} than ${reference}.`;
    },
    first: 'This is the first complete cycle. The comparison starts with the next one.',
    moods: 'Moods',
    noMoods: 'No moods logged in this cycle.',
    signals: 'Signs',
    noSignals: 'No signs logged in this cycle.',
    times: (n) => days(n),
    usual: (average) => `usually ${average}`,
    missing: (signals) => `Present in previous cycles and absent in this one: ${signals}.`,
    counts: 'The counts depend on how much you logged. A cycle with few entries looks calmer than it was.',
    forecast: 'Forecast',
    older: 'Previous cycle',
    newer: 'Next cycle',
    open: 'Opens the report',
  },

  ranges: {
    title: 'Outside the usual ranges',
    one: {
      short: 'This cycle lasted less than 21 days.',
      long: 'This cycle lasted more than 35 days.',
      period: 'Her period lasted more than 7 days.',
    },
    many: (kind, count, of) => {
      const what = kind === 'short' ? 'shorter than 21 days' : kind === 'long' ? 'longer than 35 days' : 'with a period of more than 7 days';
      return `Cycles ${what}: ${count} out of ${of}.`;
    },
    why: {
      short: 'A short cycle now and then is common. If it happens again, a doctor can look for the reason.',
      long: 'Stress, travel, illness and weight changes can lengthen a cycle. Check too that no start is missing from the log. If it happens again, it is worth talking to a doctor.',
      period: 'If it happens often or bleeding is heavy, a doctor can look into the causes and check her iron.',
    },
    note: 'The ranges are those given by the NHS. Falling outside them is not a diagnosis.',
    read: 'What is normal and what is not',
  },

  worked: {
    title: 'What worked',
    note: 'The tips you followed that went well, phase by phase.',
    intro: 'A tip appears here if you marked it as useful or if you logged a good mood the next day. It is a count and does not prove a cause.',
    empty: 'Mark “Done” under the tip in Today and log her mood the next day. The tips that went well will appear here.',
    times: (good, times) => (times === 1 ? 'went well, followed once' : `went well ${good} out of ${times} times`),
    otherDays: 'Outside her period',
  },

  consent: {
    title: 'Talk to her about it',
    row: 'Consent and privacy',
    lead: 'Lunaria collects information about another person. The best way to begin is to tell her.',
    sections: [
      {
        title: 'Before you start',
        text: [
          'Explain what you log and why: to understand her days better and be close to her. Show her the app, if she wants to see it.',
          'If she would rather you did not use it, respect her choice.',
        ],
      },
      {
        title: 'What belongs to her',
        text: [
          'She decides what to share and can change her mind at any time. Forecasts do not replace her words and are not there to dispute them.',
        ],
      },
      {
        title: 'Where the data is kept',
        text: [
          'It stays on this phone. The app sends it to no one.',
          'You can protect it with your fingerprint and delete it all from Settings.',
        ],
      },
    ],
    start: 'I have read this, continue',
  },

  erase: {
    section: 'Data and privacy',
    label: 'Delete all data',
    note: 'Cycles, moods, notes, profile and automatic copies.',
    title: 'Delete all data?',
    text: 'Lunaria goes back to its first launch. This deletes cycles, moods, signs, notes, her profile, bookmarks, quiz answers, scheduled notifications and automatic copies. The language, the fingerprint lock and the backups you saved outside the app remain. This cannot be undone.',
    action: 'Delete everything',
    failedTitle: 'Deletion incomplete',
    failed: 'The app’s data has been deleted. Some automatic copies may remain. Tap “Delete everything” to try again, or clear Lunaria’s data in the Android settings.',
  },
};
