'use strict';
// GENERATED from ../wizard-template.json by ../sync_template.py — do not hand-edit.
const WIZARD_TEMPLATE = {
 "id": "mega-wizard-elite-fc",
 "title": "Mega Wizard — Elite Fitness Consultation Template",
 "version": "1.1.0",
 "built": "2026-12-09",
 "trainer": "Robin Winters, Live Fit Gym",
 "storageKey": "live-fit-mega-wizard-v1",
 "sourceNote": "Single source of truth. The web app module (app/wizard-template.js) and the offline PDF (MEGA-WIZARD-OFFLINE.pdf) are both generated from this file by sync_template.py and generate_pdf.py. Do not hand-edit the generated copies.",
 "rules": [
  "Record only what the client reports or what is observed. This wizard does not diagnose, clear, or determine medical readiness.",
  "Any red-flag answer stops the affected activity, follows gym policy, and triggers the recorded referral or clearance step before training.",
  "No prices, packages, or credentials are pre-filled. Enter only gym-approved package and terms text in the room.",
  "Health and medication notes are private coach notes and are excluded from the client-facing summary.",
  "Every field can be skipped, but a skip needs a reason where the field asks for one. An honest 'not tested' beats a guessed score."
 ],
 "summarySections": [
  {
   "key": "goal",
   "heading": "Your goal, in your words",
   "fields": [
    "goal12mo",
    "goalPrimary"
   ]
  },
  {
   "key": "dateline",
   "heading": "The date that matters",
   "fields": [
    "trigger",
    "triggerDate"
   ]
  },
  {
   "key": "milestone",
   "heading": "Your 90-day milestone",
   "fields": [
    "milestone90",
    "milestoneDate"
   ]
  },
  {
   "key": "findings",
   "heading": "What we found today",
   "fields": [
    "findingsStated",
    "quickWin"
   ]
  },
  {
   "key": "plan",
   "heading": "Your first block — session blueprint",
   "fields": [
    "schedDays",
    "schedTime",
    "sessionFocus",
    "warmGenChoice",
    "mainAExercise",
    "mainAScheme",
    "mainBChoices",
    "condFormat",
    "coreChoices",
    "postStretchMenu",
    "recoveryRx"
   ]
  },
  {
   "key": "twoweeks",
   "heading": "Your first two weeks",
   "fields": [
    "behaviors2wk",
    "ifThen1",
    "ifThen2"
   ]
  },
  {
   "key": "investment",
   "heading": "The investment",
   "fields": [
    "packageRec",
    "packageTerms"
   ]
  },
  {
   "key": "nextstep",
   "heading": "Next step",
   "fields": [
    "decision",
    "nextStep",
    "retestDate"
   ]
  }
 ],
 "screens": [
  {
   "n": 1,
   "id": "setup",
   "section": "Phase 0 — Pre-Consult",
   "title": "Client & Session Setup",
   "purpose": "Who this is, what kind of session this is, and the consents that gate everything after it.",
   "fields": [
    {
     "id": "clientName",
     "label": "Client name",
     "type": "text",
     "required": true
    },
    {
     "id": "clientAge",
     "label": "Age (as reported)",
     "type": "numeric",
     "unit": "yrs",
     "required": false
    },
    {
     "id": "consultDate",
     "label": "Consultation date",
     "type": "date",
     "required": true
    },
    {
     "id": "sessionType",
     "label": "Session type",
     "type": "single",
     "required": true,
     "options": [
      "New fitness consultation (FC)",
      "Goal Architecture session (existing client)",
      "Session 1 full baseline",
      "4-week re-test",
      "Chelsea review walkthrough",
      "Other"
     ]
    },
    {
     "id": "trainerName",
     "label": "Trainer",
     "type": "single",
     "required": true,
     "options": [
      "Robin Winters",
      "Other Live Fit trainer"
     ]
    },
    {
     "id": "consentAssess",
     "label": "Consent to assess and train today",
     "type": "single",
     "required": true,
     "options": [
      "Given verbally",
      "Given in writing / gym form",
      "Not given — conversation only"
     ],
     "redFlag": "If consent is not given, do not assess or train. Conversation only.",
     "redFlagOn": [
      "Not given — conversation only"
     ]
    },
    {
     "id": "consentPhoto",
     "label": "Photo / video consent (progress photos)",
     "type": "single",
     "required": true,
     "options": [
      "Consented — progress photos OK",
      "Consented — coach eyes only",
      "Declined — no photos"
     ],
     "hint": "Photos are never taken without consent. Declined is a complete answer."
    },
    {
     "id": "consentTouch",
     "label": "Consent for hands-on cueing / assisted stretching",
     "type": "single",
     "required": false,
     "options": [
      "Consented",
      "Ask each time",
      "Declined — verbal cues only"
     ]
    },
    {
     "id": "setupNotes",
     "label": "Setup notes",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 2,
   "id": "parq",
   "section": "Phase 0 — Pre-Consult",
   "title": "Readiness Screen (PAR-Q+ Style)",
   "purpose": "The seven general readiness questions, recorded as reported. A 'yes' opens the follow-up screen — it is not a diagnosis.",
   "fields": [
    {
     "id": "parqHeart",
     "label": "1. Has a doctor ever said you have a heart condition, or high blood pressure?",
     "type": "single",
     "required": true,
     "options": [
      "No",
      "Yes"
     ],
     "redFlag": "Yes: complete follow-up detail and follow gym clearance policy before vigorous training.",
     "redFlagOn": [
      "Yes"
     ]
    },
    {
     "id": "parqChest",
     "label": "2. Do you feel pain in your chest at rest, during daily activities, or during physical activity?",
     "type": "single",
     "required": true,
     "options": [
      "No",
      "Yes"
     ],
     "redFlag": "Yes: no exertion testing today. Record, refer per gym policy.",
     "redFlagOn": [
      "Yes"
     ]
    },
    {
     "id": "parqDizzy",
     "label": "3. Do you lose balance because of dizziness, or have you lost consciousness in the past 12 months?",
     "type": "single",
     "required": true,
     "options": [
      "No",
      "Yes"
     ],
     "redFlag": "Yes: no unsupervised balance or maximal work. Record and refer per policy.",
     "redFlagOn": [
      "Yes"
     ]
    },
    {
     "id": "parqChronic",
     "label": "4. Have you ever been diagnosed with another chronic medical condition (other than heart disease or high blood pressure)?",
     "type": "single",
     "required": true,
     "options": [
      "No",
      "Yes"
     ]
    },
    {
     "id": "parqMeds",
     "label": "5. Are you currently taking prescribed medications for a chronic medical condition?",
     "type": "single",
     "required": true,
     "options": [
      "No",
      "Yes"
     ]
    },
    {
     "id": "parqSupervised",
     "label": "6. Has a doctor ever said you should only do medically supervised physical activity?",
     "type": "single",
     "required": true,
     "options": [
      "No",
      "Yes"
     ],
     "redFlag": "Yes: hold training until clearance is on file per gym policy.",
     "redFlagOn": [
      "Yes"
     ]
    },
    {
     "id": "parqBoneJoint",
     "label": "7. Do you have a bone, joint, or soft-tissue problem that could be made worse by becoming more physically active?",
     "type": "single",
     "required": true,
     "options": [
      "No",
      "Yes"
     ],
     "redFlag": "Yes: record the detail on this screen and adapt or refer per gym policy before loading the affected area.",
     "redFlagOn": [
      "Yes"
     ]
    },
    {
     "id": "parqFollowup",
     "label": "Follow-up detail for any 'yes' (what, when, current status — client's words)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "parqAction",
     "label": "Readiness paperwork status — record only",
     "type": "single",
     "required": true,
     "options": [
      "Completed — no follow-up needed",
      "Completed — follow-up detail recorded",
      "Hold — clearance requested per gym policy",
      "Client declined to complete"
     ],
     "skip": "Never skipped: this is the safety gate record."
    }
   ]
  },
  {
   "n": 3,
   "id": "health-history",
   "section": "Phase 0 — Pre-Consult",
   "title": "Health History (As Reported)",
   "purpose": "Conditions the client reports. Recorded, never interpreted. Private coach notes — excluded from the client summary.",
   "fields": [
    {
     "id": "hhConditions",
     "label": "Reported conditions (select all the client reports)",
     "type": "multi",
     "required": false,
     "options": [
      "None reported",
      "High blood pressure",
      "Heart condition",
      "Asthma / breathing condition",
      "Diabetes / blood-sugar condition",
      "Thyroid condition",
      "Joint arthritis",
      "Back / neck condition",
      "Mental-health condition",
      "Pregnancy / recent postpartum",
      "Cancer history",
      "Other — noted below"
     ]
    },
    {
     "id": "hhAcuteIllness",
     "label": "Acute illness today or in the last week (cold, flu, infection, fever — as reported)",
     "type": "single",
     "required": false,
     "options": [
      "No",
      "Yes — training modified today",
      "Yes — session rescheduled"
     ],
     "redFlag": "Fever, chest symptoms, or feeling systemically unwell: no training today. Reschedule and record it.",
     "redFlagOn": [
      "Yes — session rescheduled",
      "Yes — training modified today"
     ]
    },
    {
     "id": "hhPregnancyDetail",
     "label": "Pregnancy / postpartum detail (stage and clinician restrictions, as reported — if applicable)",
     "type": "text",
     "required": false
    },
    {
     "id": "hhCardiacFamily",
     "label": "Family history the client volunteers (heart disease, diabetes, etc.)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "hhAllergies",
     "label": "Allergies or sensitivities the client reports (incl. latex, supplements)",
     "type": "text",
     "required": false
    },
    {
     "id": "hhDoctorCare",
     "label": "Currently under a doctor's care for anything training-relevant?",
     "type": "single",
     "required": false,
     "options": [
      "No",
      "Yes — detail in notes",
      "Client unsure"
     ]
    },
    {
     "id": "hhClearance",
     "label": "Medical clearance on file (where gym policy requires it)",
     "type": "single",
     "required": false,
     "options": [
      "Not required",
      "On file",
      "Requested — awaiting",
      "Required and missing — hold training"
     ],
     "redFlag": "'Required and missing' means no training until it lands. Record only; clearance is the clinician's call.",
     "redFlagOn": [
      "Required and missing — hold training"
     ]
    },
    {
     "id": "hhNotes",
     "label": "Health history notes (client's words where possible)",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 4,
   "id": "injuries",
   "section": "Phase 0 — Pre-Consult",
   "title": "Injuries & Surgeries",
   "purpose": "Every injury and surgery that shapes exercise selection, with current status.",
   "fields": [
    {
     "id": "injAreas",
     "label": "Areas with current or past injury (select all)",
     "type": "multi",
     "required": true,
     "options": [
      "None reported",
      "Neck",
      "Shoulder",
      "Elbow / wrist",
      "Lower back",
      "Hip",
      "Knee",
      "Ankle / foot",
      "Other — noted below"
     ]
    },
    {
     "id": "injOnset",
     "label": "Onset of the main injury/issue",
     "type": "single",
     "required": false,
     "options": [
      "Sudden — specific injury event",
      "Gradual onset",
      "Post-surgery",
      "Longstanding / unknown"
     ]
    },
    {
     "id": "injAggravating",
     "label": "What makes it worse, and what eases it (client's words)",
     "type": "text",
     "required": false
    },
    {
     "id": "injCurrentPain",
     "label": "Pain right now (any area)",
     "type": "single",
     "required": true,
     "options": [
      "None",
      "Mild — aware of it",
      "Moderate — changes how I move",
      "Severe — stop and refer"
     ],
     "redFlag": "Severe pain today: no testing of that area. Record and refer per gym policy.",
     "redFlagOn": [
      "Severe — stop and refer"
     ]
    },
    {
     "id": "injPainScale",
     "label": "Worst-area pain today, 0 (none) to 10 (worst)",
     "type": "scale",
     "required": false,
     "options": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
     ]
    },
    {
     "id": "injSurgeries",
     "label": "Surgeries (what, when, cleared to train? — as reported)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "injRehab",
     "label": "In rehab / physio now, or in the last 6 months?",
     "type": "single",
     "required": false,
     "options": [
      "No",
      "Yes — working with a clinician",
      "Yes — self-managed",
      "Finished recently"
     ]
    },
    {
     "id": "injAvoid",
     "label": "Movements or exercises the client has been told to avoid (by whom)",
     "type": "textarea",
     "required": false,
     "hint": "Record the instruction and its source. Do not override a clinician's restriction."
    },
    {
     "id": "injNotes",
     "label": "Injury notes",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 5,
   "id": "medications",
   "section": "Phase 0 — Pre-Consult",
   "title": "Medications & Supplements (Record Only)",
   "purpose": "Recorded exactly as reported so sessions can be planned around reported effects. Never adjusted, never advised on — that is the prescriber's role.",
   "fields": [
    {
     "id": "medList",
     "label": "Prescribed medications the client reports (name + what they say it is for)",
     "type": "textarea",
     "required": false,
     "hint": "Private coach note. Excluded from the client summary."
    },
    {
     "id": "medEffects",
     "label": "Effects the client reports that matter for training (dizziness, fatigue, heart-rate effects, etc.)",
     "type": "multi",
     "required": false,
     "options": [
      "None reported",
      "Dizziness / light-headedness",
      "Fatigue / low energy",
      "Heart rate runs lower or higher than expected",
      "Balance effects",
      "Heat sensitivity",
      "Other — noted below"
     ]
    },
    {
     "id": "medSupps",
     "label": "Supplements the client reports taking",
     "type": "multi",
     "required": false,
     "options": [
      "None reported",
      "Protein powder",
      "Creatine",
      "Pre-workout / caffeine products",
      "Multivitamin",
      "Vitamin D",
      "Omega-3 / fish oil",
      "Magnesium",
      "Herbal products",
      "Other — noted below"
     ]
    },
    {
     "id": "medChanges",
     "label": "Recent medication changes (last 3 months, as reported)",
     "type": "text",
     "required": false
    },
    {
     "id": "medNotes",
     "label": "Medication notes",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 6,
   "id": "red-flags",
   "section": "Phase 0 — Pre-Consult",
   "title": "Red Flags & Referral Triggers",
   "purpose": "The stop-and-refer checklist. Anything ticked here is actioned before training, and the action is recorded.",
   "fields": [
    {
     "id": "rfPresent",
     "label": "Red flags present today (select all that apply)",
     "type": "multi",
     "required": true,
     "options": [
      "None present",
      "Chest pain or pressure (now or on exertion)",
      "Unexplained breathlessness out of proportion to effort",
      "Dizziness, fainting, or palpitations",
      "Doctor said supervised exercise only — no clearance on file",
      "Recent surgery — not yet cleared to train",
      "Acute injury (less than 2 weeks, undiagnosed)",
      "Reported uncontrolled blood pressure",
      "New unexplained pain, swelling, or neurological symptoms",
      "Pregnancy with clinician restrictions on file"
     ],
     "redFlag": "Any item other than 'None present' requires the action below to be recorded before any training.",
     "redFlagOn": [
      "ANY_NON_NONE"
     ]
    },
    {
     "id": "rfAction",
     "label": "Action taken",
     "type": "single",
     "required": true,
     "options": [
      "Proceed — no flags",
      "Proceed modified — flagged area/activity avoided",
      "Hold — medical clearance requested",
      "Refer — physician",
      "Refer — physical therapist",
      "Refer — registered dietitian",
      "Refer — mental-health professional",
      "Stop session — urgent symptoms today"
     ]
    },
    {
     "id": "rfDetail",
     "label": "Referral / clearance detail (who, when, how sent)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "rfRecheck",
     "label": "Recheck date for the held item",
     "type": "date",
     "required": false
    }
   ]
  },
  {
   "n": 7,
   "id": "goals",
   "section": "Discovery",
   "title": "Goals — Primary & Secondary",
   "purpose": "What they want, in ranked order. One primary goal drives the program; everything else is sequenced behind it.",
   "fields": [
    {
     "id": "goalPrimary",
     "label": "Primary goal (one)",
     "type": "single",
     "required": true,
     "options": [
      "Lose body fat",
      "Build muscle / get stronger",
      "Improve fitness / endurance",
      "Move without pain",
      "Sport performance",
      "Mobility / flexibility",
      "Health markers (as directed by their clinician)",
      "Confidence / look and feel better",
      "Return to activity after a layoff",
      "Other — in their words below"
     ]
    },
    {
     "id": "goalSecondary",
     "label": "Secondary goals (select all that apply)",
     "type": "multi",
     "required": false,
     "options": [
      "Lose body fat",
      "Build muscle / get stronger",
      "Improve fitness / endurance",
      "Move without pain",
      "Sport performance",
      "Mobility / flexibility",
      "Better sleep / energy",
      "Stress management",
      "Balance / fall prevention",
      "None — one goal only"
     ]
    },
    {
     "id": "goal12mo",
     "label": "“What are you hoping is different 12 months from now?” (their words, verbatim where possible)",
     "type": "textarea",
     "required": true,
     "hint": "Push past the first vague answer: 'If you were in shape, what would be different in an ordinary week?'"
    },
    {
     "id": "goalMeasure",
     "label": "How will we know it worked? (agreed measure)",
     "type": "multi",
     "required": false,
     "options": [
      "Scale weight / body composition",
      "Circumferences",
      "Strength numbers",
      "A specific activity (hike, race, stairs)",
      "How clothes fit / photos",
      "Pain frequency",
      "Energy / sleep ratings",
      "Clinician-measured markers (their clinician's domain)"
     ]
    },
    {
     "id": "goalPriority",
     "label": "If two goals compete for time, which wins?",
     "type": "text",
     "required": false
    }
   ]
  },
  {
   "n": 8,
   "id": "goal-depth",
   "section": "Discovery",
   "title": "Goal Depth — Why, Trigger & Timeline",
   "purpose": "The emotional driver and the deadline. These two answers anchor the prescription and the close.",
   "fields": [
    {
     "id": "goalWhy",
     "label": "Why does this matter? (their words — keep asking 'why' until it is specific)",
     "type": "textarea",
     "required": true
    },
    {
     "id": "trigger",
     "label": "“Why now? Why not six months ago, or six months from now?”",
     "type": "textarea",
     "required": true
    },
    {
     "id": "triggerDate",
     "label": "Trigger / deadline date",
     "type": "date",
     "required": false
    },
    {
     "id": "goalTimeline",
     "label": "Client's expected timeline",
     "type": "single",
     "required": false,
     "options": [
      "Under 6 weeks",
      "6–12 weeks",
      "3–6 months",
      "6–12 months",
      "No fixed timeline",
      "Unrealistic for the goal — addressed in Reality Check"
     ]
    },
    {
     "id": "inactionCost",
     "label": "Cost of staying the same, in their words (“If nothing changes by [date], I'm looking at…”)",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 9,
   "id": "training-history",
   "section": "Discovery",
   "title": "Training History & Preferences",
   "purpose": "What they have tried decides what kind of program will actually stick. A history of abandoned programs means the product is structure, not novelty.",
   "fields": [
    {
     "id": "histTried",
     "label": "“What have you tried before for this — and what happened?”",
     "type": "textarea",
     "required": true
    },
    {
     "id": "histTrainingAge",
     "label": "Training experience",
     "type": "single",
     "required": true,
     "options": [
      "New to exercise",
      "Some experience — under 1 year consistent",
      "1–3 years consistent",
      "3+ years consistent",
      "Former athlete / advanced background",
      "Returning after a long layoff"
     ]
    },
    {
     "id": "histWhyEnded",
     "label": "Why past attempts ended (select all)",
     "type": "multi",
     "required": false,
     "options": [
      "Structure / accountability disappeared",
      "Injury or pain",
      "Schedule / life change",
      "Boredom",
      "Too hard / too fast",
      "Cost",
      "Did not see results",
      "Never really started",
      "Still training — adding coaching"
     ]
    },
    {
     "id": "prefLikes",
     "label": "Exercise likes (select all)",
     "type": "multi",
     "required": false,
     "options": [
      "Free weights",
      "Machines",
      "Bodyweight",
      "Cardio machines",
      "Classes / groups",
      "Outdoor training",
      "Short intense sessions",
      "Longer steady sessions",
      "Learning new skills",
      "Not sure yet"
     ]
    },
    {
     "id": "prefDislikes",
     "label": "Exercise dislikes / hard no's",
     "type": "textarea",
     "required": false
    },
    {
     "id": "prefSetting",
     "label": "Preferred training setting",
     "type": "single",
     "required": false,
     "options": [
      "1-to-1 personal training",
      "Semi-private / small group",
      "Independent program with check-ins",
      "Mix of coached and solo",
      "No preference"
     ]
    }
   ]
  },
  {
   "n": 10,
   "id": "commitment",
   "section": "Discovery",
   "title": "Commitment & Readiness",
   "purpose": "The commitment scale surfaces the real concern 40 minutes before price exists. Record the score and the 'what makes it a 10' answer word for word.",
   "fields": [
    {
     "id": "commitScore",
     "label": "“On a scale of 1 to 10, how committed are you to actually making this change?”",
     "type": "scale",
     "required": true,
     "options": [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
     ]
    },
    {
     "id": "commitTen",
     "label": "“What would have to be true for it to be a 10?”",
     "type": "textarea",
     "required": true
    },
    {
     "id": "readyChange",
     "label": "Readiness to change habits outside sessions (sleep, food, steps)",
     "type": "scale",
     "required": false,
     "options": [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
     ]
    },
    {
     "id": "realityFreq",
     "label": "Agreed weekly frequency from the Reality Check",
     "type": "single",
     "required": true,
     "options": [
      "1× per week",
      "2× per week",
      "3× per week",
      "4× per week",
      "5+× per week",
      "Not yet agreed"
     ]
    },
    {
     "id": "realityWindow",
     "label": "Agreed minimum commitment window",
     "type": "single",
     "required": false,
     "options": [
      "4 weeks",
      "8 weeks",
      "12 weeks",
      "6 months",
      "12 months",
      "Not yet agreed"
     ]
    },
    {
     "id": "realityResponse",
     "label": "Client's response to the Reality Check (accepted / concerns, in their words)",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 11,
   "id": "schedule-support",
   "section": "Discovery",
   "title": "Schedule, Support & Barriers",
   "purpose": "The named obstacle is what the recommendation must visibly solve. Solve the calendar problem in the room.",
   "fields": [
    {
     "id": "schedDays",
     "label": "Realistic training days (select all)",
     "type": "multi",
     "required": true,
     "options": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
     ]
    },
    {
     "id": "schedTime",
     "label": "Workable times of day",
     "type": "multi",
     "required": false,
     "options": [
      "Early morning (before 8am)",
      "Morning (8am–12pm)",
      "Midday (12–2pm)",
      "Afternoon (2–5pm)",
      "Evening (after 5pm)",
      "Varies week to week"
     ]
    },
    {
     "id": "schedSessionLen",
     "label": "Session length that fits their life",
     "type": "single",
     "required": false,
     "options": [
      "30 minutes",
      "45 minutes",
      "60 minutes",
      "75–90 minutes",
      "Flexible"
     ]
    },
    {
     "id": "barrierMain",
     "label": "“What's actually getting in the way right now?” (main barrier)",
     "type": "single",
     "required": true,
     "options": [
      "Time / schedule",
      "Pain or injury worry",
      "Not knowing what to do",
      "Motivation / consistency",
      "Energy / sleep",
      "Cost",
      "Family / partner logistics",
      "Confidence / gym anxiety",
      "Other — noted below"
     ]
    },
    {
     "id": "barrierNotes",
     "label": "Barrier detail (their words)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "supportWho",
     "label": "Who else is involved in decisions about training, if anyone?",
     "type": "text",
     "required": false
    },
    {
     "id": "supportLevel",
     "label": "Support at home",
     "type": "single",
     "required": false,
     "options": [
      "Strong — actively supportive",
      "Neutral",
      "Mixed — schedule logistics only",
      "Unsupportive",
      "Client decides alone"
     ]
    }
   ]
  },
  {
   "n": 12,
   "id": "lifestyle-sleep",
   "section": "Lifestyle Audit",
   "title": "Sleep & Stress",
   "purpose": "Recovery is where the next block of progress comes from. Self-ratings open conversations; they are not clinical measures.",
   "fields": [
    {
     "id": "sleepHours",
     "label": "Typical sleep per night",
     "type": "single",
     "required": true,
     "options": [
      "Under 5 hours",
      "5–6 hours",
      "6–7 hours",
      "7–8 hours",
      "8+ hours",
      "Highly variable"
     ]
    },
    {
     "id": "sleepQuality",
     "label": "Sleep quality self-rating (1 = poor, 10 = excellent)",
     "type": "scale",
     "required": false,
     "options": [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
     ]
    },
    {
     "id": "sleepIssues",
     "label": "Sleep issues reported",
     "type": "multi",
     "required": false,
     "options": [
      "None reported",
      "Trouble falling asleep",
      "Wakes during the night",
      "Early waking",
      "Snoring / sleep apnoea reported",
      "Shift work / irregular hours",
      "Screens late at night",
      "Caffeine timing"
     ]
    },
    {
     "id": "stressLevel",
     "label": "Overall stress self-rating (1 = low, 10 = maxed)",
     "type": "scale",
     "required": false,
     "options": [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
     ]
    },
    {
     "id": "stressSources",
     "label": "Main stress sources",
     "type": "multi",
     "required": false,
     "options": [
      "Work",
      "Family / caregiving",
      "Finances",
      "Health",
      "Schedule overload",
      "Other — noted below",
      "Prefers not to say"
     ]
    },
    {
     "id": "energyDay",
     "label": "Typical daytime energy (1 = drained, 10 = wired)",
     "type": "scale",
     "required": false,
     "options": [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
     ]
    }
   ]
  },
  {
   "n": 13,
   "id": "lifestyle-activity",
   "section": "Lifestyle Audit",
   "title": "Daily Activity, Occupation & Posture Load",
   "purpose": "What their body does for the other 23 hours decides what training must add — and what it must undo.",
   "fields": [
    {
     "id": "occType",
     "label": "Occupation activity type",
     "type": "single",
     "required": true,
     "options": [
      "Desk / seated most of the day",
      "Mixed sit and stand",
      "On feet / walking most of the day",
      "Physical labour",
      "Driving most of the day",
      "Not currently working"
     ]
    },
    {
     "id": "stepsDaily",
     "label": "Typical daily steps (as reported or from their device)",
     "type": "single",
     "required": false,
     "options": [
      "Under 3,000",
      "3,000–5,000",
      "5,000–7,500",
      "7,500–10,000",
      "10,000+",
      "Unknown"
     ]
    },
    {
     "id": "postureLoad",
     "label": "Posture / position loads in their day",
     "type": "multi",
     "required": false,
     "options": [
      "Prolonged sitting",
      "Prolonged standing",
      "Repetitive lifting",
      "Overhead work",
      "Long driving",
      "Screen / phone neck load",
      "Carrying children",
      "None notable"
     ]
    },
    {
     "id": "activityOutside",
     "label": "Activity outside the gym",
     "type": "multi",
     "required": false,
     "options": [
      "Walking / hiking",
      "Running",
      "Cycling",
      "Swimming",
      "Team sports",
      "Yoga / Pilates",
      "Gardening / housework",
      "None currently"
     ]
    },
    {
     "id": "sittingBreaks",
     "label": "Breaks from sitting",
     "type": "single",
     "required": false,
     "options": [
      "Hourly or more",
      "A few times a day",
      "Rarely",
      "Not applicable"
     ]
    }
   ]
  },
  {
   "n": 14,
   "id": "lifestyle-nutrition",
   "section": "Lifestyle Audit",
   "title": "Nutrition Habits (Habits, Not Prescriptions)",
   "purpose": "Habit patterns only. Meal plans and medical nutrition therapy belong to a registered dietitian; referrals are recorded, not improvised.",
   "fields": [
    {
     "id": "nutMeals",
     "label": "Typical eating pattern",
     "type": "single",
     "required": false,
     "options": [
      "3 meals, regular times",
      "3 meals + snacks",
      "1–2 meals (skips meals)",
      "Grazing through the day",
      "Fasting window (e.g. 16:8)",
      "Highly irregular"
     ]
    },
    {
     "id": "nutProtein",
     "label": "Protein at most meals?",
     "type": "single",
     "required": false,
     "options": [
      "Yes — most meals",
      "Some meals",
      "Rarely",
      "Unsure"
     ]
    },
    {
     "id": "nutBreakfast",
     "label": "Breakfast habit",
     "type": "single",
     "required": false,
     "options": [
      "Eats breakfast daily",
      "Sometimes",
      "Skips breakfast",
      "Trains fasted by preference"
     ]
    },
    {
     "id": "nutCooking",
     "label": "Food preparation",
     "type": "single",
     "required": false,
     "options": [
      "Cooks most meals",
      "Mix of cooking and eating out",
      "Mostly eating out / delivery",
      "Someone else cooks",
      "Meal service"
     ]
    },
    {
     "id": "nutRestrictions",
     "label": "Dietary pattern or restrictions (as reported)",
     "type": "multi",
     "required": false,
     "options": [
      "None",
      "Vegetarian",
      "Vegan",
      "Gluten-free",
      "Dairy-free",
      "Clinician-directed diet (record, do not modify)",
      "Religious / cultural pattern",
      "Allergies — see health history"
     ]
    },
    {
     "id": "nutReferral",
     "label": "Nutrition referral indicated?",
     "type": "single",
     "required": false,
     "options": [
      "No",
      "Yes — RD referral recorded",
      "Client declined referral"
     ],
     "hint": "Eating-disorder history, medical diets, and supplement prescribing questions always go to the RD / clinician."
    }
   ]
  },
  {
   "n": 15,
   "id": "lifestyle-recovery",
   "section": "Lifestyle Audit",
   "title": "Hydration, Alcohol & Recovery Habits",
   "purpose": "The recovery inputs that decide how much training load this client can actually absorb.",
   "fields": [
    {
     "id": "hydration",
     "label": "Typical daily water intake (as reported)",
     "type": "single",
     "required": false,
     "options": [
      "Under 1 litre",
      "1–1.5 litres",
      "1.5–2.5 litres",
      "2.5+ litres",
      "Unsure"
     ]
    },
    {
     "id": "caffeine",
     "label": "Caffeine use",
     "type": "single",
     "required": false,
     "options": [
      "None",
      "1–2 coffees/teas daily",
      "3–4 daily",
      "5+ daily",
      "Pre-workout products",
      "Energy drinks regularly"
     ]
    },
    {
     "id": "alcohol",
     "label": "Alcohol use (as reported)",
     "type": "single",
     "required": false,
     "options": [
      "None",
      "Occasional (under 3 drinks/week)",
      "Moderate (3–7 drinks/week)",
      "Regular (8+ drinks/week)",
      "Prefers not to say"
     ]
    },
    {
     "id": "smoking",
     "label": "Smoking / vaping (as reported)",
     "type": "single",
     "required": false,
     "options": [
      "No",
      "Yes — cigarettes",
      "Yes — vaping",
      "Former",
      "Prefers not to say"
     ]
    },
    {
     "id": "recoveryHabits",
     "label": "Current recovery habits",
     "type": "multi",
     "required": false,
     "options": [
      "None structured",
      "Stretching",
      "Foam rolling",
      "Walking on rest days",
      "Sauna / heat",
      "Cold exposure",
      "Massage",
      "Rest days actually taken",
      "Trains every day — no rest days"
     ]
    },
    {
     "id": "sorenessNow",
     "label": "Soreness / fatigue today (1 = fresh, 10 = wrecked)",
     "type": "scale",
     "required": false,
     "options": [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
     ]
    }
   ]
  },
  {
   "n": 16,
   "id": "vitals",
   "section": "Baseline Measures",
   "title": "Vitals & Anthropometrics",
   "purpose": "Measured where the facility supports it, recorded with the method noted. Values are recorded, never interpreted as a diagnosis.",
   "fields": [
    {
     "id": "restingHR",
     "label": "Resting heart rate",
     "type": "numeric",
     "unit": "bpm",
     "required": false,
     "skip": "Record a skip reason in notes if not measured (time, equipment, client declined)."
    },
    {
     "id": "bpReading",
     "label": "Blood pressure as measured/reported (e.g. 122/78) — record only",
     "type": "text",
     "required": false,
     "hint": "Record the number and who measured it. Interpretation and any follow-up belong to the client's clinician."
    },
    {
     "id": "heightCm",
     "label": "Height",
     "type": "numeric",
     "unit": "cm",
     "required": false
    },
    {
     "id": "weightKg",
     "label": "Weight",
     "type": "numeric",
     "unit": "kg",
     "required": false,
     "hint": "Ask before weighing. Declined is a complete answer; note it and move on."
    },
    {
     "id": "weightConsent",
     "label": "Weighing consent",
     "type": "single",
     "required": false,
     "options": [
      "Consented",
      "Consented — does not want to see the number",
      "Declined — skipped"
     ]
    },
    {
     "id": "vitalsNotes",
     "label": "Vitals notes (method, time of day, skip reasons)",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 17,
   "id": "circumferences",
   "section": "Baseline Measures",
   "title": "Circumferences, Body Composition & Photos",
   "purpose": "The starting line every 4-week re-test compares against. Same sites, same method, every time.",
   "fields": [
    {
     "id": "circWaist",
     "label": "Waist circumference",
     "type": "numeric",
     "unit": "cm",
     "required": false
    },
    {
     "id": "circHips",
     "label": "Hip circumference",
     "type": "numeric",
     "unit": "cm",
     "required": false
    },
    {
     "id": "circChest",
     "label": "Chest circumference",
     "type": "numeric",
     "unit": "cm",
     "required": false
    },
    {
     "id": "circArmR",
     "label": "Upper arm — right",
     "type": "numeric",
     "unit": "cm",
     "required": false
    },
    {
     "id": "circArmL",
     "label": "Upper arm — left",
     "type": "numeric",
     "unit": "cm",
     "required": false
    },
    {
     "id": "circThighR",
     "label": "Thigh — right",
     "type": "numeric",
     "unit": "cm",
     "required": false
    },
    {
     "id": "circThighL",
     "label": "Thigh — left",
     "type": "numeric",
     "unit": "cm",
     "required": false
    },
    {
     "id": "circCalfR",
     "label": "Calf — right",
     "type": "numeric",
     "unit": "cm",
     "required": false
    },
    {
     "id": "circCalfL",
     "label": "Calf — left",
     "type": "numeric",
     "unit": "cm",
     "required": false
    },
    {
     "id": "bodyCompMethod",
     "label": "Body composition method used",
     "type": "single",
     "required": false,
     "options": [
      "Not measured today",
      "Bioimpedance (InBody / BIA scale)",
      "Skinfold calipers",
      "Circumferences only",
      "Client's own recent scan — recorded as reported"
     ]
    },
    {
     "id": "bodyCompValue",
     "label": "Body composition result (as given by the device/method)",
     "type": "text",
     "required": false,
     "hint": "Record the device output as-is. Note hydration/recent exercise in the notes — BIA values move with both."
    },
    {
     "id": "photosTaken",
     "label": "Progress photos taken today (per consent on Screen 1)",
     "type": "single",
     "required": false,
     "options": [
      "Yes — front / side / back",
      "Partial — noted",
      "No — consent declined",
      "No — deferred to Session 1"
     ]
    }
   ]
  },
  {
   "n": 18,
   "id": "posture",
   "section": "Assessment — Posture, Mobility & Movement",
   "title": "Posture & Static Assessment",
   "purpose": "Standing observations, described in plain language. Observations only — posture findings are coaching notes, not diagnoses.",
   "fields": [
    {
     "id": "postHead",
     "label": "Head / neck position",
     "type": "single",
     "required": false,
     "options": [
      "Neutral",
      "Forward head",
      "Head tilt / rotation",
      "Not observed",
      "Skipped — reason in notes"
     ]
    },
    {
     "id": "postShoulders",
     "label": "Shoulders",
     "type": "single",
     "required": false,
     "options": [
      "Level and neutral",
      "Rounded forward",
      "One side elevated",
      "One side depressed",
      "Not observed",
      "Skipped — reason in notes"
     ]
    },
    {
     "id": "postThoracic",
     "label": "Upper back (thoracic)",
     "type": "single",
     "required": false,
     "options": [
      "Neutral curve",
      "Increased rounding (kyphotic presentation)",
      "Very flat",
      "Not observed",
      "Skipped — reason in notes"
     ]
    },
    {
     "id": "postPelvis",
     "label": "Pelvis / lower back",
     "type": "single",
     "required": false,
     "options": [
      "Neutral",
      "Anterior tilt presentation",
      "Posterior tilt presentation",
      "Lateral tilt (one side higher)",
      "Not observed",
      "Skipped — reason in notes"
     ]
    },
    {
     "id": "postKnees",
     "label": "Knees (standing)",
     "type": "single",
     "required": false,
     "options": [
      "Neutral alignment",
      "Knees angle inward (valgus presentation)",
      "Knees angle outward (varus presentation)",
      "Hyperextended",
      "Not observed",
      "Skipped — reason in notes"
     ]
    },
    {
     "id": "postFeet",
     "label": "Feet / arches",
     "type": "single",
     "required": false,
     "options": [
      "Neutral",
      "Pronation presentation (arches drop in)",
      "Supination presentation (weight on outer foot)",
      "Feet turn out",
      "Left / right differ",
      "Not observed",
      "Skipped — reason in notes"
     ]
    },
    {
     "id": "postNotes",
     "label": "Posture notes (plain language, as observed)",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 19,
   "id": "mobility-lower",
   "section": "Assessment — Posture, Mobility & Movement",
   "title": "Mobility Screen A — Ankle & Hip",
   "purpose": "Left and right, graded the same way every time: Pass, Limited, Pain (stop and note), or Not tested with a reason.",
   "fields": [
    {
     "id": "mobAnkleWall",
     "label": "Ankle knee-to-wall — distance",
     "type": "lr-numeric",
     "unit": "cm",
     "required": false,
     "hint": "Record each side in cm. Note the number, not a verdict."
    },
    {
     "id": "mobAnkleGrade",
     "label": "Ankle dorsiflexion grade",
     "type": "lr",
     "required": false,
     "options": [
      "Pass",
      "Limited",
      "Pain — stop & note",
      "Not tested"
     ]
    },
    {
     "id": "mobHipFlexion",
     "label": "Hip flexion (supine knee-to-chest)",
     "type": "lr",
     "required": false,
     "options": [
      "Pass",
      "Limited",
      "Pain — stop & note",
      "Not tested"
     ]
    },
    {
     "id": "mobHipIR",
     "label": "Hip internal rotation",
     "type": "lr",
     "required": false,
     "options": [
      "Pass",
      "Limited",
      "Pain — stop & note",
      "Not tested"
     ]
    },
    {
     "id": "mobHipER",
     "label": "Hip external rotation",
     "type": "lr",
     "required": false,
     "options": [
      "Pass",
      "Limited",
      "Pain — stop & note",
      "Not tested"
     ]
    },
    {
     "id": "mobHipExt",
     "label": "Hip extension (prone or Thomas-test position)",
     "type": "lr",
     "required": false,
     "options": [
      "Pass",
      "Limited",
      "Pain — stop & note",
      "Not tested"
     ]
    },
    {
     "id": "mob9090",
     "label": "90/90 hip rotation tolerance",
     "type": "single",
     "required": false,
     "options": [
      "Both sides comfortable",
      "One side limited",
      "Both sides limited",
      "Pain — stopped",
      "Not tested"
     ]
    },
    {
     "id": "mobLowerNotes",
     "label": "Ankle & hip notes (side differences, pain location in client's words)",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 20,
   "id": "mobility-upper",
   "section": "Assessment — Posture, Mobility & Movement",
   "title": "Mobility Screen B — Thoracic, Shoulder & Hamstring",
   "purpose": "Same grading as Screen A. Pain stops the test; the note is the finding.",
   "fields": [
    {
     "id": "mobThoracicRot",
     "label": "Thoracic rotation (seated or side-lying)",
     "type": "lr",
     "required": false,
     "options": [
      "Pass",
      "Limited",
      "Pain — stop & note",
      "Not tested"
     ]
    },
    {
     "id": "mobThoracicExt",
     "label": "Thoracic extension (over foam roll or chair)",
     "type": "single",
     "required": false,
     "options": [
      "Pass",
      "Limited",
      "Pain — stop & note",
      "Not tested"
     ]
    },
    {
     "id": "mobShoulderFlex",
     "label": "Shoulder flexion (arm overhead, ribs controlled)",
     "type": "lr",
     "required": false,
     "options": [
      "Pass",
      "Limited",
      "Pain — stop & note",
      "Not tested"
     ]
    },
    {
     "id": "mobShoulderER",
     "label": "Shoulder external rotation",
     "type": "lr",
     "required": false,
     "options": [
      "Pass",
      "Limited",
      "Pain — stop & note",
      "Not tested"
     ]
    },
    {
     "id": "mobShoulderIR",
     "label": "Shoulder internal rotation / reach behind back",
     "type": "lr",
     "required": false,
     "options": [
      "Pass",
      "Limited",
      "Pain — stop & note",
      "Not tested"
     ]
    },
    {
     "id": "mobHamstring",
     "label": "Hamstring length (active straight-leg raise)",
     "type": "lr",
     "required": false,
     "options": [
      "Pass",
      "Limited",
      "Pain — stop & note",
      "Not tested"
     ]
    },
    {
     "id": "mobNeck",
     "label": "Neck range (rotation and side bend, symptom-free only)",
     "type": "single",
     "required": false,
     "options": [
      "Full and symptom-free",
      "Limited one direction",
      "Symptoms — stopped and noted",
      "Not tested"
     ],
     "redFlag": "Any dizziness or neurological symptoms with neck movement: stop, record, refer per policy.",
     "redFlagOn": [
      "Symptoms — stopped and noted"
     ]
    },
    {
     "id": "mobUpperNotes",
     "label": "Thoracic / shoulder / hamstring notes",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 21,
   "id": "movement-squat-hinge",
   "section": "Assessment — Posture, Mobility & Movement",
   "title": "Movement Assessment — Squat & Hinge",
   "purpose": "Fault options extend the Stage 4 checkpoint diagrams in the existing app. Tap every fault observed; record the regression used.",
   "fields": [
    {
     "id": "squatGrade",
     "label": "Overhead squat — overall",
     "type": "single",
     "required": true,
     "options": [
      "Clean",
      "Minor faults — coachable today",
      "Major faults — regress first",
      "Pain — stopped",
      "Not tested — reason in notes"
     ]
    },
    {
     "id": "squatFaults",
     "label": "Squat faults observed (select all)",
     "type": "multi",
     "required": false,
     "options": [
      "Feet turn out",
      "Knees cave in",
      "Heels lift",
      "Torso dumps forward",
      "Arms fall forward",
      "Low back arches",
      "Low back rounds at the bottom",
      "Depth limited",
      "Left / right shift",
      "None observed"
     ]
    },
    {
     "id": "squatRegression",
     "label": "Squat regression / support used",
     "type": "single",
     "required": false,
     "options": [
      "None needed",
      "Heel elevation",
      "Box squat (reduced depth)",
      "Counterbalance (TRX / rack support)",
      "Goblet load as counterweight",
      "Reduced range — pain-free range only"
     ]
    },
    {
     "id": "hingeGrade",
     "label": "Hip hinge (dowel / light load) — overall",
     "type": "single",
     "required": true,
     "options": [
      "Clean",
      "Minor faults — coachable today",
      "Major faults — regress first",
      "Pain — stopped",
      "Not tested — reason in notes"
     ]
    },
    {
     "id": "hingeFaults",
     "label": "Hinge faults observed (select all)",
     "type": "multi",
     "required": false,
     "options": [
      "Back rounds",
      "It turns into a squat",
      "Load drifts away from the legs",
      "Lean-back finish",
      "Knees lock out early",
      "Neck cranes up",
      "None observed"
     ]
    },
    {
     "id": "hingeRegression",
     "label": "Hinge regression / drill used",
     "type": "single",
     "required": false,
     "options": [
      "None needed",
      "Dowel 3-point contact drill",
      "Wall hinge drill",
      "Elevated start (blocks / rack pull height)",
      "Reduced range — pain-free range only"
     ]
    },
    {
     "id": "squatHingeNotes",
     "label": "Squat & hinge notes",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 22,
   "id": "movement-lunge-push-pull",
   "section": "Assessment — Posture, Mobility & Movement",
   "title": "Movement Assessment — Lunge, Push & Pull",
   "purpose": "Single-leg control and the two upper-body patterns. Scale the push to the client's level — elevated counts.",
   "fields": [
    {
     "id": "lungeGrade",
     "label": "Split stance / reverse lunge — overall",
     "type": "single",
     "required": true,
     "options": [
      "Clean both sides",
      "One side weaker — noted",
      "Faults both sides — regress first",
      "Pain — stopped",
      "Not tested — reason in notes"
     ]
    },
    {
     "id": "lungeFaults",
     "label": "Lunge faults observed (select all)",
     "type": "multi",
     "required": false,
     "options": [
      "Front knee caves in",
      "Trunk dumps forward",
      "Pelvis drops or rotates",
      "Balance goes",
      "Stride too short / long",
      "Heel lifts early",
      "Knee dives inside the foot",
      "One side clearly less",
      "None observed"
     ]
    },
    {
     "id": "lungeSide",
     "label": "Weaker / less stable side",
     "type": "single",
     "required": false,
     "options": [
      "Neither — even",
      "Left",
      "Right",
      "Not tested"
     ]
    },
    {
     "id": "pushGrade",
     "label": "Push pattern (push-up or elevated push) — level achieved",
     "type": "single",
     "required": true,
     "options": [
      "Full push-up, clean",
      "Full push-up, minor faults",
      "Elevated push-up, clean",
      "Knee push-up, clean",
      "Wall push only today",
      "Pain — stopped",
      "Not tested — reason in notes"
     ]
    },
    {
     "id": "pushFaults",
     "label": "Push faults observed (select all)",
     "type": "multi",
     "required": false,
     "options": [
      "Hips sag",
      "Hips pike up",
      "Elbows flare wide",
      "Head dives",
      "Short range",
      "Shoulder shrugs to ears",
      "None observed"
     ]
    },
    {
     "id": "pullGrade",
     "label": "Pull pattern (row variation) — overall",
     "type": "single",
     "required": false,
     "options": [
      "Clean",
      "Minor faults — coachable today",
      "Major faults — regress first",
      "Pain — stopped",
      "Not tested — reason in notes"
     ]
    },
    {
     "id": "pullFaults",
     "label": "Pull faults observed (select all)",
     "type": "multi",
     "required": false,
     "options": [
      "Shrugs to ears (upper trap dominates)",
      "Elbows flare / shoulder rolls forward",
      "Trunk rotates or rocks",
      "Short range at the back",
      "Neck cranes",
      "None observed"
     ]
    },
    {
     "id": "lppNotes",
     "label": "Lunge / push / pull notes",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 23,
   "id": "movement-carry-gait-balance",
   "section": "Assessment — Posture, Mobility & Movement",
   "title": "Movement Assessment — Carry, Rotation, Gait & Balance",
   "purpose": "The patterns that predict daily-life function: loaded gait, trunk control against rotation, and single-leg balance.",
   "fields": [
    {
     "id": "carryGrade",
     "label": "Suitcase / farmer carry (20–30 sec) — overall",
     "type": "single",
     "required": true,
     "options": [
      "Clean",
      "Minor faults — coachable today",
      "Grip is the limiter",
      "Pain — stopped",
      "Not tested — reason in notes"
     ]
    },
    {
     "id": "carryFaults",
     "label": "Carry faults observed (select all)",
     "type": "multi",
     "required": false,
     "options": [
      "Loaded shoulder shrugs",
      "Leaning away from the load",
      "Leaning into the load",
      "Gait gets sloppy",
      "Grip gives out early",
      "None observed"
     ]
    },
    {
     "id": "carryLoad",
     "label": "Carry load used",
     "type": "text",
     "required": false,
     "hint": "e.g. '16 kg suitcase, right hand'. Record load, side, and time held."
    },
    {
     "id": "rotationGrade",
     "label": "Rotation / anti-rotation (e.g. Pallof press, cable rotation control)",
     "type": "single",
     "required": false,
     "options": [
      "Clean both directions",
      "One direction weaker",
      "Trunk cannot resist rotation yet",
      "Pain — stopped",
      "Not tested — reason in notes"
     ]
    },
    {
     "id": "gaitObs",
     "label": "Gait observation (unloaded walk)",
     "type": "multi",
     "required": false,
     "options": [
      "Steady and even",
      "Short stride",
      "Trunk sway",
      "Feet turn out",
      "Limp / favouring a side",
      "Arms do not swing",
      "Not observed"
     ]
    },
    {
     "id": "balanceSL",
     "label": "Single-leg balance — time held",
     "type": "lr-numeric",
     "unit": "sec",
     "required": false,
     "hint": "Eyes open, support within reach. Stop at 30 sec or first loss of balance; record each side."
    },
    {
     "id": "balanceGrade",
     "label": "Balance grade",
     "type": "single",
     "required": false,
     "options": [
      "30 sec both sides, steady",
      "One side clearly less",
      "Under 10 sec both sides",
      "Needs support throughout",
      "Not tested — reason in notes"
     ]
    }
   ]
  },
  {
   "n": 24,
   "id": "quick-win",
   "section": "Assessment — Posture, Mobility & Movement",
   "title": "Quick Win & Findings Stated",
   "purpose": "Pick the single clearest finding, fix one thing live, re-test it. Then state 2–3 findings tied to their goal — this is the most persuasive moment of the hour.",
   "fields": [
    {
     "id": "quickWinTarget",
     "label": "Quick-win target (the one finding addressed live)",
     "type": "single",
     "required": true,
     "options": [
      "Ankle mobility → squat depth",
      "Hinge cue → back-sparing pattern",
      "Breathing & brace reset → trunk stiffness",
      "Glute activation → knee tracking",
      "Thoracic mobility → overhead position",
      "Balance drill → single-leg control",
      "Other — noted below",
      "No quick win today — reason in notes"
     ]
    },
    {
     "id": "quickWin",
     "label": "Quick win: drill used and the before → after the client felt",
     "type": "textarea",
     "required": true
    },
    {
     "id": "findingsStated",
     "label": "Findings stated to the client (2–3, tied to their goal, plain language)",
     "type": "textarea",
     "required": true
    },
    {
     "id": "painFlagsToday",
     "label": "Pain flags from today's assessment (any test stopped for pain)",
     "type": "textarea",
     "required": false,
     "redFlag": "Any pain flag is carried into the program notes and the referral record where it applies. Do not test through pain.",
     "redFlagOn": [
      "ANY_ANSWER"
     ]
    }
   ]
  },
  {
   "n": 25,
   "id": "testing-strength",
   "section": "Fitness Testing",
   "title": "Strength Testing Options",
   "purpose": "Submaximal by default for general clients. Every test has a protocol choice and a skip path — a skipped test with a reason is a complete record.",
   "fields": [
    {
     "id": "strProtocol",
     "label": "Strength protocol used today",
     "type": "multi",
     "required": false,
     "options": [
      "5RM estimate (top set, RPE-capped)",
      "3RM estimate (experienced clients only)",
      "Top set at RPE 8 + back-off set",
      "Isometric hold (e.g. mid-thigh position, if equipped)",
      "Machine-based top set",
      "None today — see skip reason"
     ]
    },
    {
     "id": "strLifts",
     "label": "Patterns tested",
     "type": "multi",
     "required": false,
     "options": [
      "Squat pattern",
      "Hinge pattern",
      "Press pattern",
      "Row / pull pattern",
      "Leg press",
      "None today"
     ]
    },
    {
     "id": "strResults",
     "label": "Strength results (lift, load, reps, RPE — one per line)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "strStop",
     "label": "Strength test termination",
     "type": "single",
     "required": false,
     "options": [
      "Completed as planned",
      "Stopped — technique broke down",
      "Stopped — pain",
      "Stopped — symptoms (dizziness / breathlessness)",
      "Not applicable"
     ]
    },
    {
     "id": "gripTest",
     "label": "Grip test",
     "type": "single",
     "required": false,
     "options": [
      "Dynamometer — recorded in notes",
      "Timed dead hang — recorded in notes",
      "Carry hold (from Screen 23) used as grip marker",
      "Not tested"
     ]
    },
    {
     "id": "strSkip",
     "label": "Skip reason (if any strength test not done)",
     "type": "single",
     "required": false,
     "options": [
      "Not skipped",
      "Pain today",
      "Medical flag — clearance pending",
      "Client declined",
      "Equipment unavailable",
      "Time — deferred to Session 1",
      "Not appropriate for this client's level or goal"
     ],
     "redFlag": "Never test maximal strength with an unresolved red flag, acute pain, or a first-session novice. Submaximal estimates only.",
     "redFlagOn": [
      "Pain today",
      "Medical flag — clearance pending"
     ]
    }
   ]
  },
  {
   "n": 26,
   "id": "testing-endurance-power",
   "section": "Fitness Testing",
   "title": "Muscular Endurance & Power Testing",
   "purpose": "Simple, repeatable markers. Same protocol at every re-test or the numbers cannot be compared.",
   "fields": [
    {
     "id": "endTests",
     "label": "Endurance tests used",
     "type": "multi",
     "required": false,
     "options": [
      "Push-up test (max clean reps, level noted)",
      "Forearm plank hold (time)",
      "Wall sit (time)",
      "1-minute air squat (reps)",
      "30-second sit-to-stand (reps)",
      "Side plank hold, each side (time)",
      "None today — see skip reason"
     ]
    },
    {
     "id": "endResults",
     "label": "Endurance results (test, result, level — one per line)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "powTests",
     "label": "Power tests used",
     "type": "multi",
     "required": false,
     "options": [
      "Countermovement / vertical jump",
      "Standing broad jump",
      "Medicine-ball chest pass (distance)",
      "Seated medicine-ball throw (distance)",
      "None today — see skip reason"
     ]
    },
    {
     "id": "powResults",
     "label": "Power results (test, result — one per line)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "powConditions",
     "label": "Power test conditions (surface, load, attempts, landing criteria)",
     "type": "text",
     "required": false
    },
    {
     "id": "powStop",
     "label": "Power test termination",
     "type": "single",
     "required": false,
     "options": [
      "Completed as planned",
      "Stopped — landing/technique criteria not met",
      "Stopped — pain",
      "Stopped — symptoms (dizziness / breathlessness)",
      "Not applicable"
     ]
    },
    {
     "id": "powSkip",
     "label": "Power skip reason (if skipped)",
     "type": "single",
     "required": false,
     "options": [
      "Not skipped",
      "Joint pain / impact not appropriate",
      "Balance or fall risk",
      "Medical flag — clearance pending",
      "Client declined",
      "Space / equipment unavailable",
      "Not relevant to this client's goal"
     ],
     "redFlag": "No jump or impact testing with acute joint injury, fall risk, or an unresolved red flag.",
     "redFlagOn": [
      "Joint pain / impact not appropriate",
      "Balance or fall risk",
      "Medical flag — clearance pending"
     ]
    }
   ]
  },
  {
   "n": 27,
   "id": "testing-cardio",
   "section": "Fitness Testing",
   "title": "Cardio Testing Options",
   "purpose": "Pick the protocol that matches the client in front of you. Submaximal options are the default; stop criteria are non-negotiable.",
   "fields": [
    {
     "id": "cardioProtocol",
     "label": "Cardio protocol used today",
     "type": "single",
     "required": false,
     "options": [
      "6-minute walk test (distance)",
      "3-minute step test (recovery HR)",
      "12-minute bike (distance)",
      "Treadmill walk test (incline, time)",
      "Row — 500 m time (experienced only)",
      "Talk-test Zone 2 check (10 min steady)",
      "None today — see skip reason"
     ]
    },
    {
     "id": "cardioResult",
     "label": "Cardio result (distance / time / HR as the protocol defines)",
     "type": "text",
     "required": false
    },
    {
     "id": "cardioRPE",
     "label": "Client's RPE at test end (1–10)",
     "type": "scale",
     "required": false,
     "options": [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
     ]
    },
    {
     "id": "cardioOutcome",
     "label": "Cardio test outcome",
     "type": "single",
     "required": false,
     "options": [
      "Completed — no symptoms",
      "Stopped — client request",
      "Stopped — symptoms (record as red flag, Screen 6)",
      "Not applicable"
     ],
     "redFlag": "Stopped for symptoms: record it on Screen 6 (Red Flags) and complete the referral/hold action before any further testing.",
     "redFlagOn": [
      "Stopped — symptoms (record as red flag, Screen 6)"
     ]
    },
    {
     "id": "cardioSkip",
     "label": "Skip reason (if no cardio test today)",
     "type": "single",
     "required": false,
     "options": [
      "Not skipped",
      "Medical flag — clearance pending",
      "Chest symptoms or unusual breathlessness today",
      "Client declined",
      "Equipment unavailable",
      "Time — deferred to Session 1",
      "Recent illness — client reports not fully recovered"
     ],
     "redFlag": "Stop any cardio test immediately for chest pain, unusual breathlessness, dizziness, or palpitations. Record it as a red flag on Screen 6.",
     "redFlagOn": [
      "Medical flag — clearance pending",
      "Chest symptoms or unusual breathlessness today",
      "Recent illness — client reports not fully recovered"
     ]
    }
   ]
  },
  {
   "n": 28,
   "id": "testing-summary",
   "section": "Fitness Testing",
   "title": "Testing Summary & Re-Test Markers",
   "purpose": "Choose the 2–3 markers that will be re-tested every 4 weeks. Few, repeatable, and tied to the milestone.",
   "fields": [
    {
     "id": "retestMarkers",
     "label": "Re-test markers chosen (2–3)",
     "type": "multi",
     "required": true,
     "options": [
      "Ankle knee-to-wall (cm)",
      "Single-leg balance (sec)",
      "Top-set strength (named lift)",
      "Push-up test",
      "Plank hold",
      "Cardio protocol result",
      "Waist circumference",
      "Weight / body composition",
      "Hill / walk test (time)",
      "Pain frequency (client-reported)"
     ]
    },
    {
     "id": "testingNotes",
     "label": "Testing notes (protocols, conditions, anything that affects comparability)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "retestConditions",
     "label": "Re-test conditions to reproduce (setup, footwear/surface, warm-up, rest intervals, assistance/regression, measurement method)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "baselineStatus",
     "label": "Baseline status after today",
     "type": "single",
     "required": true,
     "options": [
      "Consult snapshot complete — full baseline in Session 1",
      "Full baseline complete today",
      "Partial — deferred items noted",
      "Assessment only — no testing appropriate today"
     ]
    }
   ]
  },
  {
   "n": 29,
   "id": "session-setup",
   "section": "Exercise Phase Builder",
   "title": "Session Setup — Focus, Duration & Equipment",
   "purpose": "The frame for the session this wizard builds. Every phase after this one hangs off these three choices.",
   "fields": [
    {
     "id": "sessionFocus",
     "label": "Session focus",
     "type": "single",
     "required": true,
     "options": [
      "Full body",
      "Lower body emphasis",
      "Upper body emphasis",
      "Squat pattern day",
      "Hinge pattern day",
      "Push emphasis",
      "Pull emphasis",
      "Conditioning emphasis",
      "Mobility / recovery session",
      "Assessment / re-test session"
     ]
    },
    {
     "id": "sessionLength",
     "label": "Planned session length",
     "type": "single",
     "required": true,
     "options": [
      "30 minutes",
      "45 minutes",
      "60 minutes",
      "75 minutes",
      "90 minutes"
     ]
    },
    {
     "id": "sessionEquip",
     "label": "Equipment available",
     "type": "multi",
     "required": false,
     "options": [
      "Barbell & rack",
      "Dumbbells",
      "Kettlebells",
      "Cables",
      "Machines",
      "Bands",
      "TRX / suspension",
      "Medicine balls",
      "Sled",
      "Cardio machines",
      "Bodyweight only"
     ]
    },
    {
     "id": "sessionReadiness",
     "label": "Client readiness today (sleep, soreness, energy — coach judgement from Screens 12 & 15)",
     "type": "single",
     "required": false,
     "options": [
      "Green — full session as planned",
      "Yellow — reduce volume or intensity one notch",
      "Red — mobility / recovery session instead"
     ],
     "hint": "A red day is a programming decision, not a failure. Record it and build the recovery session."
    }
   ]
  },
  {
   "n": 30,
   "id": "phase-priming",
   "section": "Exercise Phase Builder",
   "title": "Phase A — Pre-Workout Prep / Priming",
   "purpose": "Before the warm-up proper: settle breathing, wake up inhibited areas, and set positions the session will load.",
   "fields": [
    {
     "id": "primeBreathing",
     "label": "Breathing / downshift drill",
     "type": "multi",
     "required": false,
     "options": [
      "90/90 supine breathing (feet on wall/box)",
      "Crocodile breathing (prone)",
      "Hook-lying breathing with reach",
      "Box breathing 4-4-4-4",
      "None today"
     ]
    },
    {
     "id": "primeAreas",
     "label": "Priming targets for today (from assessment findings)",
     "type": "multi",
     "required": false,
     "options": [
      "Ankles",
      "Hips — glutes",
      "Hips — flexors",
      "Thoracic spine",
      "Shoulders / scapula",
      "Core / trunk",
      "Neck / jaw release",
      "Feet"
     ]
    },
    {
     "id": "primeDrills",
     "label": "Priming drills selected",
     "type": "multi",
     "required": false,
     "options": [
      "Ankle rocks (knee-to-wall drill)",
      "Glute bridge hold",
      "Clamshell",
      "Dead bug breathing",
      "Cat-cow",
      "Thoracic opener over foam roll",
      "Band pull-apart (light)",
      "Toe yoga / foot drills",
      "None today"
     ]
    },
    {
     "id": "primeDuration",
     "label": "Priming duration",
     "type": "single",
     "required": false,
     "options": [
      "2 minutes",
      "3–4 minutes",
      "5 minutes",
      "Skipped — straight to warm-up"
     ]
    }
   ]
  },
  {
   "n": 31,
   "id": "phase-warmup-general",
   "section": "Exercise Phase Builder",
   "title": "Phase B1 — Warm-Up: General & Dynamic Mobility",
   "purpose": "Raise temperature and heart rate first, then move every joint the session will load, through range.",
   "fields": [
    {
     "id": "warmGenChoice",
     "label": "General aerobic warm-up",
     "type": "single",
     "required": true,
     "options": [
      "Bike (easy spin)",
      "Treadmill incline walk",
      "Rower (easy)",
      "Ski erg (easy)",
      "Elliptical",
      "Stair climber (easy)",
      "Jump rope (experienced only)",
      "Bodyweight circuit (jacks, marching, squats)",
      "None — client already warm from activity"
     ]
    },
    {
     "id": "warmGenDuration",
     "label": "General warm-up duration",
     "type": "single",
     "required": false,
     "options": [
      "3 minutes",
      "5 minutes",
      "8 minutes",
      "10 minutes"
     ]
    },
    {
     "id": "warmGenIntensity",
     "label": "General warm-up intensity guide",
     "type": "single",
     "required": false,
     "options": [
      "Zone 1 — can chat easily",
      "Zone 2 — full sentences, slightly warm",
      "RPE 3–4 of 10",
      "Nasal breathing only"
     ]
    },
    {
     "id": "warmDynMobility",
     "label": "Dynamic mobility menu (select all used)",
     "type": "multi",
     "required": false,
     "options": [
      "Leg swings — front to back",
      "Leg swings — lateral",
      "Walking lunge with rotation",
      "Inchworm",
      "World's Greatest Stretch",
      "Open-the-gate / close-the-gate",
      "90/90 hip switches",
      "Cat-cow (dynamic)",
      "Thoracic rotations (quadruped)",
      "Arm circles / band dislocates",
      "A-skips / marching drills",
      "Cossack squat (bodyweight)"
     ]
    }
   ]
  },
  {
   "n": 32,
   "id": "phase-warmup-activation",
   "section": "Exercise Phase Builder",
   "title": "Phase B2 — Warm-Up: Activation, Movement Prep & Ramp-Up",
   "purpose": "Turn on the muscles the main lift needs, rehearse the pattern unloaded, then ramp load in steps — never jump straight to working weight.",
   "fields": [
    {
     "id": "warmActGlute",
     "label": "Glute activation",
     "type": "multi",
     "required": false,
     "options": [
      "Glute bridge",
      "Single-leg glute bridge",
      "Clamshell",
      "Banded lateral walk",
      "Standing hip abduction",
      "Fire hydrant",
      "None today"
     ]
    },
    {
     "id": "warmActCore",
     "label": "Core activation",
     "type": "multi",
     "required": false,
     "options": [
      "Dead bug",
      "Bird dog",
      "McGill curl-up",
      "Side plank (short)",
      "Pallof press (light)",
      "None today"
     ]
    },
    {
     "id": "warmActScap",
     "label": "Scapular / shoulder activation",
     "type": "multi",
     "required": false,
     "options": [
      "Band pull-apart",
      "Scap push-up",
      "Wall slide",
      "Prone Y / T / W",
      "Serratus punch",
      "Face pull (light)",
      "None today"
     ]
    },
    {
     "id": "warmMovePrep",
     "label": "Movement prep specific to today's main lift",
     "type": "multi",
     "required": false,
     "options": [
      "Empty-bar / dowel pattern rehearsal",
      "Goblet squat rehearsal",
      "Kettlebell deadlift rehearsal",
      "Box squat rehearsal",
      "Press rehearsal (light dumbbells)",
      "Row rehearsal (light)",
      "None — general prep only"
     ]
    },
    {
     "id": "warmRamp",
     "label": "Ramp-up set scheme for the main lift",
     "type": "single",
     "required": false,
     "options": [
      "3 ramp sets (≈40% / 60% / 80% of working load)",
      "4 ramp sets (bar / 40% / 60% / 80%)",
      "2 ramp sets (light / moderate)",
      "Feeler set + 1 ramp set (experienced)",
      "Bodyweight / light only today — no ramp needed"
     ]
    }
   ]
  },
  {
   "n": 33,
   "id": "phase-prestretch",
   "section": "Exercise Phase Builder",
   "title": "Phase C — Pre-Workout Stretching (Dynamic Menu)",
   "purpose": "Pre-workout stretching is dynamic by default. Static holds before training are brief and targeted only — the caution is built into the choices.",
   "fields": [
    {
     "id": "preStretchMenu",
     "label": "Dynamic stretches used, by body area (select all)",
     "type": "multi",
     "required": false,
     "options": [
      "Ankles — rocks & circles",
      "Calves — dynamic wall stretch",
      "Hamstrings — dynamic leg swings / inchworm reaches",
      "Hip flexors — dynamic lunge reach",
      "Hips — 90/90 switches & open-gate",
      "Glutes — dynamic figure-4 walk",
      "Thoracic — quadruped rotations",
      "Chest / shoulders — dynamic doorframe openers",
      "Neck — gentle dynamic range",
      "Wrists — dynamic rocks",
      "None today"
     ],
     "hint": "Neck work: gentle dynamic range only, symptom-free. Stop for pain, dizziness, or any neurological symptoms and record it on Screen 6."
    },
    {
     "id": "preStretchStatic",
     "label": "Static stretching before the main work",
     "type": "single",
     "required": true,
     "options": [
      "None — dynamic only (default)",
      "Brief holds under 30 sec for one specific restriction",
      "Client preference — noted, kept brief and specific"
     ],
     "hint": "Long static holds (60 sec+) immediately before strength work can temporarily reduce force output. Keep pre-workout static work brief, specific, and followed by dynamic rehearsal."
    },
    {
     "id": "preStretchTarget",
     "label": "Specific restriction targeted (if brief static work used)",
     "type": "text",
     "required": false
    }
   ]
  },
  {
   "n": 34,
   "id": "phase-main-a",
   "section": "Exercise Phase Builder",
   "title": "Phase D — Main A: Primary Strength / Power",
   "purpose": "The day's main lift. One primary pattern, one scheme, honest effort targets — with the regression and progression named before the first set.",
   "fields": [
    {
     "id": "mainAPattern",
     "label": "Primary pattern",
     "type": "single",
     "required": true,
     "options": [
      "Squat",
      "Hinge",
      "Horizontal push",
      "Vertical push",
      "Horizontal pull",
      "Vertical pull",
      "Power (jump / throw / Olympic derivative)",
      "Unilateral lower body"
     ]
    },
    {
     "id": "mainAExercise",
     "label": "Primary exercise",
     "type": "single",
     "required": true,
     "options": [
      "Back squat",
      "Front squat",
      "Safety-bar squat",
      "Goblet squat",
      "Box squat",
      "Hack squat",
      "Leg press",
      "Conventional deadlift",
      "Trap-bar deadlift",
      "Romanian deadlift",
      "Sumo deadlift",
      "Hip thrust",
      "Bench press",
      "Dumbbell bench press",
      "Overhead press",
      "Push press",
      "Barbell row",
      "Chest-supported row",
      "Lat pulldown",
      "Pull-up / assisted pull-up",
      "Split squat",
      "Reverse lunge",
      "Hang power clean (experienced, coached)",
      "Kettlebell swing (coached pattern)",
      "Medicine-ball throw",
      "Box jump / jump (cleared clients only)",
      "Other — noted below"
     ]
    },
    {
     "id": "mainAScheme",
     "label": "Sets × reps scheme",
     "type": "single",
     "required": true,
     "options": [
      "5 × 5",
      "4 × 6",
      "3 × 8",
      "4 × 8",
      "3 × 10",
      "Top set + 2 back-off sets",
      "Cluster sets (intra-set rest)",
      "EMOM × 10 (power / skill)",
      "Ramp to one top set (experienced)",
      "Tempo sets (see tempo field)"
     ]
    },
    {
     "id": "mainATempo",
     "label": "Tempo",
     "type": "single",
     "required": false,
     "options": [
      "Controlled — no set tempo",
      "3-1-1-0 (eccentric focus)",
      "2-0-2-0 (steady)",
      "3-2-1-0 (pause work)",
      "Explosive concentric (power work)",
      "Slow eccentric 4-0-1-0 (hypertrophy block)"
     ]
    },
    {
     "id": "mainARest",
     "label": "Rest between sets",
     "type": "single",
     "required": false,
     "options": [
      "60 seconds",
      "90 seconds",
      "2 minutes",
      "2–3 minutes",
      "3–5 minutes (heavy strength)",
      "Until breathing recovers (autoregulated)"
     ]
    },
    {
     "id": "mainAEffort",
     "label": "Effort target",
     "type": "single",
     "required": false,
     "options": [
      "RPE 6 — technique day",
      "RPE 7",
      "RPE 8",
      "RPE 9 (experienced, final set only)",
      "RIR 3",
      "RIR 2",
      "RIR 1",
      "Leave 2–3 reps in reserve (default for new clients)"
     ]
    },
    {
     "id": "mainARegression",
     "label": "Regression ready (if form or pain says so)",
     "type": "text",
     "required": false
    },
    {
     "id": "mainAProgression",
     "label": "Progression rule (how load/complexity rises)",
     "type": "single",
     "required": false,
     "options": [
      "Add load when all sets clean at target RPE",
      "Add a rep per set, then load",
      "Double progression (reps range, then load)",
      "Add a set (volume block)",
      "Progress range / complexity before load",
      "Hold — consolidation week"
     ]
    },
    {
     "id": "mainANotes",
     "label": "Main A notes (loads used, form notes)",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 35,
   "id": "phase-main-b",
   "section": "Exercise Phase Builder",
   "title": "Phase E — Main B: Accessory / Hypertrophy",
   "purpose": "The supporting work: weak links from the assessment, balance across patterns, and volume the main lift cannot carry.",
   "fields": [
    {
     "id": "mainBChoices",
     "label": "Accessory exercises selected (select all)",
     "type": "multi",
     "required": false,
     "options": [
      "Romanian deadlift (light)",
      "Split squat / Bulgarian split squat",
      "Step-up",
      "Leg extension",
      "Leg curl (machine or slider)",
      "Hip thrust / glute bridge (loaded)",
      "Cable fly / pec deck",
      "Incline dumbbell press",
      "Lateral raise",
      "Face pull",
      "One-arm dumbbell row",
      "Lat pulldown (variation)",
      "Seated cable row",
      "Biceps curl variation",
      "Triceps pressdown / extension",
      "Calf raise (standing / seated)",
      "Tibialis raise",
      "Other — noted below"
     ]
    },
    {
     "id": "mainBScheme",
     "label": "Accessory scheme",
     "type": "single",
     "required": false,
     "options": [
      "2 × 10–12",
      "3 × 8–10",
      "3 × 10–15",
      "2 × 15–20 (pump / joint-friendly)",
      "Superset pairs (antagonist)",
      "Circuit of 3, × 3 rounds",
      "Myo-rep style finisher (experienced)"
     ]
    },
    {
     "id": "mainBTargets",
     "label": "What the accessory block targets (from findings)",
     "type": "multi",
     "required": false,
     "options": [
      "Single-leg strength gap",
      "Glute strength",
      "Upper-back / posture muscles",
      "Shoulder health",
      "Knee-support strength (quads / hamstrings)",
      "Ankle / calf capacity",
      "Arm development",
      "General hypertrophy volume"
     ]
    },
    {
     "id": "mainBNotes",
     "label": "Main B notes (loads, pairings)",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 36,
   "id": "phase-main-c",
   "section": "Exercise Phase Builder",
   "title": "Phase F — Main C: Conditioning / Energy Systems",
   "purpose": "Conditioning matched to the goal and the day's readiness — a finisher on strength days, the main event on conditioning days.",
   "fields": [
    {
     "id": "condModalities",
     "label": "Modalities used",
     "type": "multi",
     "required": false,
     "options": [
      "Bike",
      "Rower",
      "Ski erg",
      "Treadmill walk / run",
      "Sled push / pull",
      "Battle ropes",
      "Kettlebell swings (coached)",
      "Farmer carry intervals",
      "Bodyweight circuit",
      "Stair climber",
      "None today"
     ]
    },
    {
     "id": "condFormat",
     "label": "Conditioning format",
     "type": "single",
     "required": false,
     "options": [
      "Steady Zone 2 (20–40 min)",
      "Intervals 30 sec on / 30 sec off",
      "Intervals 1:1 work : rest",
      "Intervals 2:1 rest : work (hard day)",
      "Tabata-style 20 / 10 × 8",
      "EMOM finisher (8–12 min)",
      "AMRAP finisher (time-capped)",
      "Tempo intervals (comfortably hard repeats)",
      "None today"
     ]
    },
    {
     "id": "condZone",
     "label": "Intensity zone target",
     "type": "single",
     "required": false,
     "options": [
      "Zone 1 — recovery",
      "Zone 2 — conversational",
      "Zone 3 — tempo",
      "Zone 4 — threshold (experienced)",
      "Zone 5 — short peaks only (cleared, experienced)",
      "RPE-guided (no HR device)"
     ]
    },
    {
     "id": "condDuration",
     "label": "Conditioning duration",
     "type": "single",
     "required": false,
     "options": [
      "5 minutes (finisher)",
      "8–10 minutes",
      "12–15 minutes",
      "20 minutes",
      "30+ minutes (conditioning day)",
      "Skipped — readiness or time"
     ]
    },
    {
     "id": "condOutcome",
     "label": "Conditioning outcome",
     "type": "single",
     "required": false,
     "options": [
      "Completed — no symptoms",
      "Stopped early — client request",
      "Stopped — symptoms (record as red flag, Screen 6)",
      "Not applicable"
     ],
     "redFlag": "Stopped for symptoms: record it on Screen 6 (Red Flags) and complete the referral/hold action.",
     "redFlagOn": [
      "Stopped — symptoms (record as red flag, Screen 6)"
     ]
    },
    {
     "id": "condNotes",
     "label": "Conditioning notes (distances, splits, HR if recorded)",
     "type": "textarea",
     "required": false,
     "redFlag": "Stop conditioning for chest symptoms, unusual breathlessness, dizziness, or palpitations — record as a red flag.",
     "redFlagOn": [
      "ANY_ANSWER"
     ]
    }
   ]
  },
  {
   "n": 37,
   "id": "phase-core",
   "section": "Exercise Phase Builder",
   "title": "Phase G — Core / Trunk",
   "purpose": "Train the trunk by function: resist extension, resist rotation, resist side bend, and carry load — flexion work where appropriate.",
   "fields": [
    {
     "id": "coreChoices",
     "label": "Core exercises selected (select all)",
     "type": "multi",
     "required": false,
     "options": [
      "Dead bug (anti-extension)",
      "Forearm plank (anti-extension)",
      "Body saw (anti-extension)",
      "Pallof press (anti-rotation)",
      "Half-kneeling cable hold (anti-rotation)",
      "Side plank (anti-lateral flexion)",
      "Suitcase carry (anti-lateral flexion)",
      "Farmer carry (loaded carry)",
      "Cable rotation (controlled rotation)",
      "McGill curl-up (flexion, coached)",
      "Stir-the-pot (advanced)",
      "None today"
     ]
    },
    {
     "id": "coreScheme",
     "label": "Core scheme",
     "type": "single",
     "required": false,
     "options": [
      "2 × 8–10 reps (slow)",
      "3 × 20–30 sec holds",
      "2 rounds circuit",
      "Carries: 3 × 20–40 m",
      "Finisher: 5-minute trunk circuit"
     ]
    },
    {
     "id": "coreNotes",
     "label": "Core notes",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 38,
   "id": "phase-cooldown",
   "section": "Exercise Phase Builder",
   "title": "Phase H — Cool-Down & Down-Regulation",
   "purpose": "Bring the system down before stretching: easy movement, then breathing that shifts the client toward recovery.",
   "fields": [
    {
     "id": "coolMovement",
     "label": "Cool-down movement",
     "type": "single",
     "required": false,
     "options": [
      "Easy bike spin",
      "Easy walk",
      "Easy row",
      "None — straight to breathing"
     ]
    },
    {
     "id": "coolDuration",
     "label": "Cool-down duration",
     "type": "single",
     "required": false,
     "options": [
      "2 minutes",
      "3–5 minutes",
      "5–8 minutes",
      "Skipped — time (noted)"
     ]
    },
    {
     "id": "coolBreathing",
     "label": "Breathing drill",
     "type": "multi",
     "required": false,
     "options": [
      "90/90 breathing (feet up)",
      "Crocodile breathing",
      "Box breathing 4-4-4-4",
      "Long-exhale breathing (in 4 / out 8)",
      "Nasal walk-down (walk until nasal breathing is easy)",
      "None today"
     ]
    },
    {
     "id": "sessionRPE",
     "label": "Session RPE — client's rating of the whole session (1–10)",
     "type": "scale",
     "required": false,
     "options": [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
     ]
    },
    {
     "id": "coolCheck",
     "label": "End-of-session check (pain, dizziness, unusual fatigue?)",
     "type": "single",
     "required": true,
     "options": [
      "All clear",
      "New pain — noted and flagged",
      "Dizzy / unwell — sat down, monitored, noted",
      "Unusual fatigue — noted"
     ],
     "redFlag": "Anyone dizzy or unwell stays supervised until recovered. Record it.",
     "redFlagOn": [
      "New pain — noted and flagged",
      "Dizzy / unwell — sat down, monitored, noted",
      "Unusual fatigue — noted"
     ]
    }
   ]
  },
  {
   "n": 39,
   "id": "phase-poststretch",
   "section": "Exercise Phase Builder",
   "title": "Phase I — Post-Workout Stretching & Self-Myofascial Work",
   "purpose": "Now static work belongs: after training, held long enough to matter, targeted at what the session loaded and what the assessment found limited.",
   "fields": [
    {
     "id": "postStretchMenu",
     "label": "Static stretches used, by muscle group (select all)",
     "type": "multi",
     "required": false,
     "options": [
      "Calves — wall stretch",
      "Quads — standing / side-lying stretch",
      "Hamstrings — supine strap stretch",
      "Hip flexors — half-kneeling stretch",
      "Glutes / piriformis — figure-4",
      "Adductors — wide-stance fold / rockback",
      "Chest / pecs — doorframe stretch",
      "Lats — kneeling reach stretch",
      "Triceps / shoulders — cross-body & overhead",
      "Neck — gentle side bend (symptom-free only)",
      "Thoracic — open-book",
      "Lower back — knee-to-chest / child's pose",
      "None today"
     ],
     "hint": "Neck work: gentle, symptom-free only. Stop for pain, dizziness, or any neurological symptoms and record it on Screen 6."
    },
    {
     "id": "postStretchHold",
     "label": "Hold duration per stretch",
     "type": "single",
     "required": false,
     "options": [
      "20 seconds × 1",
      "30 seconds × 1",
      "30 seconds × 2",
      "45–60 seconds × 1",
      "60 seconds × 2 (priority areas)"
     ]
    },
    {
     "id": "postPNF",
     "label": "PNF options used (coach-assisted, consented touch only)",
     "type": "multi",
     "required": false,
     "options": [
      "Contract-relax — hamstrings",
      "Contract-relax — hip flexors",
      "Hold-relax — shoulders",
      "Contract-relax — calves",
      "None today"
     ],
     "redFlag": "PNF is hands-on: confirm hands-on consent for this intervention today (field below). Stop for pain; never force range. Use the no-touch alternatives when consent is not confirmed.",
     "redFlagOn": [
      "ANY_NON_NONE"
     ]
    },
    {
     "id": "pnfConsent",
     "label": "Hands-on consent for PNF today",
     "type": "single",
     "required": false,
     "options": [
      "Confirmed for PNF today",
      "Not confirmed — no-touch alternatives used",
      "Not applicable — no PNF"
     ]
    },
    {
     "id": "postSMR",
     "label": "Foam roll / self-myofascial menu (select all)",
     "type": "multi",
     "required": false,
     "options": [
      "Foam roll — quads",
      "Foam roll — calves",
      "Foam roll — thoracic spine",
      "Foam roll — lats",
      "Ball — glutes",
      "Ball — feet",
      "Ball — pecs / shoulders",
      "None today"
     ]
    },
    {
     "id": "postStretchNotes",
     "label": "Post-workout notes (tightest areas, client feedback)",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 40,
   "id": "phase-recovery",
   "section": "Exercise Phase Builder",
   "title": "Phase J — Recovery Prescription",
   "purpose": "What happens between sessions decides whether the sessions work. Prescribe behaviours, not lectures — two or three, small enough to win.",
   "fields": [
    {
     "id": "recoveryRx",
     "label": "Recovery actions prescribed (select all agreed)",
     "type": "multi",
     "required": false,
     "options": [
      "Sleep target — in bed by an agreed time",
      "Protein at every meal",
      "Protein at breakfast (first two weeks)",
      "Hydration target — bottle count agreed",
      "Daily step target agreed",
      "Walk on rest days",
      "Stretch routine at home (from Phase I menu)",
      "Foam roll at home",
      "Screen-off wind-down before bed",
      "Rest day actually taken"
     ]
    },
    {
     "id": "recoverySleepTarget",
     "label": "Agreed sleep target",
     "type": "single",
     "required": false,
     "options": [
      "7 hours",
      "7.5 hours",
      "8 hours",
      "8+ hours",
      "Consistent wake time first (hours follow)",
      "Not set today"
     ]
    },
    {
     "id": "recoverySoreness",
     "label": "Soreness plan explained",
     "type": "single",
     "required": false,
     "options": [
      "Yes — normal soreness vs warning signs covered",
      "Partially — covered next session",
      "Not covered — flagged for next session"
     ],
     "hint": "Clients are told: muscle soreness peaking at 24–48 hours is normal; sharp pain, joint pain, or pain that changes how they move is a message to the coach, same day."
    },
    {
     "id": "nextSessionFocus",
     "label": "Next session focus",
     "type": "multi",
     "required": false,
     "options": [
      "Progress the main lift",
      "Consolidate technique",
      "Add accessory volume",
      "Conditioning emphasis",
      "Re-test a marker",
      "Mobility / recovery session",
      "Full baseline battery (Session 1 clients)"
     ]
    }
   ]
  },
  {
   "n": 41,
   "id": "goal-architecture",
   "section": "Close — Architecture, Prescription & Follow-Up",
   "title": "Goal Architecture",
   "purpose": "Four layers, built with the client and read back: outcome, milestone, two weeks of behaviours, and if-then plans for their named obstacle.",
   "fields": [
    {
     "id": "milestone90",
     "label": "90-day milestone (measurable, from the 12-month outcome)",
     "type": "textarea",
     "required": true
    },
    {
     "id": "milestoneDate",
     "label": "90-day milestone date",
     "type": "date",
     "required": true
    },
    {
     "id": "milestone180",
     "label": "Day-180 milestone (optional second marker)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "behaviors2wk",
     "label": "First two weeks — behaviour targets (2–3, fully in their control)",
     "type": "textarea",
     "required": true
    },
    {
     "id": "ifThen1",
     "label": "If-then plan 1 (for their named obstacle, in their words)",
     "type": "textarea",
     "required": true,
     "hint": "Format: 'If [situation], then I [action].'"
    },
    {
     "id": "ifThen2",
     "label": "If-then plan 2",
     "type": "textarea",
     "required": false,
     "hint": "Format: 'If [situation], then I [action].'"
    },
    {
     "id": "archConfirmed",
     "label": "Architecture read back and confirmed by the client?",
     "type": "single",
     "required": true,
     "options": [
      "Yes — confirmed",
      "Adjusted in the room — final version recorded",
      "Not yet — follow up"
     ]
    }
   ]
  },
  {
   "n": 42,
   "id": "prescription",
   "section": "Close — Architecture, Prescription & Follow-Up",
   "title": "Prescription & Package Frame",
   "purpose": "Diagnosis → prescription, in their words, before any price. No prices or packages are pre-filled in this wizard — enter only gym-approved text.",
   "fields": [
    {
     "id": "rxProgram",
     "label": "Program prescribed (block structure, in plain language)",
     "type": "textarea",
     "required": true
    },
    {
     "id": "rxRationale",
     "label": "Why this plan (each element tied to something they said)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "rxSupport",
     "label": "Included support",
     "type": "multi",
     "required": false,
     "options": [
      "Program updated every block",
      "Weekly check-in message",
      "Re-tests every 4 weeks with written report",
      "Nutrition habit coaching (coach scope)",
      "Sleep / recovery coaching",
      "Session scheduling priority"
     ]
    },
    {
     "id": "packageRec",
     "label": "Package recommended (gym-approved text only — entered in the room)",
     "type": "text",
     "required": false,
     "hint": "One recommendation. Leave blank until the prescription has been presented."
    },
    {
     "id": "packageTerms",
     "label": "Investment & terms (gym-approved text only — entered in the room)",
     "type": "text",
     "required": false,
     "hint": "Never discount the rate in the room. Cash-flow concerns are answered with structure (payment plan or a smaller package at full price), per the Elite Consultation System."
    }
   ]
  },
  {
   "n": 43,
   "id": "close",
   "section": "Close — Architecture, Prescription & Follow-Up",
   "title": "Objection Handling & The Close",
   "purpose": "One recommendation, one price, then silence. On 'think about it': acknowledge → isolate → answer → ask once. Full scripts live in the app's Objection Help.",
   "fields": [
    {
     "id": "decision",
     "label": "Decision",
     "type": "single",
     "required": true,
     "options": [
      "Yes — booked and paperwork started",
      "Yes — pending partner conversation (follow-up set)",
      "Undecided — follow-up set",
      "No — clean no, door left open",
      "No decision taken — no follow-up agreed"
     ]
    },
    {
     "id": "concernType",
     "label": "Concern raised (if any)",
     "type": "single",
     "required": false,
     "options": [
      "None",
      "Cost — total number (value question)",
      "Cost — cash flow (structure question)",
      "Partner / decision-maker",
      "Time",
      "'I can do this on my own'",
      "'Need to think about it' — unspecified",
      "Fit / trust",
      "Other — noted below"
     ]
    },
    {
     "id": "concernNotes",
     "label": "Concern detail and how it was answered (their words where possible)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "sessionsBooked",
     "label": "First sessions booked in the room",
     "type": "text",
     "required": false,
     "hint": "On a yes: book the first two weeks before they leave, first session within 7 days (48–72 hours is better)."
    },
    {
     "id": "firstSessionDate",
     "label": "First session date",
     "type": "date",
     "required": false
    }
   ]
  },
  {
   "n": 44,
   "id": "follow-up",
   "section": "Close — Architecture, Prescription & Follow-Up",
   "title": "Follow-Up Cadence & 4-Week Re-Test Plan",
   "purpose": "Nothing ends vaguely: booked sessions or a dated follow-up, and re-tests booked as appointments, not remembered.",
   "fields": [
    {
     "id": "followupPlan",
     "label": "Follow-up plan",
     "type": "single",
     "required": true,
     "options": [
      "First sessions booked — no follow-up needed",
      "48-hour follow-up set (specific question)",
      "Partner conversation — call set before they left",
      "7-day follow-up set",
      "Long-term list — occasional check-ins",
      "No follow-up requested by client"
     ]
    },
    {
     "id": "followupDate",
     "label": "Follow-up date & time",
     "type": "text",
     "required": false
    },
    {
     "id": "retestDate",
     "label": "4-week re-test date (booked as an appointment)",
     "type": "date",
     "required": false
    },
    {
     "id": "retestPlan",
     "label": "Re-test plan (markers from Screen 28 + measures from Screens 16–17)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "day30",
     "label": "Day-30 review booked?",
     "type": "single",
     "required": false,
     "options": [
      "Yes — date in notes",
      "Not yet",
      "Not applicable (no package started)"
     ]
    },
    {
     "id": "day90",
     "label": "Day-90 milestone review booked?",
     "type": "single",
     "required": false,
     "options": [
      "Yes — date in notes",
      "Not yet",
      "Not applicable (no package started)"
     ]
    }
   ]
  },
  {
   "n": 45,
   "id": "summary",
   "section": "Close — Architecture, Prescription & Follow-Up",
   "title": "Summary / Client Report",
   "purpose": "The plain-text summary is generated from the recorded answers in the same structure as the Client Report (Report A): goal in their words, milestone map, findings, first-block blueprint, first two weeks, investment, next step. Health and medication notes never appear in it.",
   "fields": [
    {
     "id": "nextStep",
     "label": "Next step (exact: booked session or dated follow-up)",
     "type": "textarea",
     "required": true
    },
    {
     "id": "summarySent",
     "label": "Written summary sent the same evening?",
     "type": "single",
     "required": true,
     "options": [
      "Sent — same evening",
      "Scheduled — sending tonight",
      "Not sent yet",
      "Not applicable"
     ],
     "hint": "The same-day summary is non-negotiable in the Elite Consultation System: 100% standard on the scorecard."
    },
    {
     "id": "summaryChannel",
     "label": "Summary channel",
     "type": "single",
     "required": false,
     "options": [
      "Email",
      "Gym messaging channel",
      "Printed copy handed over",
      "Other"
     ]
    }
   ]
  },
  {
   "n": 46,
   "id": "closeout",
   "section": "Close — Architecture, Prescription & Follow-Up",
   "title": "Coach Close-Out Checklist",
   "purpose": "Five minutes after the client leaves. This screen is what makes the scorecard real.",
   "fields": [
    {
     "id": "closeoutFiled",
     "label": "Consultation record filed (coach document + Client Book FC log)",
     "type": "single",
     "required": true,
     "options": [
      "Filed — both",
      "Filed — coach document only",
      "Not yet — do today"
     ]
    },
    {
     "id": "closeoutStage",
     "label": "Stage that leaked most today (self-grade)",
     "type": "single",
     "required": false,
     "options": [
      "The Frame (pre-consult)",
      "The Open",
      "Discovery",
      "Gap / Reality Check",
      "Movement Snapshot / Quick Win",
      "Goal Architecture",
      "Prescription",
      "Offer / Close",
      "After the FC",
      "None — ran clean"
     ]
    },
    {
     "id": "closeoutDrill",
     "label": "One thing to drill before the next FC",
     "type": "text",
     "required": false
    },
    {
     "id": "closeoutReferrals",
     "label": "Referrals / clearance items still open",
     "type": "textarea",
     "required": false
    },
    {
     "id": "closeoutNotes",
     "label": "Close-out notes",
     "type": "textarea",
     "required": false
    }
   ]
  }
 ]
};
