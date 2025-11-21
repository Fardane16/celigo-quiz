export interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number[];
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "In a flow with branching, a record meets the criteria for the Community branch and Employees branch, but it only proceeds through the Community branch. Why?",
    options: ["Branching is set to First Matching", "Branching is set to A-Z Matching", "The second branch was inactive at the time of execution", "Branching is set to All Matching"],
    correct: [0]
  },
  {
    id: 2,
    question: "Which of the export types sends a data request to mark records as exported, in addition to exporting the records themselves?",
    options: ["Once", "Limit", "Delta", "All"],
    correct: [0]
  },
  {
    id: 3,
    question: "Which flow scheduling option allows you to specify conditions such as scheduling a flow to run every 14th day of the month or every 7th hour of the day?",
    options: ["Cron expression", "Flexible Scheduling", "Preset", "Interval Scheduler"],
    correct: [0]
  },
  {
    id: 4,
    question: "Which prebuilt solution is modified with bug fixes and new functionality and settings?",
    options: ["Integration Apps", "Templates", "Linked Devices", "Both templates and integration apps"],
    correct: [0]
  },
  {
    id: 5,
    question: "What can a trace key be used for?",
    options: ["Managing errors and examining flow data", "Optimizing system performance for faster processing", "Encrypting data for secure transmission", "Storing large amounts of data in a database"],
    correct: [0]
  },
  {
    id: 6,
    question: "If records are regularly edited but you do not need each update to sync immediately, which of the options below is recommended?",
    options: ["Scheduled export", "Filter", "Webhook listener", "Transformation"],
    correct: [0]
  },
  {
    id: 7,
    question: "When working with databases in flows, writing SQL queries allows you to:",
    options: ["retrieve data records for exports", "create custom data reports that aren't available through the standard interface", "automatically optimize database performance without further configuration", "use an on-premise agent"],
    correct: [0, 1]
  },
  {
    id: 8,
    question: "Import mapping can ONLY be a direct one-to-one match.",
    options: ["False", "True"],
    correct: [0]
  },
  {
    id: 9,
    question: "What menu is the Recycle bin found?",
    options: ["Resources", "Systems", "Tools", "Account"],
    correct: [0]
  },
  {
    id: 10,
    question: "Which of the following can JavaScript hooks perform? (Select all that apply)",
    options: ["Trigger functions", "Calculations", "API rate limiting", "Authentication checks"],
    correct: [0, 1]
  },
  {
    id: 11,
    question: "A lookup pulls additional data from an endpoint.",
    options: ["True", "False"],
    correct: [0]
  },
  {
    id: 12,
    question: "You can add spaces and other characters between handlebars expressions.",
    options: ["True", "False"],
    correct: [0]
  },
  {
    id: 13,
    question: "For an HTTP export, all APIs support returning data with the Delta Export Type.",
    options: ["False", "True"],
    correct: [0]
  },
  {
    id: 14,
    question: "Select the FTP protocols compatible with the Celigo platform. (Select all that apply)",
    options: ["FTP", "FTPS", "SFTP", "FSTP"],
    correct: [0, 1, 2]
  },
  {
    id: 15,
    question: "If you're using two applications in a standard way and both a template and integration app are available, it's recommended to use the:",
    options: ["Integration app", "Template"],
    correct: [0]
  },
  {
    id: 16,
    question: "Where on the Edit mapping panel do you find the field mapping option?",
    options: ["Label C - Settings gear icon", "Label A - Destination field drop-down box", "Label D - More options under ellipsis", "Label B - Source field drop-down box"],
    correct: [0]
  },
  {
    id: 17,
    question: "When parsing files in an FTP export, what file types listed below are available in the Celigo platform? (Select all that apply)",
    options: ["CSV", "DOCX", "XLSX", "ICO"],
    correct: [0, 2]
  },
  {
    id: 18,
    question: "The mapping icon appearing in the import bubble indicates:",
    options: ["Mapping exists for the import", "There is a mapping error", "Mapping is available for the import", "Mapping is locked"],
    correct: [0]
  },
  {
    id: 19,
    question: "How often is data in a Playground AFE automatically saved?",
    options: ["An AFE doesn't store any data", "Every five minutes", "Every three minutes", "Every 30 minutes"],
    correct: [0]
  },
  {
    id: 20,
    question: "In addition to being an account owner or administrator, what setting must be enabled in Celigo to access My APIs?",
    options: ["Developer mode", "Advanced user mode", "API Access mode", "Integration mode"],
    correct: [0]
  },
  {
    id: 21,
    question: "A flow needs to be modified to only allow records with the tax exempt field set to true to continue through the flow. How can this be accomplished in Flow Builder?",
    options: ["Apply a filter", "Override the export schedule to run less frequently", "Select the tax-exempt checkbox in flow settings", "Enable error handling for tax-exempt records"],
    correct: [0]
  },
  {
    id: 22,
    question: "If you enter '40' in the 'wait time between HTTP requests' setting for an API that doesn't have a rate limit, what does that 40 represent?",
    options: ["40 milliseconds", "40,000 seconds", "40 seconds", "40 minutes"],
    correct: [0]
  },
  {
    id: 23,
    question: "The mapping option will be toggled to Mapper 2.0, unless an import only has configurations set in Mapper 1.0.",
    options: ["True", "False"],
    correct: [0]
  },
  {
    id: 24,
    question: "Which of the following options are the four export types in Celigo?",
    options: ["All, Delta, Once, Limit", "All, Update, Once, Limit", "All, Delta, Update, Once", "Global, Delta, Once, Limit"],
    correct: [0]
  },
  {
    id: 25,
    question: "A coworker trying to create a flow with an HTTP connection can't find the delta export option. What could be the reason?",
    options: ["Not all APIs support the delta export type", "Delta exports for HTTP connections are enabled in the connection settings, not export panel", "Delta export is only an option when a flow includes two sources", "Delta export is an advanced option that needs to be activated in account settings"],
    correct: [0]
  },
  {
    id: 26,
    question: "Which of these does NOT appear on an integration tile?",
    options: ["Number of TOTAL flows", "Numbers of errors if applicable", "Integration name", "Connection down if applicable"],
    correct: [0]
  },
  {
    id: 27,
    question: "What is the shortest duration possible for auto-purging an API token in the Celigo platform?",
    options: ["1 hour", "30 minutes", "10 minutes", "4 hours"],
    correct: [0]
  },
  {
    id: 28,
    question: "What types of AFEs include the auto-suggestions menu?",
    options: ["AFEs that use handlebars expressions", "All AFEs", "AFEs that use XML", "Form builder"],
    correct: [0]
  },
  {
    id: 29,
    question: "In which tab in the My account/My Profile section can you find a list of endpoints used and enabled flows?",
    options: ["Subscription", "Data retention", "Audit log", "Profile"],
    correct: [2]
  },
  {
    id: 30,
    question: "Which of the following do JavaScript hooks allow?",
    options: ["Adding custom code to manipulate flows", "Capturing data about how an import handled the flow", "Building an additional connection to an export", "Running a flow on demand when new data is available"],
    correct: [0, 1]
  }
];
