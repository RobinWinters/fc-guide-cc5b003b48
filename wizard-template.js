'use strict';
// GENERATED from ../wizard-template.json by ../sync_template.py — do not hand-edit.
const WIZARD_TEMPLATE = {
 "built": "2026-12-10",
 "id": "live-fit-mega-wizard",
 "rules": [
  "One decision per screen. If it is not on these 12 screens, it is not in the wizard.",
  "Presets carry the expertise: each preset card names concrete exercises, sets and minutes in its sublabel.",
  "Record reported facts only — no diagnosis, no readiness determination. A flagged safety answer sets a clearance flag and a hold banner; follow gym policy.",
  "Health and medication detail never enters the plain-text summary. Only the derived safety flag (clearance needed: yes/no) may appear.",
  "The detailed movement fault lists live in the main consultation app's Stage 4 diagrams — the wizard records pattern-level results only and does not duplicate them."
 ],
 "screens": [
  {
   "fields": [
    {
     "id": "clientName",
     "label": "Client name",
     "required": true,
     "type": "text"
    },
    {
     "id": "consultDate",
     "label": "Date",
     "required": false,
     "type": "date"
    },
    {
     "id": "consentAssess",
     "label": "Consent to assess and train today?",
     "options": [
      "Yes — assess and train today",
      "Not given — conversation only"
     ],
     "redFlag": "Consent not given — conversation only. Do not assess or train.",
     "redFlagOn": [
      "Not given — conversation only"
     ],
     "required": true,
     "type": "single"
    }
   ],
   "id": "start",
   "image": "img/start.jpg",
   "n": 1,
   "purpose": "Who is this consultation for?",
   "section": "Start",
   "title": "Start"
  },
  {
   "fields": [
    {
     "id": "parqAny",
     "label": "Does any safety item apply today?",
     "options": [
      "None of these — no to all seven",
      "Yes — one or more"
     ],
     "redFlag": "STOP — do not assess or train. Follow gym policy and get clearance before training. You may continue recording facts only.",
     "redFlagOn": [
      "Yes — one or more"
     ],
     "required": true,
     "type": "single"
    },
    {
     "id": "parqWhich",
     "label": "Which items? Tap every item that applies.",
     "options": [
      "Heart condition or high blood pressure",
      "Chest pain at rest or with activity",
      "Dizziness, balance loss or fainting",
      "Another chronic condition",
      "Medication for a chronic condition",
      "Doctor said supervised activity only",
      "Bone, joint or soft-tissue problem"
     ],
     "required": false,
     "type": "multi"
    },
    {
     "hint": "If pain: mark the pattern Pain on the Movement Snapshot screen.",
     "id": "injCurrentPain",
     "label": "Any pain today?",
     "options": [
      "No pain today",
      "Pain today"
     ],
     "required": false,
     "type": "single"
    }
   ],
   "id": "safety",
   "image": "img/stage-1.jpg",
   "n": 2,
   "purpose": "The standard readiness (PAR-Q+) list: heart condition or high blood pressure · chest pain · dizziness or fainting · another chronic condition · medication for a chronic condition · doctor said supervised activity only · a bone, joint or soft-tissue problem activity could worsen. If any item is Yes, stop assessment and training and follow gym policy.",
   "section": "Safety",
   "title": "Safety check"
  },
  {
   "fields": [
    {
     "id": "goalPrimary",
     "label": "Main goal",
     "options": [
      "Fat loss — Lighter, leaner, clothes fit better",
      "Strength & muscle — Stronger, more muscle, firmer",
      "Move & feel better — Less stiffness and pain, more energy",
      "Performance — A sport, event or physical test"
     ],
     "required": true,
     "type": "single"
    },
    {
     "id": "goal12mo",
     "label": "What do you want to be different?",
     "required": false,
     "type": "text"
    },
    {
     "id": "goalTimeline",
     "label": "Target timeline",
     "options": [
      "Under 3 months",
      "3–6 months",
      "6–12 months"
     ],
     "required": false,
     "type": "single"
    }
   ],
   "id": "goal",
   "image": "img/stage-3.jpg",
   "n": 3,
   "purpose": "One main goal. Everything else serves it.",
   "section": "Goal",
   "title": "Their goal"
  },
  {
   "fields": [
    {
     "id": "daysPerWeek",
     "label": "Days a week you can train",
     "options": [
      "1–2 days",
      "3 days",
      "4+ days"
     ],
     "required": true,
     "type": "single"
    },
    {
     "id": "histTrainingAge",
     "label": "Training experience",
     "options": [
      "New — Little or no training in the past year",
      "Some — Trained on and off, knows the basics",
      "Advanced — Trains consistently, experienced lifter"
     ],
     "required": false,
     "type": "single"
    },
    {
     "id": "sleepEnergy",
     "label": "Sleep & energy lately (1 = rough, 5 = great)",
     "options": [
      "1",
      "2",
      "3",
      "4",
      "5"
     ],
     "required": false,
     "type": "scale"
    },
    {
     "id": "barrierMain",
     "label": "Biggest thing in the way",
     "options": [
      "Time & schedule",
      "Pain or injury",
      "Motivation & consistency",
      "Not sure where to start"
     ],
     "required": false,
     "type": "single"
    }
   ],
   "id": "life",
   "image": "img/stage-5.jpg",
   "n": 4,
   "purpose": "Four quick picks that set the shape of the plan.",
   "section": "Life & schedule",
   "title": "Life & schedule"
  },
  {
   "fields": [
    {
     "id": "heightCm",
     "label": "Height",
     "required": false,
     "type": "numeric",
     "unit": "cm"
    },
    {
     "id": "weightKg",
     "label": "Weight",
     "required": false,
     "type": "numeric",
     "unit": "kg"
    },
    {
     "id": "circWaist",
     "label": "Waist circumference",
     "required": false,
     "type": "numeric",
     "unit": "cm"
    },
    {
     "id": "bodyCompPick",
     "label": "Body composition today",
     "options": [
      "Skip — Not measured today",
      "Scale — Body-fat % from the gym scale",
      "Tape — Waist is the marker we track",
      "Scan — Gym body-comp scan done"
     ],
     "required": false,
     "type": "single"
    }
   ],
   "id": "measures",
   "image": "img/stage-6.jpg",
   "n": 5,
   "purpose": "Three numbers and one pick. Skip any of them freely.",
   "section": "Measures",
   "title": "Measures"
  },
  {
   "fields": [
    {
     "id": "movementSnapshot",
     "label": "Movement result — one tap per row",
     "patterns": [
      "Squat",
      "Hinge",
      "Lunge",
      "Push",
      "Pull",
      "Carry"
     ],
     "required": false,
     "states": [
      "Looks good",
      "Needs work",
      "Pain"
     ],
     "type": "pattern-grid"
    }
   ],
   "id": "movement",
   "image": "img/stage-4.jpg",
   "n": 6,
   "purpose": "Tap one result for each pattern. Detail lives in the consultation app's Stage 4 diagrams — not here.",
   "section": "Movement",
   "title": "Movement snapshot"
  },
  {
   "fields": [
    {
     "id": "tierStart",
     "label": "Starting tier",
     "options": [
      "Foundation — Supported, controlled, bodyweight first",
      "Build — Free weights, single-leg work, moderate load",
      "Challenge — Heavy, offset and reactive work"
     ],
     "required": true,
     "suggestedBy": "experience+movement",
     "type": "single"
    },
    {
     "id": "focusPattern",
     "label": "Focus first",
     "options": [
      "Squat & hinge — Lower-body strength patterns",
      "Lunge & carry — Single-leg control, grip and trunk",
      "Push & pull — Upper-body patterns",
      "Rotation & ground — Core control, getting up and down"
     ],
     "required": false,
     "suggestedBy": "movement",
     "type": "single",
     "hint": "The pattern that needs the most work — pre-selected from the snapshot."
    }
   ],
   "id": "tier",
   "image": "img/functional.jpg",
   "n": 7,
   "purpose": "The starting level is suggested from experience and the snapshot. Confirm it, or change it.",
   "section": "Tier & focus",
   "title": "Tier & focus"
  },
  {
   "fields": [
    {
     "id": "warmupStyle",
     "label": "Warm-up style",
     "options": [
      "Standard RAMP — 5 min bike or row, activate glutes & core, mobilise, 2 ramp sets",
      "Joint-by-joint — 8 min: neck, shoulders, spine, hips, knees, ankles; then 1 ramp set — for stiffness",
      "Game-speed — RAMP + skips, bounds and throws — 8 min; advanced, pain-free control required"
     ],
     "required": false,
     "type": "single"
    },
    {
     "id": "mobilityFocus",
     "label": "Active stretching focus",
     "options": [
      "Hips — 90/90 switches + deep squat hold, 2 min",
      "Shoulders — Wall slides + band pull-aparts, 2 min",
      "Spine — Cat-camel + thoracic rotations, 2 min",
      "Ankles — Knee-to-wall rocks + calf raises, 2 min"
     ],
     "required": false,
     "suggestedBy": "movement",
     "type": "single"
    }
   ],
   "id": "warmup",
   "image": "img/stage-4.jpg",
   "n": 8,
   "purpose": "Pick the warm-up style and where mobility work goes. Two picks.",
   "section": "Warm-up",
   "title": "Warm-up & active stretching"
  },
  {
   "fields": [
    {
     "id": "funcPreset",
     "label": "Functional block — pick the tier preset",
     "options": [
      "Foundation circuit — Sit-to-stand ×8 · Dowel hinge ×8 · Suitcase carry 20 m — 2 rounds · ~8 min",
      "Build circuit — Goblet squat ×8 · Kettlebell deadlift ×8 · Farmer carry 30 m — 3 rounds · ~10 min",
      "Challenge circuit — Offset goblet squat ×6/side · Single-leg RDL ×6/side · Loaded carry 40 m — 3 rounds · ~12 min"
     ],
     "required": false,
     "type": "single"
    }
   ],
   "id": "functional",
   "image": "img/functional.jpg",
   "n": 9,
   "purpose": "One preset block, matched to the tier. The preset is the session — no assembly needed.",
   "section": "Functional training",
   "title": "Functional training"
  },
  {
   "fields": [
    {
     "id": "strengthTemplate",
     "label": "Strength template — pick one",
     "options": [
      "Full-body strength — Main lift 3×5 · Push + row 3×8 · Stop 2 reps short of failure",
      "Strength + hypertrophy — Main lift 4×6 · Two accessories 3×10–12 · Stop 1–2 reps before failure",
      "Advanced intensity — Main lift 5×3, challenging load · Paused accessories 4×8 · Leave 1 rep in reserve"
     ],
     "required": false,
     "type": "single"
    }
   ],
   "id": "resistance",
   "image": "img/stage-6.jpg",
   "n": 10,
   "purpose": "One strength template. Main lift first, accessories after.",
   "section": "Resistance & bodybuilding",
   "title": "Resistance & bodybuilding"
  },
  {
   "fields": [
    {
     "id": "cooldownFinisher",
     "label": "Finisher — pick one",
     "options": [
      "Breathe + stretch — 2 min slow breathing · 5 full-body stretches, 30 sec each",
      "Targeted stretch — 2 min breathing · 4 stretches on today's focus area, 45 sec each",
      "Contract-relax (PNF) — ×3 a side on the focus area, then a 60 sec passive hold — advanced"
     ],
     "required": false,
     "type": "single"
    },
    {
     "id": "sessionRPE",
     "label": "How hard was today, overall?",
     "options": [
      "Easy — RPE 1–3, could do much more",
      "Moderate — RPE 4–6, solid work",
      "Hard — RPE 7–8, near the limit",
      "Max — RPE 9–10, nothing left"
     ],
     "required": false,
     "type": "single"
    }
   ],
   "id": "cooldown",
   "image": "img/stage-4.jpg",
   "n": 11,
   "purpose": "Finish calm. Passive stretching lives here, after the work — never before it.",
   "section": "Cool-down",
   "title": "Cool-down & passive stretching"
  },
  {
   "fields": [
    {
     "id": "milestone90",
     "label": "90-day milestone",
     "required": false,
     "type": "text",
     "hint": "One line, measurable."
    },
    {
     "id": "retestDate",
     "label": "Follow-up date",
     "required": false,
     "type": "date",
     "hint": "Book the 4-week re-test for this date."
    }
   ],
   "id": "plan",
   "image": "img/stage-7.jpg",
   "n": 12,
   "purpose": "The plan, in one screen. The summary below is generated from every answer.",
   "section": "Plan & close",
   "title": "Plan & close"
  }
 ],
 "sourceNote": "Wizard v4 — radical simplification (Robin's order 2026-12-10). 12 screens, preset-driven. The full v3 template (25 screens / 281 fields) is archived as wizard-template-v3-functional.json and its appendix PDF; it is reference only and is not in this interface. Presets are built from RESEARCH-FUNCTIONAL-CORE-2026.md and the v3 tier ladders.",
 "storageKey": "live-fit-mega-wizard-v1",
 "summarySections": [
  {
   "fields": [
    "goalPrimary",
    "goal12mo",
    "goalTimeline"
   ],
   "heading": "Your goal, in your words",
   "key": "goal"
  },
  {
   "fields": [
    "milestone90"
   ],
   "heading": "Your 90-day milestone",
   "key": "milestone"
  },
  {
   "fields": [
    "movementSnapshot",
    "tierStart",
    "focusPattern"
   ],
   "heading": "What we found today",
   "key": "findings"
  },
  {
   "fields": [
    "daysPerWeek",
    "warmupStyle",
    "mobilityFocus",
    "funcPreset",
    "strengthTemplate",
    "cooldownFinisher",
    "sessionRPE"
   ],
   "heading": "Your plan",
   "key": "plan"
  },
  {
   "fields": [
    "retestDate"
   ],
   "heading": "Next step",
   "key": "nextstep"
  }
 ],
 "title": "Mega Wizard — Elite Fitness Consultation Template",
 "trainer": "Robin Winters",
 "version": "4.0.0"
};
