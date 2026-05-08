const DATA = {
  developers: [
    {
      id: "DEV-001",
      name: "Ava Chen",
      level: "SDE2",
      team: "Payments API",
      service: "backend",
      manager: "Rina Kapoor",
      avatar: "AC",
      metrics: {
        "2026-03": {
          cycleTime: 4.0,
          leadTime: 2.4,
          bugRate: 0.0,
          deployFreq: 2,
          prThroughput: 2,
          bug: null,
        },
        "2026-04": {
          cycleTime: 3.9,
          leadTime: 3.3,
          bugRate: 0.0,
          deployFreq: 2,
          prThroughput: 2,
          bug: null,
        },
      },
      interpretation: {
        "2026-03":
          "Ava had a strong month. Her lead time of 2.4 days is among the best on the entire team, and she shipped zero bugs to production. This is a clean, consistent baseline that shows she understands both speed and quality.",
        "2026-04":
          "Ava continues to perform well. Cycle time slightly improved from 4.0 to 3.9 days. Lead time went up slightly from 2.4 to 3.3 days — worth keeping an eye on but not a concern yet. Zero bugs for the second month in a row. She is one of the most reliable developers on the team.",
      },
      nextSteps: {
        "2026-03": [
          "No immediate action needed — metrics are healthy across the board.",
          "Good time to take on a more complex feature or mentor a junior teammate.",
        ],
        "2026-04": [
          "Monitor lead time — if it increases again next month, check if review queues are slowing things down.",
          "Consider reviewing a complex PR from Noah or Emma to help the team improve.",
        ],
      },
    },
    {
      id: "DEV-002",
      name: "Noah Patel",
      level: "SDE1",
      team: "Payments API",
      service: "backend",
      manager: "Rina Kapoor",
      avatar: "NP",
      metrics: {
        "2026-03": {
          cycleTime: 5.9,
          leadTime: 4.3,
          bugRate: 0.0,
          deployFreq: 2,
          prThroughput: 2,
          bug: null,
        },
        "2026-04": {
          cycleTime: 5.4,
          leadTime: 3.8,
          bugRate: 0.5,
          deployFreq: 2,
          prThroughput: 2,
          bug: "test gap (medium severity)",
        },
      },
      interpretation: {
        "2026-03":
          "Noah's cycle time of 5.9 days is the slowest on the team this month. No bugs escaped, which is a positive sign. As an SDE1, a slower pace is expected but the gap compared to teammates suggests work may be getting stuck — possibly in review wait or large ticket scope.",
        "2026-04":
          "Noah is improving — cycle time dropped from 5.9 to 5.4 days and lead time dropped from 4.3 to 3.8 days. However, one bug escaped to production this month traced to a test gap. This is a common SDE1 pattern: shipping faster but missing edge-case tests. The direction is good but quality needs attention.",
      },
      nextSteps: {
        "2026-03": [
          "Check if PRs are waiting more than 24 hours for a first review — that could explain the slow cycle time.",
          "Try breaking large tickets into smaller subtasks so each one is finished faster.",
        ],
        "2026-04": [
          "Add missing test cases to the module where the bug came from — cover that exact failure scenario.",
          "Pair with Ishan this week on test strategy — study how Ishan maintains zero bugs while shipping fast.",
        ],
      },
    },
    {
      id: "DEV-006",
      name: "Ishan Mehta",
      level: "SDE3",
      team: "Payments API",
      service: "backend",
      manager: "Rina Kapoor",
      avatar: "IM",
      metrics: {
        "2026-03": {
          cycleTime: 3.8,
          leadTime: 2.3,
          bugRate: 0.0,
          deployFreq: 2,
          prThroughput: 2,
          bug: null,
        },
        "2026-04": {
          cycleTime: 3.7,
          leadTime: 2.4,
          bugRate: 0.5,
          deployFreq: 2,
          prThroughput: 2,
          bug: "release config (low severity)",
        },
      },
      interpretation: {
        "2026-03":
          "Ishan is the fastest and cleanest developer on the team this month. Fastest cycle time (3.8 days), fastest lead time (2.3 days), zero bugs. This is the benchmark the rest of the team should aim for.",
        "2026-04":
          "Ishan remains fast with a 3.7 day cycle time and 2.4 day lead time. However, one bug escaped due to a release config issue. For an SDE3, a config bug stands out — it suggests a deployment checklist step was missed. Speed is excellent but config hygiene needs a quick review.",
      },
      nextSteps: {
        "2026-03": [
          "No action needed — excellent month. Share your workflow with the team.",
          "Consider documenting your deployment process so others can learn from it.",
        ],
        "2026-04": [
          "Add a config validation step to the CI pipeline to catch this class of issue automatically before deployment.",
          "Run a quick 15-minute blameless post-mortem with the team on what happened in the release config.",
        ],
      },
    },
    {
      id: "DEV-003",
      name: "Mia Lopez",
      level: "SDE1",
      team: "Checkout Web",
      service: "frontend",
      manager: "Samir Gupta",
      avatar: "ML",
      metrics: {
        "2026-03": {
          cycleTime: 4.0,
          leadTime: 3.9,
          bugRate: 0.5,
          deployFreq: 2,
          prThroughput: 2,
          bug: "edge case (medium severity)",
        },
        "2026-04": {
          cycleTime: 3.0,
          leadTime: 3.5,
          bugRate: 0.0,
          deployFreq: 2,
          prThroughput: 2,
          bug: null,
        },
      },
      interpretation: {
        "2026-03":
          "Mia had one escaped bug traced to an edge case this month. Cycle and lead times are average. The bug suggests that acceptance criteria did not cover all edge conditions — a common pattern for SDE1 developers who are still building their testing instincts.",
        "2026-04":
          "Mia had her best month yet. Fastest cycle time across all 8 developers (3.0 days), solid lead time (3.5 days), and zero bugs. This is a direct improvement from March's edge-case bug. Self-correcting this quickly is a very strong signal for an SDE1.",
      },
      nextSteps: {
        "2026-03": [
          "Trace the edge-case bug back to the ticket — was the edge case mentioned in the acceptance criteria?",
          "Before starting any new story, write down 3 edge cases yourself and add them to the definition of done.",
        ],
        "2026-04": [
          "Document what changed from March to April — what did you do differently? Share it with the team.",
          "Maintain this quality by writing explicit edge-case scenarios before starting the next ticket.",
        ],
      },
    },
    {
      id: "DEV-004",
      name: "Lucas Reed",
      level: "SDE2",
      team: "Checkout Web",
      service: "frontend",
      manager: "Samir Gupta",
      avatar: "LR",
      metrics: {
        "2026-03": {
          cycleTime: 3.9,
          leadTime: 2.1,
          bugRate: 0.0,
          deployFreq: 2,
          prThroughput: 2,
          bug: null,
        },
        "2026-04": {
          cycleTime: 3.5,
          leadTime: 2.9,
          bugRate: 0.0,
          deployFreq: 2,
          prThroughput: 2,
          bug: null,
        },
      },
      interpretation: {
        "2026-03":
          "Lucas had an excellent month. Fastest lead time across all developers (2.1 days) and zero bugs. Cycle time of 3.9 days is well within the healthy range. A very consistent and reliable output.",
        "2026-04":
          "Lucas improved again — cycle time went from 3.9 to 3.5 days. Lead time increased slightly from 2.1 to 2.9 days but remains fast. Zero bugs for the second month in a row. Lucas is one of the most consistently high-performing developers on the team.",
      },
      nextSteps: {
        "2026-03": [
          "Strong performance — consider leading a feature end-to-end next sprint.",
          "Your fast lead time is notable — share how you move code through review so quickly.",
        ],
        "2026-04": [
          "Excellent month — look for opportunities to mentor SDE1 teammates.",
          "Lead time slightly increased — keep an eye on it but no immediate action needed.",
        ],
      },
    },
    {
      id: "DEV-008",
      name: "Zara Khan",
      level: "SDE1",
      team: "Checkout Web",
      service: "frontend",
      manager: "Samir Gupta",
      avatar: "ZK",
      metrics: {
        "2026-03": {
          cycleTime: 3.8,
          leadTime: 3.1,
          bugRate: 0.0,
          deployFreq: 2,
          prThroughput: 2,
          bug: null,
        },
        "2026-04": {
          cycleTime: 3.9,
          leadTime: 3.4,
          bugRate: 0.5,
          deployFreq: 2,
          prThroughput: 2,
          bug: "edge case (high severity)",
        },
      },
      interpretation: {
        "2026-03":
          "Zara had a clean month — fast cycle time (3.8 days), no bugs. A solid baseline for an SDE1.",
        "2026-04":
          "A high-severity escaped bug traced to an edge case is the main concern this month. Cycle and lead times are otherwise stable. High-severity bugs directly affect real users and are costly to fix in production. The contrast with March's clean month makes this a regression that needs investigation.",
      },
      nextSteps: {
        "2026-03": [
          "Clean month — maintain focus on edge-case coverage going forward.",
          "No immediate action needed.",
        ],
        "2026-04": [
          "Deep-dive the high-severity edge-case bug with QA — what exact input triggered it and why was it not caught before deployment?",
          "Expand edge-case test coverage before the next story is started — write the test cases first.",
        ],
      },
    },
    {
      id: "DEV-005",
      name: "Emma Roy",
      level: "SDE1",
      team: "Mobile Growth",
      service: "mobile",
      manager: "Priya Nair",
      avatar: "ER",
      metrics: {
        "2026-03": {
          cycleTime: 5.9,
          leadTime: 5.0,
          bugRate: 0.5,
          deployFreq: 2,
          prThroughput: 2,
          bug: "test gap (medium severity)",
        },
        "2026-04": {
          cycleTime: 6.5,
          leadTime: 4.7,
          bugRate: 0.0,
          deployFreq: 2,
          prThroughput: 2,
          bug: null,
        },
      },
      interpretation: {
        "2026-03":
          "Emma had a difficult month — elevated cycle time (5.9 days), slow lead time (5.0 days), and one escaped bug from a test gap. All three key metrics are pointing to a bottleneck. Something is slowing her work down consistently.",
        "2026-04":
          "Emma's cycle time increased further from 5.9 to 6.5 days — the highest across all developers this month. However lead time improved from 5.0 to 4.7 days, and no bugs escaped. The zero bugs is a positive step but the growing cycle time means work is getting stuck somewhere in development.",
      },
      nextSteps: {
        "2026-03": [
          "Identify the bottleneck — is the slowdown in development, review, or deployment? Each has a different fix.",
          "Add unit tests to the module that triggered the escaped bug immediately.",
        ],
        "2026-04": [
          "Break the next 2 planned stories into smaller subtasks — aim for tasks under 2 story points each.",
          "Ask your manager for a focused 1-on-1 to identify where work is getting blocked in the development phase.",
        ],
      },
    },
    {
      id: "DEV-007",
      name: "Owen Brooks",
      level: "SDE2",
      team: "Mobile Growth",
      service: "mobile",
      manager: "Priya Nair",
      avatar: "OB",
      metrics: {
        "2026-03": {
          cycleTime: 4.6,
          leadTime: 4.3,
          bugRate: 0.5,
          deployFreq: 2,
          prThroughput: 2,
          bug: "edge case (high severity)",
        },
        "2026-04": {
          cycleTime: 4.8,
          leadTime: 3.6,
          bugRate: 0.0,
          deployFreq: 2,
          prThroughput: 2,
          bug: null,
        },
      },
      interpretation: {
        "2026-03":
          "Owen had a tough month — a high-severity escaped bug and elevated lead time of 4.3 days. The bug suggests an edge case was missed in testing. Lead time is also slow, suggesting a deployment pipeline bottleneck.",
        "2026-04":
          "A notable recovery from March. Lead time improved significantly from 4.3 to 3.6 days — the deployment pipeline issue appears resolved. No bugs this month compared to a high-severity bug in March. Cycle time slightly increased from 4.6 to 4.8 days but everything else is trending in the right direction.",
      },
      nextSteps: {
        "2026-03": [
          "Do a root cause review on the high-severity bug — what edge case was missed and why was it not caught?",
          "Check CI/CD queue times — lead time of 4.3 days suggests a pipeline bottleneck.",
        ],
        "2026-04": [
          "Lead time improvement is great — understand what changed and make it a permanent part of your process.",
          "Cycle time nudged up slightly — check if story scope has grown. Split upcoming stories if needed.",
        ],
      },
    },
  ],
};

export default DATA;