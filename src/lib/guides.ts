export const guides = [
  {
    slug: "where-ai-support-helps",
    category: "AI in business",
    title: "Which questions should a chatbot answer?",
    intro:
      "Start with a week of support conversations. Pick the questions that have a single, reliable answer.",
    sections: [
      [
        "Choose a source you can keep current",
        "Group repeat questions by topic. For delivery estimates, link to your current shipping policy. For an order status, check whether customers can sign in and access only their own order. Assign a person to keep each source up to date.",
      ],
      [
        "Decide when a person takes over",
        "An assistant can explain the return window. A disputed refund needs a person. Pass the original question and the context already collected to the person making that decision.",
      ],
      [
        "Test what it cannot answer",
        "Include an outdated policy and a product that is no longer sold. Check that the assistant asks for clarification or offers a handoff when it lacks reliable information.",
      ],
    ],
  },
  {
    slug: "website-inquiry-review",
    category: "Website development",
    title: "Test the path from a visit to a quote",
    intro:
      "Open your website on a phone. Imagine a customer has a minute to decide whether to get in touch.",
    sections: [
      [
        "Start on a service page",
        "Many visitors arrive directly from search. Check whether a person can identify what you offer, who it helps and how to ask about the price without returning to the homepage.",
      ],
      [
        "Try the form one-handed",
        "Use a real phone keyboard. Follow the field order, make a deliberate typo, and check that the page explains what to fix while keeping the rest of your answers.",
      ],
      [
        "Check the last step",
        "Ask a colleague to follow a test inquiry. Confirm who receives it, who owns the reply and what customers see if a connection fails.",
      ],
    ],
  },
  {
    slug: "follow-up-on-leads",
    category: "Business automation",
    title: "Give every inquiry a next step",
    intro:
      "A shared inbox works until two people reply to one prospect and nobody follows up with another.",
    sections: [
      [
        "Assign an owner at the start",
        "Choose one channel first. Record the original message, its source and one named owner. Put anything that cannot be assigned into a queue someone checks.",
      ],
      [
        "Make reminders conditional",
        "A reminder should stop when someone replies, closes the request or agrees on another date. Use the customer's preferred channel and check consent before automating messages.",
      ],
      [
        "Review exceptions",
        "Test a duplicate request, a missing address and a reply that comes in by phone. Make sure a person can resolve all three without creating a second record.",
      ],
    ],
  },
  {
    slug: "replace-a-spreadsheet",
    category: "Custom software",
    title: "When does a spreadsheet need to become an app?",
    intro:
      "If someone spends each morning reconciling copies, start by finding out which part of the process creates conflicting records.",
    sections: [
      [
        "Find the costly handoff",
        "Watch one order move from sales to dispatch. Note who can change a price, who approves it and how the warehouse knows the order is ready.",
      ],
      [
        "Pilot one workflow",
        "Give each order a status, an owner and a change history. Limit price changes to the people responsible for them. Keep a way to export the records.",
      ],
      [
        "Compare the two routines",
        "Ask the same people to find a late order and explain why it was delayed. Compare the time, errors and extra calls in each routine before expanding the application.",
      ],
    ],
  },
  {
    slug: "move-one-process-online",
    category: "Digital transformation",
    title: "Move one paper process online without losing track",
    intro:
      "Choose a routine with a clear beginning and end, such as an application that needs approval.",
    sections: [
      [
        "Map the exceptions",
        "Ask the people handling the forms what happens when a signature is missing or an applicant makes a correction. Include those decisions in the first digital version.",
      ],
      [
        "Agree on one official record",
        "Decide when the new system becomes the source of truth. Reconcile a small set of records and keep a recovery plan before moving the remaining work.",
      ],
      [
        "Plan the handover",
        "Name an owner for permissions, staff training and changes to the form. Review the first few submissions together and record where people needed help.",
      ],
    ],
  },
] as const;
