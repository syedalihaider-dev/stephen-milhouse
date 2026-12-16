/**
 * Page copy for /insights and /media. All of it is site-written (no
 * quotations), listed for review in docs/CONTENT-APPROVAL.md §11–12.
 */

export const insightsPage = {
  metaTitle: "Insights & Updates",
  metaDescription:
    "Essays, research notes and news from Stephen W. Milhouse, author of I Know Where GOD Lives: a ten-volume exegesis of the first nine chapters of Genesis.",
  masthead: { kicker: "Stephen W. Milhouse", title: ["Insights", "&", "Updates"], strap: "Essays · Research notes · Author updates · Series news" },
  intro:
    "The ten volumes took more than thirty-eight years to write. This page is for writing about them: essays on Genesis and the questions the books raise, shorter notes on a word or a verse, and news as each volume moves towards publication.",
  empty: {
    label: "Forthcoming",
    title: "Nothing has been published yet.",
    text: "Stephen’s first pieces will appear here as soon as they are approved. Nothing on this page is a placeholder for an article that does not exist.",
    notify: "Get notified",
  },
  departments: { label: "What will be published here", title: "Four kinds of writing" },
  allLabel: "All",
  latestLabel: "Latest",
  featuredLabel: "Featured",
  draftBanner: "Draft preview: these pieces are not published. They set out passages from the manuscript, quoted exactly, so the layout can be reviewed. Titles and notes are the site’s and await approval.",
  relatedLabel: "Read on",
};

export const articlePage = {
  draftLabel: "Unpublished draft",
  sourcesLabel: "Sources",
  siteWrittenNote: "Written by the site and awaiting approval:",
  siteWrittenParts: { title: "the title", standfirst: "the standfirst", notes: "the labelled notes" } as const,
  prevLabel: "Previous",
  nextLabel: "Next",
  backLabel: "All insights",
};

export const mediaPage = {
  metaTitle: "Media & Interviews",
  metaDescription:
    "Interviews, podcasts, video and press coverage for Stephen W. Milhouse and I Know Where GOD Lives, with background and resources for journalists.",
  title: ["Media", "& Interviews"],
  screen: {
    label: "On screen",
    line: "Interviews, podcasts, video appearances and press coverage will be gathered here as they are published.",
    status: "None has been added yet.",
  },
  programme: { label: "The programme", title: "What this page will carry", titleFilled: "Interviews, podcasts, video and press", empty: "Nothing listed yet" },
  journalists: {
    label: "For journalists",
    title: "Background for interviews and features",
    lede: "Confirmed details about the author and the series. More material will be added here as it is approved.",
    factsLabel: "At a glance",
    aboutLabel: "About the book",
    resourcesLabel: "Press resources",
    status: { available: "Available", awaiting: "Awaiting approval", "not-supplied": "Not yet available" },
    contactLabel: "Press enquiries",
    contactPending: "A press contact will be published here once it is confirmed. Until then, sign up for news and you will hear when it is.",
    notify: "Get notified",
  },
  relatedLabel: "Read on",
};
