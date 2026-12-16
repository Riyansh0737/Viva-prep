

export const LIGHT_SECTIONS = [
  false,
  false,
  true,
  false,
  false,
  false
];

export const QUESTIONS = [
  "Summarise your thesis in 2 minutes.",
  "What is the original contribution of your work?",
  "Why did you choose this methodology?",
  "What are the limitations of your research?",
  "How does your work differ from existing literature?",
  "What would you do differently if you started again?",
  "Who is the target audience for your research?",
  "How did you ensure the validity of your findings?",
  "What are the practical implications of your work?",
  "Where do you see this research going in the future?"
];

export const CONFIDENCE_LABELS = [
  "",
  "Not ready 😬",
  "Barely started 😅",
  "Know basics 🤔",
  "Getting there 👍",
  "Pretty good 💪",
  "Confident 🔥",
  "Very ready ⚡",
  "Could teach it 🎓",
  "Examiner who? 😎",
  "Absolute legend 🏆"
];

export const AI_LINKS = [
  {
    label: "Generate questions →",
    tip: "Opens Claude with a question prompt",
    href: "https://claude.ai/new?q=Generate+10+tough+viva+examination+questions+for+my+thesis.+I+will+tell+you+my+topic+now."
  },
  {
    label: "Simulate examiner →",
    tip: "Claude acts as your examiner",
    href: "https://claude.ai/new?q=Act+as+a+strict+viva+examiner+and+start+asking+me+challenging+questions+about+my+research."
  },
  {
    label: "Practise pitch →",
    tip: "Practise your thesis pitch",
    href: "https://claude.ai/new?q=Help+me+practise+explaining+my+research+contributions+clearly+for+my+viva."
  }
];

export const SECTIONS = [
  {
    cls: "s1",
    tag: "01 — What is a Viva",
    heading: "Ace\nYour\nViva",
    intro: "A viva voce is an oral examination where you defend your research in front of expert examiners. Confidence, clarity, and preparation are everything.",
    first: true,
    bottomIntro: true
  },
  {
    cls: "s2",
    tag: "02 — Core topics",
    heading: "Know\nYour\nWork",
    intro: "Examiners expect you to defend every claim, every method, every result.",
    groups: [
      [
        {
          label: "Research question",
          text: "State it in one sentence. Explain why it matters."
        },
        {
          label: "Methodology",
          text: "Justify every choice — why this approach and not others?"
        },
        {
          label: "Literature",
          text: "Know the key papers. How does your work fit or differ?"
        }
      ],
      [
        {
          label: "Findings",
          text: "What did you prove vs. what did you suggest?"
        },
        {
          label: "Limitations",
          text: "Acknowledge weaknesses before they're pointed out."
        },
        {
          label: "Contributions",
          text: "What is genuinely new? Say it confidently."
        }
      ]
    ],
    footer: "The examiner already read your thesis. They want to hear you think."
  },
  {
    cls: "s3",
    tag: "03 — Common questions",
    heading: "Be\nReady.\nStay\nSharp.",
    intro: "These questions come up in almost every viva. Practise them until the answers flow.",
    groups: [
      [
        {
          label: "01 — Summarise",
          text: "\"Summarise your thesis in 5 minutes.\" Know your pitch cold."
        },
        {
          label: "02 — Originality",
          text: "\"What is original about your work?\" One confident paragraph."
        },
        {
          label: "03 — Weaknesses",
          text: "\"What are the limitations?\" Honest, considered answers."
        }
      ],
      [
        {
          label: "04 — Alternatives",
          text: "\"Why didn't you use X?\" Defend with evidence, not habit."
        },
        {
          label: "05 — Future work",
          text: "\"Where next?\" Show you think beyond the thesis."
        },
        {
          label: "06 — Disagreement",
          text: "\"I disagree with p.42...\" Stay calm. Engage intellectually."
        }
      ]
    ]
  },
  {
    cls: "s4",
    tag: "04 — Strategy",
    heading: "Think\nOut\nLoud",
    intro: "A viva is a conversation, not an interrogation. How you think matters as much as what you know.",
    groups: [
      [
        {
          label: "Pause before answering",
          text: "A two-second pause signals confidence, not ignorance."
        },
        {
          label: "Ask for clarification",
          text: "If unclear, ask them to rephrase. Sign of rigour."
        },
        {
          label: "Admit uncertainty",
          text: "\"That's a great point I hadn't considered\" beats bluffing."
        }
      ],
      [
        {
          label: "Re-read your thesis",
          text: "Cover to cover, one week before. Annotate as you go."
        },
        {
          label: "Mock viva",
          text: "Full mock with your supervisor. Nerves and all."
        },
        {
          label: "Know the examiners",
          text: "Read their recent papers. Understand their perspective."
        }
      ]
    ]
  }
];

