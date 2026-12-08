// PLACEHOLDER sessions — the papers and links are real, the people and
// rooms are stand-ins. Replace with the club's actual history.
//
// Times are ISO strings with the Waterloo offset (-04:00 summer, -05:00 winter).

export type MediaKind = "paper" | "slides" | "recording" | "code" | "notes" | "link";

export type Media = {
  kind: MediaKind;
  url: string;
  /** Overrides the default label ("paper", "slides", …). */
  label?: string;
};

export type Presenter = {
  name: string;
  /** What they presented — usually the paper title. */
  topic: string;
  /** Authors / venue line under the topic. */
  source?: string;
  media: Media[];
};

export type Session = {
  slug: string;
  number: number;
  title: string;
  startsAt: string;
  endsAt: string;
  /** Room, e.g. "E7 4053". */
  location: string;
  /** Building / campus line. */
  locationDetail?: string;
  description: string;
  /** YouTube URL of the session recording, if there is one. */
  recording?: string;
  presenters: Presenter[];
};

const sessions: Session[] = [
  {
    slug: "attention-revisited",
    number: 1,
    title: "Attention, Revisited",
    startsAt: "2026-05-21T18:30:00-04:00",
    endsAt: "2026-05-21T20:00:00-04:00",
    location: "MC 4020",
    locationDetail: "Mathematics & Computer Building",
    description:
      "Our first session went back to the paper everything else builds on. We walked through why self-attention replaced recurrence, then looked at how much of modern serving speed comes from treating attention as an IO problem rather than a FLOPs problem.",
    presenters: [
      {
        name: "Alex Chen",
        topic: "Attention Is All You Need",
        source: "Vaswani et al. · NeurIPS 2017",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/1706.03762" }],
      },
      {
        name: "Priya Raman",
        topic: "FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness",
        source: "Dao et al. · NeurIPS 2022",
        media: [
          { kind: "paper", url: "https://arxiv.org/abs/2205.14135" },
          { kind: "code", url: "https://github.com/Dao-AILab/flash-attention" },
        ],
      },
    ],
  },
  {
    slug: "scaling-laws",
    number: 2,
    title: "Scaling Laws and Where They Bend",
    startsAt: "2026-06-04T18:30:00-04:00",
    endsAt: "2026-06-04T20:00:00-04:00",
    location: "DC 1302",
    locationDetail: "Davis Centre",
    description:
      "Two papers, one argument. Kaplan et al. told everyone to grow the model; Chinchilla said you were starving it of data. We compared the fits, the compute budgets behind them, and what each would tell you to train today.",
    presenters: [
      {
        name: "Jordan Lee",
        topic: "Scaling Laws for Neural Language Models",
        source: "Kaplan et al. · 2020",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/2001.08361" }],
      },
      {
        name: "Sam Okafor",
        topic: "Training Compute-Optimal Large Language Models",
        source: "Hoffmann et al. · NeurIPS 2022",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/2203.15556" }],
      },
    ],
  },
  {
    slug: "diffusion-first-principles",
    number: 3,
    title: "Diffusion From First Principles",
    startsAt: "2026-06-18T18:30:00-04:00",
    endsAt: "2026-06-18T20:00:00-04:00",
    location: "E7 4053",
    locationDetail: "Engineering 7",
    description:
      "From denoising steps to stochastic differential equations to straight-line flows. Three presenters, three views of the same generative process, and a long whiteboard argument about which one is the right mental model.",
    presenters: [
      {
        name: "Maya Cohen",
        topic: "Denoising Diffusion Probabilistic Models",
        source: "Ho, Jain & Abbeel · NeurIPS 2020",
        media: [
          { kind: "paper", url: "https://arxiv.org/abs/2006.11239" },
          { kind: "code", url: "https://github.com/hojonathanho/diffusion" },
        ],
      },
      {
        name: "Daniel Kim",
        topic: "Score-Based Generative Modeling through Stochastic Differential Equations",
        source: "Song et al. · ICLR 2021",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/2011.13456" }],
      },
      {
        name: "Fatima Noor",
        topic: "Flow Matching for Generative Modeling",
        source: "Lipman et al. · ICLR 2023",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/2210.02747" }],
      },
    ],
  },
  {
    slug: "reasoning-at-test-time",
    number: 4,
    title: "Reasoning at Test Time",
    startsAt: "2026-07-09T18:30:00-04:00",
    endsAt: "2026-07-09T20:00:00-04:00",
    location: "E7 4053",
    locationDetail: "Engineering 7",
    description:
      "What changes when a model is allowed to think before it answers. We covered prompting for intermediate steps, bootstrapping a model on its own rationales, and grading each step of a solution instead of only the final answer.",
    presenters: [
      {
        name: "Lucas Martin",
        topic: "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models",
        source: "Wei et al. · NeurIPS 2022",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/2201.11903" }],
      },
      {
        name: "Hana Sato",
        topic: "STaR: Bootstrapping Reasoning With Reasoning",
        source: "Zelikman et al. · NeurIPS 2022",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/2203.14465" }],
      },
      {
        name: "Owen Park",
        topic: "Let's Verify Step by Step",
        source: "Lightman et al. · 2023",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/2305.20050" }],
      },
    ],
  },
  {
    slug: "solving-poker",
    number: 5,
    title: "Solving Poker: From CFR to Pluribus",
    startsAt: "2026-09-24T18:30:00-04:00",
    endsAt: "2026-09-24T20:30:00-04:00",
    location: "DC 1302",
    locationDetail: "Davis Centre",
    description:
      "The session the club is named for. Four papers on imperfect-information games: counterfactual regret minimization with neural nets, depth-limited search that beat professionals heads-up, and the six-player bot that did it for about $150 of compute.",
    presenters: [
      {
        name: "Alex Chen",
        topic: "DeepStack: Expert-Level Artificial Intelligence in No-Limit Poker",
        source: "Moravčík et al. · Science 2017",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/1701.01724" }],
      },
      {
        name: "Jordan Lee",
        topic: "Deep Counterfactual Regret Minimization",
        source: "Brown, Lerer, Gross & Sandholm · ICML 2019",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/1811.00164" }],
      },
      {
        name: "Priya Raman",
        topic: "Superhuman AI for heads-up no-limit poker: Libratus beats top professionals",
        source: "Brown & Sandholm · Science 2018",
        media: [{ kind: "paper", url: "https://doi.org/10.1126/science.aao1733" }],
      },
      {
        name: "Sam Okafor",
        topic: "Superhuman AI for multiplayer poker",
        source: "Brown & Sandholm · Science 2019",
        media: [{ kind: "paper", url: "https://doi.org/10.1126/science.aay2400" }],
      },
    ],
  },
  {
    slug: "learning-from-preferences",
    number: 6,
    title: "Learning From Human Preferences",
    startsAt: "2026-10-08T18:30:00-04:00",
    endsAt: "2026-10-08T20:00:00-04:00",
    location: "MC 4020",
    locationDetail: "Mathematics & Computer Building",
    description:
      "How a pretrained model becomes an assistant. We went from the original RLHF pipeline, to replacing human labels with a written constitution, to dropping the reward model and the RL loop entirely.",
    presenters: [
      {
        name: "Maya Cohen",
        topic: "Training language models to follow instructions with human feedback",
        source: "Ouyang et al. · NeurIPS 2022",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/2203.02155" }],
      },
      {
        name: "Daniel Kim",
        topic: "Constitutional AI: Harmlessness from AI Feedback",
        source: "Bai et al. · 2022",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/2212.08073" }],
      },
      {
        name: "Fatima Noor",
        topic: "Direct Preference Optimization: Your Language Model is Secretly a Reward Model",
        source: "Rafailov et al. · NeurIPS 2023",
        media: [
          { kind: "paper", url: "https://arxiv.org/abs/2305.18290" },
          { kind: "code", url: "https://github.com/eric-mitchell/direct-preference-optimization" },
        ],
      },
    ],
  },
  {
    slug: "mixture-of-experts",
    number: 7,
    title: "Why Mixture of Experts Won",
    startsAt: "2026-10-22T18:30:00-04:00",
    endsAt: "2026-10-22T20:00:00-04:00",
    location: "E7 4053",
    locationDetail: "Engineering 7",
    description:
      "Sparse models route each token to a few experts and leave the rest idle. We covered the routing and load-balancing tricks that made that trainable, and how an open-weights model made it the default.",
    presenters: [
      {
        name: "Lucas Martin",
        topic: "Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity",
        source: "Fedus, Zoph & Shazeer · JMLR 2022",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/2101.03961" }],
      },
      {
        name: "Hana Sato",
        topic: "Mixtral of Experts",
        source: "Jiang et al. · 2024",
        media: [{ kind: "paper", url: "https://arxiv.org/abs/2401.04088" }],
      },
    ],
  },
  {
    slug: "state-space-models",
    number: 8,
    title: "Beyond Attention: State Space Models",
    startsAt: "2026-11-05T18:30:00-05:00",
    endsAt: "2026-11-05T20:00:00-05:00",
    location: "E7 4053",
    locationDetail: "Engineering 7",
    description:
      "Linear-time sequence models that remember. We started with structured state spaces and long-range benchmarks, then looked at how input-dependent selection closed most of the gap to transformers on language.",
    presenters: [
      {
        name: "Owen Park",
        topic: "Efficiently Modeling Long Sequences with Structured State Spaces",
        source: "Gu, Goel & Ré · ICLR 2022",
        media: [
          { kind: "paper", url: "https://arxiv.org/abs/2111.00396" },
          { kind: "code", url: "https://github.com/state-spaces/s4" },
        ],
      },
      {
        name: "Alex Chen",
        topic: "Mamba: Linear-Time Sequence Modeling with Selective State Spaces",
        source: "Gu & Dao · 2023",
        media: [
          { kind: "paper", url: "https://arxiv.org/abs/2312.00752" },
          { kind: "code", url: "https://github.com/state-spaces/mamba" },
        ],
      },
    ],
  },
];

/** Newest first. */
export function getSessions(): Session[] {
  return [...sessions].sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt));
}

export function getSession(slug: string): Session | undefined {
  return sessions.find((s) => s.slug === slug);
}
