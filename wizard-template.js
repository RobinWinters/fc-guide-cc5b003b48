'use strict';
// GENERATED from ../wizard-template.json by ../sync_template.py — do not hand-edit.
const WIZARD_TEMPLATE = {
 "id": "mega-wizard-elite-fc",
 "title": "Mega Wizard — Elite Fitness Consultation Template (Functional Core)",
 "version": "3.0.0",
 "built": "2026-12-10",
 "trainer": "Robin Winters, Live Fit Gym",
 "storageKey": "live-fit-mega-wizard-v1",
 "sourceNote": "Wizard v3 (Functional Core), built from the v2 streamlined template by functional/build_template_v3.py. Session arc: Warm-Up (RAMP) -> Active Stretching -> Functional Training (tiered patterns) -> Resistance -> Bodybuilding -> Cool-Down -> Passive Stretching. Every v2 field ID is preserved exactly once across core + advanced; v3 adds the functional tier fields, active-stretch mode, bodybuilding technique and a BFR screening note. Evidence base: RESEARCH-FUNCTIONAL-CORE-2026.md. The web module and PDFs are generated from this file — do not hand-edit generated copies.",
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
    "activeStretchMode",
    "funcLowerPattern",
    "funcUpperPattern",
    "funcLungeCarry",
    "funcRotateGround",
    "mainAExercise",
    "mainAScheme",
    "bbTechnique",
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
   "section": "Start & Safety",
   "title": "Welcome & Setup",
   "purpose": "Who this is, what kind of session this is, and the consents that gate everything after it.",
   "image": "img/start.jpg",
   "fields": [
    {
     "id": "clientName",
     "label": "Client name",
     "type": "text",
     "required": true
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
     "type": "picker-single",
     "required": true,
     "options": [
      "New fitness consultation (FC)",
      "Goal Architecture session (existing client)",
      "Session 1 full baseline",
      "4-week re-test",
      "Chelsea review walkthrough"
     ],
     "moreOptions": [
      "Other"
     ],
     "pickerNoun": "options"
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
    }
   ],
   "advanced": [
    {
     "id": "trainerName",
     "label": "Trainer",
     "type": "single",
     "required": false,
     "options": [
      "Robin Winters",
      "Other Live Fit trainer"
     ]
    },
    {
     "id": "clientAge",
     "label": "Age (as reported)",
     "type": "numeric",
     "unit": "yrs",
     "required": false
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
   "id": "readiness",
   "section": "Start & Safety",
   "title": "Readiness Questions",
   "purpose": "Seven short questions, recorded as reported. Any “yes” is flagged — it is not a diagnosis, it just changes what happens today.",
   "image": "img/stage-1.jpg",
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
     ],
     "infoFlag": "Yes recorded - note the follow-up detail in Add detail and follow gym policy. This answer alone does not hold training.",
     "infoFlagOn": [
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
     ],
     "infoFlag": "Yes recorded - note the follow-up detail in Add detail and follow gym policy. This answer alone does not hold training.",
     "infoFlagOn": [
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
   ],
   "advanced": [
    {
     "id": "parqFollowup",
     "label": "Follow-up detail for any 'yes' (what, when, current status — client's words)",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 3,
   "id": "health",
   "section": "Start & Safety",
   "title": "Health, Injuries & Red Flags",
   "purpose": "What the client reports about their health and injuries, and the stop-and-refer list. Recorded, never interpreted.",
   "image": "img/stage-2.jpg",
   "fields": [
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
     "id": "injAreas",
     "label": "Areas with current or past injury (select all)",
     "type": "picker-multi",
     "required": true,
     "options": [
      "None reported",
      "Lower back",
      "Shoulder",
      "Knee",
      "Hip"
     ],
     "moreOptions": [
      "Neck",
      "Elbow / wrist",
      "Ankle / foot",
      "Other — noted below"
     ],
     "pickerNoun": "areas"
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
    }
   ],
   "advanced": [
    {
     "id": "hhConditions",
     "label": "Reported conditions (select all the client reports)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None reported",
      "High blood pressure",
      "Heart condition",
      "Diabetes / blood-sugar condition",
      "Back / neck condition",
      "Joint arthritis"
     ],
     "moreOptions": [
      "Asthma / breathing condition",
      "Thyroid condition",
      "Mental-health condition",
      "Pregnancy / recent postpartum",
      "Cancer history",
      "Other — noted below"
     ],
     "pickerNoun": "conditions"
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
     "id": "hhAllergies",
     "label": "Allergies or sensitivities the client reports (incl. latex, supplements)",
     "type": "text",
     "required": false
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
     "id": "hhNotes",
     "label": "Health history notes (client's words where possible)",
     "type": "textarea",
     "required": false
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
    },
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
     "type": "picker-multi",
     "required": false,
     "options": [
      "None reported",
      "Dizziness / light-headedness",
      "Fatigue / low energy",
      "Heart rate runs lower or higher than expected",
      "Balance effects"
     ],
     "moreOptions": [
      "Heat sensitivity",
      "Other — noted below"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "medSupps",
     "label": "Supplements the client reports taking",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None reported",
      "Protein powder",
      "Creatine",
      "Pre-workout / caffeine products",
      "Multivitamin"
     ],
     "moreOptions": [
      "Vitamin D",
      "Omega-3 / fish oil",
      "Magnesium",
      "Herbal products",
      "Other — noted below"
     ],
     "pickerNoun": "options"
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
   "n": 4,
   "id": "red-flags",
   "section": "Start & Safety",
   "title": "Red Flags & Actions",
   "purpose": "The stop-and-refer list. Anything flagged here gets an action recorded before any training happens.",
   "image": "img/stage-1.jpg",
   "fields": [
    {
     "id": "rfPresent",
     "label": "Red flags present today (select all that apply)",
     "type": "picker-multi",
     "required": true,
     "options": [
      "None present",
      "Chest pain or pressure (now or on exertion)",
      "Dizziness, fainting, or palpitations",
      "Acute injury (less than 2 weeks, undiagnosed)",
      "New unexplained pain, swelling, or neurological symptoms"
     ],
     "redFlag": "Any item other than 'None present' requires the action below to be recorded before any training.",
     "redFlagOn": [
      "ANY_NON_NONE"
     ],
     "moreOptions": [
      "Unexplained breathlessness out of proportion to effort",
      "Doctor said supervised exercise only — no clearance on file",
      "Recent surgery — not yet cleared to train",
      "Reported uncontrolled blood pressure",
      "Pregnancy with clinician restrictions on file"
     ],
     "pickerNoun": "red flags"
    },
    {
     "id": "rfAction",
     "label": "Action taken",
     "type": "picker-single",
     "required": true,
     "options": [
      "Proceed — no flags",
      "Proceed modified — flagged area/activity avoided",
      "Hold — medical clearance requested",
      "Refer — physician",
      "Stop session — urgent symptoms today"
     ],
     "moreOptions": [
      "Refer — physical therapist",
      "Refer — registered dietitian",
      "Refer — mental-health professional"
     ],
     "pickerNoun": "actions"
    }
   ],
   "advanced": [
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
   "n": 5,
   "id": "goals",
   "section": "Goals & Discovery",
   "title": "Their Goal",
   "purpose": "One primary goal, in their words — plus why it matters and why now. This drives everything that follows.",
   "image": "img/stage-3.jpg",
   "fields": [
    {
     "id": "goalPrimary",
     "label": "Primary goal (one)",
     "type": "picker-single",
     "required": true,
     "options": [
      "Lose body fat",
      "Build muscle / get stronger",
      "Move without pain",
      "Confidence / look and feel better"
     ],
     "moreOptions": [
      "Improve fitness / endurance",
      "Sport performance",
      "Mobility / flexibility",
      "Health markers (as directed by their clinician)",
      "Return to activity after a layoff",
      "Other — in their words below"
     ],
     "pickerNoun": "goals"
    },
    {
     "id": "goal12mo",
     "label": "“What are you hoping is different 12 months from now?” (their words, verbatim where possible)",
     "type": "textarea",
     "required": true,
     "hint": "Push past the first vague answer: 'If you were in shape, what would be different in an ordinary week?'"
    },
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
    }
   ],
   "advanced": [
    {
     "id": "goalSecondary",
     "label": "Secondary goals (select all that apply)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None — one goal only",
      "Lose body fat",
      "Build muscle / get stronger",
      "Improve fitness / endurance",
      "Move without pain"
     ],
     "moreOptions": [
      "Sport performance",
      "Mobility / flexibility",
      "Better sleep / energy",
      "Stress management",
      "Balance / fall prevention"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "goalMeasure",
     "label": "How will we know it worked? (agreed measure)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Scale weight / body composition",
      "Circumferences",
      "Strength numbers",
      "A specific activity (hike, race, stairs)",
      "How clothes fit / photos"
     ],
     "moreOptions": [
      "Pain frequency",
      "Energy / sleep ratings",
      "Clinician-measured markers (their clinician's domain)"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "goalPriority",
     "label": "If two goals compete for time, which wins?",
     "type": "text",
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
   "n": 6,
   "id": "history",
   "section": "Goals & Discovery",
   "title": "History & Commitment",
   "purpose": "What they have tried before decides what will stick. The commitment score surfaces the real concern early.",
   "image": "img/stage-8.jpg",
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
     "type": "picker-single",
     "required": true,
     "options": [
      "New to exercise",
      "Some experience — under 1 year consistent",
      "1–3 years consistent",
      "3+ years consistent",
      "Former athlete / advanced background"
     ],
     "moreOptions": [
      "Returning after a long layoff"
     ],
     "pickerNoun": "options"
    },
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
     "id": "realityFreq",
     "label": "Agreed weekly frequency from the Reality Check",
     "type": "picker-single",
     "required": true,
     "options": [
      "1× per week",
      "2× per week",
      "3× per week",
      "4× per week",
      "Not yet agreed"
     ],
     "moreOptions": [
      "5+× per week"
     ],
     "pickerNoun": "options"
    }
   ],
   "advanced": [
    {
     "id": "histWhyEnded",
     "label": "Why past attempts ended (select all)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Structure / accountability disappeared",
      "Injury or pain",
      "Schedule / life change",
      "Boredom",
      "Too hard / too fast"
     ],
     "moreOptions": [
      "Cost",
      "Did not see results",
      "Never really started",
      "Still training — adding coaching"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "prefLikes",
     "label": "Exercise likes (select all)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Free weights",
      "Machines",
      "Bodyweight",
      "Cardio machines",
      "Classes / groups"
     ],
     "moreOptions": [
      "Outdoor training",
      "Short intense sessions",
      "Longer steady sessions",
      "Learning new skills",
      "Not sure yet"
     ],
     "pickerNoun": "options"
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
   "n": 7,
   "id": "schedule",
   "section": "Goals & Discovery",
   "title": "Schedule & Support",
   "purpose": "The days that are real, and the one barrier the plan has to solve. Solve the calendar in the room.",
   "image": "img/stage-5.jpg",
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
     "type": "picker-multi",
     "required": false,
     "options": [
      "Early morning (before 8am)",
      "Morning (8am–12pm)",
      "Evening (after 5pm)",
      "Varies week to week"
     ],
     "moreOptions": [
      "Midday (12–2pm)",
      "Afternoon (2–5pm)"
     ],
     "pickerNoun": "times"
    },
    {
     "id": "barrierMain",
     "label": "“What's actually getting in the way right now?” (main barrier)",
     "type": "picker-single",
     "required": true,
     "options": [
      "Time / schedule",
      "Pain or injury worry",
      "Not knowing what to do",
      "Motivation / consistency",
      "Cost"
     ],
     "moreOptions": [
      "Energy / sleep",
      "Family / partner logistics",
      "Confidence / gym anxiety",
      "Other — noted below"
     ],
     "pickerNoun": "barriers"
    },
    {
     "id": "supportWho",
     "label": "Who else is involved in decisions about training, if anyone?",
     "type": "text",
     "required": false
    }
   ],
   "advanced": [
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
     "id": "barrierNotes",
     "label": "Barrier detail (their words)",
     "type": "textarea",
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
   "n": 8,
   "id": "lifestyle",
   "section": "Lifestyle & Measures",
   "title": "Lifestyle Snapshot",
   "purpose": "Sleep, stress, steps and protein — the recovery inputs that decide how much training this client can absorb.",
   "image": "img/stage-2.jpg",
   "fields": [
    {
     "id": "sleepHours",
     "label": "Typical sleep per night",
     "type": "picker-single",
     "required": true,
     "options": [
      "Under 5 hours",
      "5–6 hours",
      "6–7 hours",
      "7–8 hours",
      "8+ hours"
     ],
     "moreOptions": [
      "Highly variable"
     ],
     "pickerNoun": "options"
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
    }
   ],
   "advanced": [
    {
     "id": "sleepIssues",
     "label": "Sleep issues reported",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None reported",
      "Trouble falling asleep",
      "Wakes during the night",
      "Early waking",
      "Snoring / sleep apnoea reported"
     ],
     "moreOptions": [
      "Shift work / irregular hours",
      "Screens late at night",
      "Caffeine timing"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "stressSources",
     "label": "Main stress sources",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Work",
      "Family / caregiving",
      "Finances",
      "Health",
      "Schedule overload"
     ],
     "moreOptions": [
      "Other — noted below",
      "Prefers not to say"
     ],
     "pickerNoun": "options"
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
    },
    {
     "id": "occType",
     "label": "Occupation activity type",
     "type": "single",
     "required": false,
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
     "id": "postureLoad",
     "label": "Posture / position loads in their day",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None notable",
      "Prolonged sitting",
      "Prolonged standing",
      "Repetitive lifting",
      "Overhead work"
     ],
     "moreOptions": [
      "Long driving",
      "Screen / phone neck load",
      "Carrying children"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "activityOutside",
     "label": "Activity outside the gym",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None currently",
      "Walking / hiking",
      "Running",
      "Cycling",
      "Swimming"
     ],
     "moreOptions": [
      "Team sports",
      "Yoga / Pilates",
      "Gardening / housework"
     ],
     "pickerNoun": "options"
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
    },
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
     "type": "picker-multi",
     "required": false,
     "options": [
      "None",
      "Vegetarian",
      "Vegan",
      "Gluten-free",
      "Dairy-free"
     ],
     "moreOptions": [
      "Clinician-directed diet (record, do not modify)",
      "Religious / cultural pattern",
      "Allergies — see health history"
     ],
     "pickerNoun": "options"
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
    },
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
     "type": "picker-multi",
     "required": false,
     "options": [
      "None structured",
      "Stretching",
      "Foam rolling",
      "Walking on rest days",
      "Sauna / heat"
     ],
     "moreOptions": [
      "Cold exposure",
      "Massage",
      "Rest days actually taken",
      "Trains every day — no rest days"
     ],
     "pickerNoun": "options"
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
    }
   ]
  },
  {
   "n": 9,
   "id": "measures",
   "section": "Lifestyle & Measures",
   "title": "Key Measures",
   "purpose": "The starting line every re-test compares against. Ask before weighing — declined is a complete answer.",
   "image": "img/stage-6.jpg",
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
     "id": "circWaist",
     "label": "Waist circumference",
     "type": "numeric",
     "unit": "cm",
     "required": false
    }
   ],
   "advanced": [
    {
     "id": "heightCm",
     "label": "Height",
     "type": "numeric",
     "unit": "cm",
     "required": false
    },
    {
     "id": "vitalsNotes",
     "label": "Vitals notes (method, time of day, skip reasons)",
     "type": "textarea",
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
     "id": "bodyCompValue",
     "label": "Body composition result (as given by the device/method)",
     "type": "text",
     "required": false,
     "hint": "Record the device output as-is. Note hydration/recent exercise in the notes — BIA values move with both."
    },
    {
     "id": "photosTaken",
     "label": "Progress photos taken today (per consent on Step 1)",
     "type": "single",
     "required": false,
     "options": [
      "Yes — front / side / back",
      "Partial — noted",
      "No — consent declined",
      "No — deferred to Session 1"
     ]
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
    }
   ]
  },
  {
   "n": 10,
   "id": "mobility",
   "section": "Movement Assessment",
   "title": "Posture & Mobility",
   "purpose": "A quick look at how they stand and the three mobility checks that change exercise selection most.",
   "image": "img/stage-4.jpg",
   "fields": [
    {
     "id": "postShoulders",
     "label": "Shoulders",
     "type": "picker-single",
     "required": false,
     "options": [
      "Level and neutral",
      "Rounded forward",
      "One side elevated",
      "One side depressed",
      "Not observed"
     ],
     "moreOptions": [
      "Skipped — reason in notes"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "postPelvis",
     "label": "Pelvis / lower back",
     "type": "picker-single",
     "required": false,
     "options": [
      "Neutral",
      "Anterior tilt presentation",
      "Posterior tilt presentation",
      "Lateral tilt (one side higher)",
      "Not observed"
     ],
     "moreOptions": [
      "Skipped — reason in notes"
     ],
     "pickerNoun": "options"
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
    }
   ],
   "advanced": [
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
    },
    {
     "id": "mobAnkleWall",
     "label": "Ankle knee-to-wall — distance",
     "type": "lr-numeric",
     "unit": "cm",
     "required": false,
     "hint": "Record each side in cm. Note the number, not a verdict."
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
    },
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
    }
   ]
  },
  {
   "n": 11,
   "id": "movement-a",
   "section": "Movement Assessment",
   "title": "Movement — Squat & Hinge",
   "purpose": "The two patterns everything else is built on. Grade the pattern, tap what you see, regress if you need to.",
   "image": "img/stage-4.jpg",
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
     "type": "picker-multi",
     "required": false,
     "options": [
      "None observed",
      "Knees cave in",
      "Heels lift",
      "Torso dumps forward",
      "Depth limited"
     ],
     "moreOptions": [
      "Feet turn out",
      "Arms fall forward",
      "Low back arches",
      "Low back rounds at the bottom",
      "Left / right shift"
     ],
     "pickerNoun": "faults"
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
     "type": "picker-multi",
     "required": false,
     "options": [
      "None observed",
      "Back rounds",
      "It turns into a squat",
      "Neck cranes up"
     ],
     "moreOptions": [
      "Load drifts away from the legs",
      "Lean-back finish",
      "Knees lock out early"
     ],
     "pickerNoun": "faults"
    }
   ],
   "advanced": [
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
   "n": 12,
   "id": "movement-b",
   "section": "Movement Assessment",
   "title": "Movement — Lunge, Push, Pull, Carry",
   "purpose": "Single-leg control, the two upper-body patterns, and a loaded carry. Elevated and scaled versions count.",
   "image": "img/stage-4.jpg",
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
     "id": "pushGrade",
     "label": "Push pattern (push-up or elevated push) — level achieved",
     "type": "picker-single",
     "required": true,
     "options": [
      "Full push-up, clean",
      "Full push-up, minor faults",
      "Elevated push-up, clean",
      "Knee push-up, clean",
      "Pain — stopped"
     ],
     "moreOptions": [
      "Wall push only today",
      "Not tested — reason in notes"
     ],
     "pickerNoun": "levels"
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
   ],
   "advanced": [
    {
     "id": "lungeFaults",
     "label": "Lunge faults observed (select all)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None observed",
      "Front knee caves in",
      "Trunk dumps forward",
      "Pelvis drops or rotates",
      "Balance goes"
     ],
     "moreOptions": [
      "Stride too short / long",
      "Heel lifts early",
      "Knee dives inside the foot",
      "One side clearly less"
     ],
     "pickerNoun": "options"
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
     "id": "pushFaults",
     "label": "Push faults observed (select all)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None observed",
      "Hips sag",
      "Hips pike up",
      "Elbows flare wide",
      "Head dives"
     ],
     "moreOptions": [
      "Short range",
      "Shoulder shrugs to ears"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "pullFaults",
     "label": "Pull faults observed (select all)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None observed",
      "Shrugs to ears (upper trap dominates)",
      "Elbows flare / shoulder rolls forward",
      "Trunk rotates or rocks",
      "Short range at the back"
     ],
     "moreOptions": [
      "Neck cranes"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "carryFaults",
     "label": "Carry faults observed (select all)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None observed",
      "Loaded shoulder shrugs",
      "Leaning away from the load",
      "Leaning into the load",
      "Gait gets sloppy"
     ],
     "moreOptions": [
      "Grip gives out early"
     ],
     "pickerNoun": "options"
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
     "type": "picker-multi",
     "required": false,
     "options": [
      "Steady and even",
      "Short stride",
      "Trunk sway",
      "Feet turn out",
      "Limp / favouring a side"
     ],
     "moreOptions": [
      "Arms do not swing",
      "Not observed"
     ],
     "pickerNoun": "options"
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
     "id": "lppNotes",
     "label": "Lunge / push / pull notes",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 13,
   "id": "quick-win",
   "section": "Movement Assessment",
   "title": "Quick Win & Findings",
   "purpose": "Fix one thing live, let them feel the difference, then state two or three findings tied to their goal.",
   "image": "img/stage-1.jpg",
   "fields": [
    {
     "id": "quickWinTarget",
     "label": "Quick-win target (the one finding addressed live)",
     "type": "picker-single",
     "required": true,
     "options": [
      "Ankle mobility → squat depth",
      "Hinge cue → back-sparing pattern",
      "Breathing & brace reset → trunk stiffness",
      "Glute activation → knee tracking",
      "Balance drill → single-leg control"
     ],
     "moreOptions": [
      "Thoracic mobility → overhead position",
      "Other — noted below",
      "No quick win today — reason in notes"
     ],
     "pickerNoun": "targets"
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
   ],
   "advanced": []
  },
  {
   "n": 14,
   "id": "testing",
   "section": "Testing",
   "title": "Testing & Re-Test Markers",
   "purpose": "One or two simple, repeatable tests today — and the markers that get re-tested every four weeks.",
   "image": "img/stage-6.jpg",
   "fields": [
    {
     "id": "strProtocol",
     "label": "Strength protocol used today",
     "type": "picker-multi",
     "required": false,
     "options": [
      "5RM estimate (top set, RPE-capped)",
      "Top set at RPE 8 + back-off set",
      "Machine-based top set",
      "None today — see skip reason"
     ],
     "moreOptions": [
      "3RM estimate (experienced clients only)",
      "Isometric hold (e.g. mid-thigh position, if equipped)"
     ],
     "pickerNoun": "protocols"
    },
    {
     "id": "cardioProtocol",
     "label": "Cardio protocol used today",
     "type": "picker-single",
     "required": false,
     "options": [
      "6-minute walk test (distance)",
      "3-minute step test (recovery HR)",
      "12-minute bike (distance)",
      "Talk-test Zone 2 check (10 min steady)",
      "None today — see skip reason"
     ],
     "moreOptions": [
      "Treadmill walk test (incline, time)",
      "Row — 500 m time (experienced only)"
     ],
     "pickerNoun": "protocols"
    },
    {
     "id": "retestMarkers",
     "label": "Re-test markers chosen (2–3)",
     "type": "picker-multi",
     "required": true,
     "options": [
      "Top-set strength (named lift)",
      "Push-up test",
      "Cardio protocol result",
      "Waist circumference",
      "Single-leg balance (sec)"
     ],
     "moreOptions": [
      "Ankle knee-to-wall (cm)",
      "Plank hold",
      "Weight / body composition",
      "Hill / walk test (time)",
      "Pain frequency (client-reported)"
     ],
     "pickerNoun": "markers"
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
   ],
   "advanced": [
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
    },
    {
     "id": "endTests",
     "label": "Endurance tests used",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None today — see skip reason",
      "Push-up test (max clean reps, level noted)",
      "Forearm plank hold (time)",
      "Wall sit (time)",
      "1-minute air squat (reps)"
     ],
     "moreOptions": [
      "30-second sit-to-stand (reps)",
      "Side plank hold, each side (time)"
     ],
     "pickerNoun": "options"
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
     "type": "picker-multi",
     "required": false,
     "options": [
      "Countermovement / vertical jump",
      "Standing broad jump",
      "Medicine-ball chest pass (distance)",
      "Seated medicine-ball throw (distance)",
      "None today — see skip reason"
     ],
     "pickerNoun": "options"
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
     "redFlag": "Stopped for symptoms: record it on Step 4 (Red Flags) and complete the referral/hold action before any further testing.",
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
     "redFlag": "Stop any cardio test immediately for chest pain, unusual breathlessness, dizziness, or palpitations. Record it as a red flag on Step 4 (Red Flags).",
     "redFlagOn": [
      "Medical flag — clearance pending",
      "Chest symptoms or unusual breathlessness today",
      "Recent illness — client reports not fully recovered"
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
    }
   ]
  },
  {
   "n": 15,
   "id": "session-setup",
   "section": "Training Core",
   "title": "Session Setup",
   "purpose": "The frame for today's session: focus, length, and readiness. In an FC this builder is a prescription sketch drawn from the movement snapshot; the full session build runs at Session 1.",
   "image": "img/stage-6.jpg",
   "fields": [
    {
     "id": "sessionFocus",
     "label": "Session focus",
     "type": "picker-single",
     "required": true,
     "options": [
      "Full body",
      "Lower body emphasis",
      "Upper body emphasis",
      "Mobility / recovery session"
     ],
     "moreOptions": [
      "Conditioning emphasis",
      "Assessment / re-test session",
      "Squat pattern day",
      "Hinge pattern day",
      "Push emphasis",
      "Pull emphasis"
     ],
     "pickerNoun": "focus options"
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
     "id": "sessionReadiness",
     "label": "Client readiness today (sleep, soreness, energy — from the Lifestyle Snapshot and today's check-in)",
     "type": "single",
     "required": false,
     "options": [
      "Green — full session as planned",
      "Yellow — reduce volume or intensity one notch",
      "Red — mobility / recovery session instead"
     ],
     "hint": "A red day is a programming decision, not a failure. Record it and build the recovery session."
    }
   ],
   "advanced": [
    {
     "id": "sessionEquip",
     "label": "Equipment available",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Dumbbells",
      "Kettlebells",
      "Barbell & rack",
      "Cables",
      "Machines",
      "Bodyweight only"
     ],
     "moreOptions": [
      "Bands",
      "TRX / suspension",
      "Medicine balls",
      "Sled",
      "Cardio machines"
     ],
     "pickerNoun": "equipment"
    }
   ]
  },
  {
   "n": 16,
   "id": "warmup",
   "section": "Training Core",
   "title": "Warm-Up — RAMP",
   "purpose": "RAMP structure: Raise the temperature, Activate the muscles the session loads, Mobilise the joints it uses, then Potentiate with ramp-up sets toward the first lift.",
   "image": "img/stage-4.jpg",
   "fields": [
    {
     "id": "warmGenChoice",
     "label": "Raise — general aerobic warm-up",
     "type": "picker-single",
     "required": true,
     "options": [
      "Bike (easy spin)",
      "Treadmill incline walk",
      "Rower (easy)",
      "Bodyweight circuit (jacks, marching, squats)"
     ],
     "moreOptions": [
      "Ski erg (easy)",
      "Elliptical",
      "Stair climber (easy)",
      "Jump rope (experienced only)",
      "None — client already warm from activity"
     ],
     "pickerNoun": "warm-up options"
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
     "id": "warmDynMobility",
     "label": "Activate & Mobilise — dynamic mobility (select all used)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Leg swings — front to back",
      "Inchworm",
      "World's Greatest Stretch",
      "90/90 hip switches"
     ],
     "moreOptions": [
      "Cat-cow (dynamic)",
      "Leg swings — lateral",
      "Walking lunge with rotation",
      "Open-the-gate / close-the-gate",
      "Thoracic rotations (quadruped)",
      "Arm circles / band dislocates",
      "A-skips / marching drills",
      "Cossack squat (bodyweight)"
     ],
     "pickerNoun": "mobility drills"
    },
    {
     "id": "warmRamp",
     "label": "Potentiate — ramp-up sets for the first lift",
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
   ],
   "advanced": [
    {
     "id": "primeAreas",
     "label": "Priming targets for today (from assessment findings)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Ankles",
      "Hips — glutes",
      "Hips — flexors",
      "Thoracic spine",
      "Shoulders / scapula"
     ],
     "moreOptions": [
      "Core / trunk",
      "Neck / jaw release",
      "Feet"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "primeDrills",
     "label": "Priming drills selected",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None today",
      "Ankle rocks (knee-to-wall drill)",
      "Glute bridge hold",
      "Clamshell",
      "Dead bug breathing"
     ],
     "moreOptions": [
      "Cat-cow",
      "Thoracic opener over foam roll",
      "Band pull-apart (light)",
      "Toe yoga / foot drills"
     ],
     "pickerNoun": "options"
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
     "id": "warmActGlute",
     "label": "Glute activation",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None today",
      "Glute bridge",
      "Single-leg glute bridge",
      "Clamshell",
      "Banded lateral walk"
     ],
     "moreOptions": [
      "Standing hip abduction",
      "Fire hydrant"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "warmActCore",
     "label": "Core activation",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None today",
      "Dead bug",
      "Bird dog",
      "McGill curl-up",
      "Side plank (short)"
     ],
     "moreOptions": [
      "Pallof press (light)"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "warmActScap",
     "label": "Scapular / shoulder activation",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None today",
      "Band pull-apart",
      "Scap push-up",
      "Wall slide",
      "Prone Y / T / W"
     ],
     "moreOptions": [
      "Serratus punch",
      "Face pull (light)"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "warmMovePrep",
     "label": "Movement prep specific to today's main lift",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None — general prep only",
      "Empty-bar / dowel pattern rehearsal",
      "Goblet squat rehearsal",
      "Kettlebell deadlift rehearsal",
      "Box squat rehearsal"
     ],
     "moreOptions": [
      "Press rehearsal (light dumbbells)",
      "Row rehearsal (light)"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "primeBreathing",
     "label": "Breathing / downshift drill",
     "type": "picker-multi",
     "required": false,
     "options": [
      "90/90 supine breathing (feet on wall/box)",
      "Box breathing 4-4-4-4",
      "None today"
     ],
     "moreOptions": [
      "Crocodile breathing (prone)",
      "Hook-lying breathing with reach"
     ],
     "pickerNoun": "breathing drills"
    }
   ]
  },
  {
   "n": 17,
   "id": "prestretch",
   "section": "Training Core",
   "title": "Active Stretching & Mobility",
   "purpose": "Active range before training: dynamic movement and end-range control. Mobility is range you can use, not just range you have. Pain-free range only — stop on joint pain.",
   "image": "img/stage-4.jpg",
   "fields": [
    {
     "id": "preStretchMenu",
     "label": "Dynamic / active stretches used, by area (select all)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Ankles — rocks & circles",
      "Hip flexors — dynamic lunge reach",
      "Hips — 90/90 switches & open-gate",
      "Thoracic — quadruped rotations"
     ],
     "hint": "Neck work: gentle dynamic range only, symptom-free. Stop for pain, dizziness, or any neurological symptoms and record it on Step 4 (Red Flags).",
     "moreOptions": [
      "Hamstrings — dynamic leg swings / inchworm reaches",
      "None today",
      "Calves — dynamic wall stretch",
      "Glutes — dynamic figure-4 walk",
      "Chest / shoulders — dynamic doorframe openers",
      "Neck — gentle dynamic range",
      "Wrists — dynamic rocks"
     ],
     "pickerNoun": "stretches"
    },
    {
     "id": "activeStretchMode",
     "label": "End-range control work today",
     "type": "single",
     "required": false,
     "options": [
      "CARs-style joint circles — slow, full available range",
      "End-range isometric holds — contract at the edge of range",
      "Loaded mobility — strength through the full range",
      "None today — dynamic work only"
     ]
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
    }
   ],
   "advanced": [
    {
     "id": "preStretchTarget",
     "label": "Specific restriction targeted (if brief static work used)",
     "type": "text",
     "required": false
    }
   ]
  },
  {
   "n": 18,
   "id": "functional",
   "section": "Training Core",
   "title": "Functional Training — Movement Patterns",
   "purpose": "The patterns daily life loads — squat, hinge, push, pull, step, carry, rotate. The starting tier is chosen from the movement observed today and adjusted with coaching feedback. Tier 1 Foundation: supported and controlled. Tier 2 Build: free and unilateral. Tier 3 Challenge: loaded, offset or reactive. In an FC, demonstrate one pattern; the full block is Session 1 work.",
   "image": "img/functional.jpg",
   "fields": [
    {
     "id": "funcLowerPattern",
     "label": "Squat & hinge — tier today",
     "type": "single",
     "required": false,
     "options": [
      "Tier 1 — Box squat + dowel hinge (supported)",
      "Tier 2 — Goblet squat + kettlebell deadlift",
      "Tier 3 — Barbell squat (loaded) + trap-bar deadlift (heavy)"
     ]
    },
    {
     "id": "funcUpperPattern",
     "label": "Push & pull — tier today",
     "type": "single",
     "required": false,
     "options": [
      "Tier 1 — Elevated push-up + band row",
      "Tier 2 — Push-up / floor press + dumbbell row",
      "Tier 3 — Loaded press + weighted pull-up progression"
     ]
    },
    {
     "id": "funcLungeCarry",
     "label": "Step, lunge & carry — tier today",
     "type": "single",
     "required": false,
     "options": [
      "Tier 1 — Supported split squat + light farmer carry",
      "Tier 2 — Reverse lunge + suitcase (offset) carry",
      "Tier 3 — Loaded walking lunge + heavy offset carry"
     ]
    },
    {
     "id": "funcRotateGround",
     "label": "Rotation & ground work — tier today",
     "type": "single",
     "required": false,
     "options": [
      "Tier 1 — Dead bug (feet-down) + standing Pallof press",
      "Tier 2 — Half-kneeling chop & lift + get-up halves",
      "Tier 3 — Full get-up + medicine-ball rotational throw"
     ]
    },
    {
     "id": "funcDial",
     "label": "Progress today by changing one dial",
     "type": "single",
     "required": false,
     "options": [
      "Load — same pattern, heavier or lighter",
      "Complexity — a harder variation of the same pattern",
      "Tempo — slower, paused, or faster reps",
      "Stability — a less stable base or an offset load"
     ]
    }
   ],
   "advanced": [
    {
     "id": "coreChoices",
     "label": "Core exercises selected (select all)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Dead bug (anti-extension)",
      "Forearm plank (anti-extension)",
      "Pallof press (anti-rotation)",
      "Side plank (anti-lateral flexion)",
      "Suitcase carry (anti-lateral flexion)"
     ],
     "moreOptions": [
      "Body saw (anti-extension)",
      "Half-kneeling cable hold (anti-rotation)",
      "Farmer carry (loaded carry)",
      "Cable rotation (controlled rotation)",
      "McGill curl-up (flexion, coached)",
      "Stir-the-pot (advanced)",
      "None today"
     ],
     "pickerNoun": "core exercises"
    }
   ]
  },
  {
   "n": 19,
   "id": "main-lift",
   "section": "Training Core",
   "title": "Resistance — Main Strength Lift",
   "purpose": "One primary pattern, one exercise, one scheme. The full exercise library is under More options.",
   "image": "img/stage-6.jpg",
   "fields": [
    {
     "id": "mainAPattern",
     "label": "Primary pattern",
     "type": "picker-single",
     "required": true,
     "options": [
      "Squat",
      "Hinge",
      "Horizontal push",
      "Horizontal pull"
     ],
     "moreOptions": [
      "Vertical push",
      "Vertical pull",
      "Power (jump / throw / Olympic derivative)",
      "Unilateral lower body"
     ],
     "pickerNoun": "patterns"
    },
    {
     "id": "mainAExercise",
     "label": "Primary exercise",
     "type": "picker-single",
     "required": true,
     "options": [
      "Goblet squat",
      "Trap-bar deadlift",
      "Bench press",
      "Barbell row"
     ],
     "moreOptions": [
      "Romanian deadlift",
      "Leg press",
      "Back squat",
      "Front squat",
      "Safety-bar squat",
      "Box squat",
      "Hack squat",
      "Conventional deadlift",
      "Sumo deadlift",
      "Hip thrust",
      "Dumbbell bench press",
      "Overhead press",
      "Push press",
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
     ],
     "pickerNoun": "exercises"
    },
    {
     "id": "mainAScheme",
     "label": "Sets × reps scheme",
     "type": "picker-single",
     "required": true,
     "options": [
      "3 × 8",
      "5 × 5",
      "4 × 6",
      "Top set + 2 back-off sets"
     ],
     "moreOptions": [
      "3 × 10",
      "4 × 8",
      "Cluster sets (intra-set rest)",
      "EMOM × 10 (power / skill)",
      "Ramp to one top set (experienced)",
      "Tempo sets (see tempo field)"
     ],
     "pickerNoun": "schemes"
    },
    {
     "id": "mainAEffort",
     "label": "Effort target",
     "type": "picker-single",
     "required": false,
     "options": [
      "RPE 7",
      "RPE 8",
      "RIR 2",
      "Leave 2–3 reps in reserve (default for new clients)"
     ],
     "moreOptions": [
      "RPE 6 — technique day",
      "RPE 9 (experienced, final set only)",
      "RIR 3",
      "RIR 1"
     ],
     "pickerNoun": "effort targets"
    }
   ],
   "advanced": [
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
   "n": 20,
   "id": "accessory",
   "section": "Training Core",
   "title": "Bodybuilding — Accessories",
   "purpose": "Hard sets close to failure, counted per muscle across the week — track the count and adjust to the client's response and recovery; beginners start at the low end.",
   "image": "img/stage-6.jpg",
   "fields": [
    {
     "id": "mainBChoices",
     "label": "Accessory exercises selected (select all)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Split squat / Bulgarian split squat",
      "Hip thrust / glute bridge (loaded)",
      "Face pull",
      "Lateral raise"
     ],
     "moreOptions": [
      "Romanian deadlift (light)",
      "Step-up",
      "Leg extension",
      "Leg curl (machine or slider)",
      "Cable fly / pec deck",
      "Incline dumbbell press",
      "One-arm dumbbell row",
      "Lat pulldown (variation)",
      "Seated cable row",
      "Biceps curl variation",
      "Triceps pressdown / extension",
      "Calf raise (standing / seated)",
      "Tibialis raise",
      "Other — noted below"
     ],
     "pickerNoun": "exercises"
    },
    {
     "id": "mainBScheme",
     "label": "Accessory scheme",
     "type": "picker-single",
     "required": false,
     "options": [
      "3 × 10–15",
      "3 × 8–10",
      "Superset pairs (antagonist)",
      "Circuit of 3, × 3 rounds"
     ],
     "moreOptions": [
      "2 × 10–12",
      "2 × 15–20 (pump / joint-friendly)",
      "Myo-rep style finisher (experienced)"
     ],
     "pickerNoun": "schemes"
    },
    {
     "id": "bbTechnique",
     "label": "Accessory technique today",
     "type": "single",
     "required": false,
     "options": [
      "Straight sets — full range, controlled tempo",
      "Lengthened-partial finisher — last set in the stretched position",
      "Myo-reps — one activation set, then short-rest mini-sets",
      "Cluster sets — short rests inside the set (advanced)"
     ]
    }
   ],
   "advanced": [
    {
     "id": "mainBTargets",
     "label": "What the accessory block targets (from findings)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Single-leg strength gap",
      "Glute strength",
      "Upper-back / posture muscles",
      "Shoulder health",
      "Knee-support strength (quads / hamstrings)"
     ],
     "moreOptions": [
      "Ankle / calf capacity",
      "Arm development",
      "General hypertrophy volume"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "mainBNotes",
     "label": "Main B notes (loads, pairings)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "condModalities",
     "label": "Modalities used",
     "type": "picker-multi",
     "required": false,
     "options": [
      "None today",
      "Bike",
      "Rower",
      "Ski erg",
      "Treadmill walk / run"
     ],
     "moreOptions": [
      "Sled push / pull",
      "Battle ropes",
      "Kettlebell swings (coached)",
      "Farmer carry intervals",
      "Bodyweight circuit",
      "Stair climber"
     ],
     "pickerNoun": "options"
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
     "redFlag": "Stopped for symptoms: record it on Step 4 (Red Flags) and complete the referral/hold action.",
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
    },
    {
     "id": "bfrScreen",
     "label": "Blood-flow restriction (advanced, supervised only) — screen first, clearance where any apply: clot/DVT history or high thrombosis risk, clotting disorders, uncontrolled blood pressure, pregnancy, vascular disease, limb malignancy, recent vascular surgery, or open wounds on the limb; pressure only from measured limb occlusion",
     "type": "single",
     "required": false,
     "options": [
      "Not used",
      "Used — screened clear, clearance obtained where required, supervised, pressure from measured limb occlusion"
     ]
    },
    {
     "id": "condFormat",
     "label": "Conditioning format",
     "type": "picker-single",
     "required": false,
     "options": [
      "Steady Zone 2 (20–40 min)",
      "Intervals 30 sec on / 30 sec off",
      "EMOM finisher (8–12 min)",
      "None today"
     ],
     "moreOptions": [
      "Intervals 1:1 work : rest",
      "Intervals 2:1 rest : work (hard day)",
      "Tabata-style 20 / 10 × 8",
      "AMRAP finisher (time-capped)",
      "Tempo intervals (comfortably hard repeats)"
     ],
     "pickerNoun": "options"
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
    }
   ]
  },
  {
   "n": 21,
   "id": "cooldown",
   "section": "Training Core",
   "title": "Cool-Down & Down-Regulation",
   "purpose": "Bring the system down, check how they feel, and agree the recovery actions. Recovery starts here.",
   "image": "img/stage-4.jpg",
   "fields": [
    {
     "id": "coolBreathing",
     "label": "Breathing drill",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Long-exhale breathing (in 4 / out 8)",
      "90/90 breathing (feet up)",
      "Box breathing 4-4-4-4",
      "None today"
     ],
     "moreOptions": [
      "Crocodile breathing",
      "Nasal walk-down (walk until nasal breathing is easy)"
     ],
     "pickerNoun": "breathing drills"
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
    },
    {
     "id": "recoveryRx",
     "label": "Recovery actions prescribed (select all agreed)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Protein at breakfast (first two weeks)",
      "Sleep target — in bed by an agreed time",
      "Daily step target agreed",
      "Walk on rest days",
      "Rest day actually taken"
     ],
     "moreOptions": [
      "Protein at every meal",
      "Hydration target — bottle count agreed",
      "Stretch routine at home (from Phase I menu)",
      "Foam roll at home",
      "Screen-off wind-down before bed"
     ],
     "pickerNoun": "recovery actions"
    }
   ],
   "advanced": [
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
     "type": "picker-multi",
     "required": false,
     "options": [
      "Progress the main lift",
      "Consolidate technique",
      "Add accessory volume",
      "Conditioning emphasis",
      "Re-test a marker"
     ],
     "moreOptions": [
      "Mobility / recovery session",
      "Full baseline battery (Session 1 clients)"
     ],
     "pickerNoun": "options"
    }
   ]
  },
  {
   "n": 22,
   "id": "poststretch",
   "section": "Training Core",
   "title": "Passive Stretching — Static & PNF",
   "purpose": "Now static work belongs: after training, while tissue is warm. Dose per ACSM guidance: 10–30 second holds, 2–4 rounds, about 60 seconds total per muscle. PNF contract-relax sits in Add detail — as effective as static for range, and never a pre-workout tool.",
   "image": "img/stage-4.jpg",
   "fields": [
    {
     "id": "postStretchMenu",
     "label": "Static stretches used, by muscle group (select all)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Calves — wall stretch",
      "Hip flexors — half-kneeling stretch",
      "Glutes / piriformis — figure-4",
      "Chest / pecs — doorframe stretch"
     ],
     "hint": "Neck work: gentle, symptom-free only. Stop for pain, dizziness, or any neurological symptoms and record it on Step 4 (Red Flags).",
     "moreOptions": [
      "Hamstrings — supine strap stretch",
      "None today",
      "Quads — standing / side-lying stretch",
      "Adductors — wide-stance fold / rockback",
      "Lats — kneeling reach stretch",
      "Triceps / shoulders — cross-body & overhead",
      "Neck — gentle side bend (symptom-free only)",
      "Thoracic — open-book",
      "Lower back — knee-to-chest / child's pose"
     ],
     "pickerNoun": "stretches"
    },
    {
     "id": "postStretchHold",
     "label": "Hold duration per stretch",
     "type": "single",
     "required": false,
     "options": [
      "20 seconds × 1",
      "30 seconds × 1",
      "30 seconds × 2 (≈60 sec total)",
      "20 seconds × 3 (≈60 sec total)",
      "45 seconds × 1 — one priority area"
     ]
    },
    {
     "id": "postSMR",
     "label": "Foam roll / self-myofascial menu (select all)",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Foam roll — quads",
      "Foam roll — calves",
      "Foam roll — thoracic spine",
      "None today"
     ],
     "moreOptions": [
      "Ball — glutes",
      "Foam roll — lats",
      "Ball — feet",
      "Ball — pecs / shoulders"
     ],
     "pickerNoun": "foam-roll options"
    }
   ],
   "advanced": [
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
     "id": "postStretchNotes",
     "label": "Post-workout notes (tightest areas, client feedback)",
     "type": "textarea",
     "required": false
    }
   ]
  },
  {
   "n": 23,
   "id": "goal-architecture",
   "section": "Plan & Close",
   "title": "Goal Architecture",
   "purpose": "Built with the client and read back: the 90-day milestone, two weeks of behaviours, and an if-then plan for their barrier.",
   "image": "img/stage-5.jpg",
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
    }
   ],
   "advanced": [
    {
     "id": "milestone180",
     "label": "Day-180 milestone (optional second marker)",
     "type": "textarea",
     "required": false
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
     "required": false,
     "options": [
      "Yes — confirmed",
      "Adjusted in the room — final version recorded",
      "Not yet — follow up"
     ]
    }
   ]
  },
  {
   "n": 24,
   "id": "prescription",
   "section": "Plan & Close",
   "title": "Prescription & The Decision",
   "purpose": "Diagnosis, then prescription, in their words — one recommendation, then silence. Prices are entered in the room, never pre-filled.",
   "image": "img/stage-7.jpg",
   "fields": [
    {
     "id": "rxProgram",
     "label": "Program prescribed (block structure, in plain language)",
     "type": "textarea",
     "required": true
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
    },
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
    }
   ],
   "advanced": [
    {
     "id": "rxRationale",
     "label": "Why this plan (each element tied to something they said)",
     "type": "textarea",
     "required": false
    },
    {
     "id": "rxSupport",
     "label": "Included support",
     "type": "picker-multi",
     "required": false,
     "options": [
      "Program updated every block",
      "Weekly check-in message",
      "Re-tests every 4 weeks with written report",
      "Nutrition habit coaching (coach scope)",
      "Sleep / recovery coaching"
     ],
     "moreOptions": [
      "Session scheduling priority"
     ],
     "pickerNoun": "options"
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
   "n": 25,
   "id": "follow-up",
   "section": "Plan & Close",
   "title": "Follow-Up, Summary & Close-Out",
   "purpose": "Nothing ends vaguely: a booked session or a dated follow-up, the summary sent tonight, and the record filed.",
   "image": "img/stage-8.jpg",
   "fields": [
    {
     "id": "followupPlan",
     "label": "Follow-up plan",
     "type": "picker-single",
     "required": true,
     "options": [
      "First sessions booked — no follow-up needed",
      "48-hour follow-up set (specific question)",
      "Partner conversation — call set before they left",
      "7-day follow-up set",
      "Long-term list — occasional check-ins"
     ],
     "moreOptions": [
      "No follow-up requested by client"
     ],
     "pickerNoun": "options"
    },
    {
     "id": "retestDate",
     "label": "4-week re-test date (booked as an appointment)",
     "type": "date",
     "required": false
    },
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
     "id": "closeoutFiled",
     "label": "Consultation record filed (coach document + Client Book FC log)",
     "type": "single",
     "required": true,
     "options": [
      "Filed — both",
      "Filed — coach document only",
      "Not yet — do today"
     ]
    }
   ],
   "advanced": [
    {
     "id": "followupDate",
     "label": "Follow-up date & time",
     "type": "text",
     "required": false
    },
    {
     "id": "retestPlan",
     "label": "Re-test plan (markers from the Testing step + measures from the Key Measures step)",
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
    },
    {
     "id": "closeoutStage",
     "label": "Stage that leaked most today (self-grade)",
     "type": "picker-single",
     "required": false,
     "options": [
      "None — ran clean",
      "The Frame (pre-consult)",
      "The Open",
      "Discovery",
      "Gap / Reality Check"
     ],
     "moreOptions": [
      "Movement Snapshot / Quick Win",
      "Goal Architecture",
      "Prescription",
      "Offer / Close",
      "After the FC"
     ],
     "pickerNoun": "options"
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
