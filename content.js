// Source: supplied system draft and objection cards. See README.md for editorial notes.
const STAGES = [
  {
    "name": "Open",
    "minutes": 3,
    "blocks": [
      {
        "title": "Set the agenda",
        "text": "\"Thanks for coming in. Here's what I'd like to do with our time. I'll ask you a bunch of questions about what you're looking for and what's gotten in the way. Then we'll do a short movement check so I can see how your body actually works. Then I'll tell you honestly what I think it will take, show you the plan I'd build for you, and go over what training with me looks like and costs. Then you decide. Sound good?\"",
        "kind": "quote"
      },
      {
        "title": "In the room",
        "text": "Sit down first. Do not start on the gym floor, and do not start with forms or measurements. Wait for the yes.",
        "kind": "note"
      }
    ],
    "fields": [
      {
        "id": "name",
        "label": "Client name",
        "type": "text"
      },
      {
        "id": "date",
        "label": "Consultation date",
        "type": "date"
      },
      {
        "id": "openAgreement",
        "label": "Does the agenda work for the client?",
        "type": "select",
        "options": [
          "Yes",
          "Needs adjustment",
          "Not agreed"
        ]
      },
      {
        "id": "openNotes",
        "label": "Opening notes / requested adjustments",
        "type": "textarea"
      }
    ]
  },
  {
    "name": "Discovery",
    "minutes": 15,
    "blocks": [
      {
        "title": "Listen, reflect, check",
        "text": "The client talks about 80% of this stage. Take notes, and write down their emotionally charged words exactly. Close by reflecting back the goal, history, obstacle, trigger, and commitment.",
        "kind": "note"
      },
      {
        "title": "Go beyond the first answer",
        "text": "If you were in shape, what would be different in an ordinary week?",
        "kind": "quote"
      },
      {
        "title": "Confirm the summary",
        "text": "Did I get that right?",
        "kind": "quote"
      }
    ],
    "fields": [
      {
        "id": "goal",
        "label": "1. “What are you hoping is different 12 months from now?”",
        "type": "textarea"
      },
      {
        "id": "history",
        "label": "2. “What have you tried before for this — and what happened?”",
        "type": "textarea"
      },
      {
        "id": "obstacle",
        "label": "3. “What’s actually getting in the way right now?”",
        "type": "textarea"
      },
      {
        "id": "trigger",
        "label": "4. “Why now? Why not six months ago, or six months from now?”",
        "type": "textarea"
      },
      {
        "id": "triggerDate",
        "label": "Trigger date",
        "type": "date"
      },
      {
        "id": "healthNotes",
        "label": "Health and safety screen: “Any injuries, surgeries, medications, or conditions I need to know about before we talk about training?”",
        "type": "textarea",
        "hint": "Record only what the client reports. Complete the gym’s readiness paperwork as required; handle flags per gym policy. These private notes are excluded from the written summary."
      },
      {
        "id": "readiness",
        "label": "Gym readiness paperwork status — record only",
        "type": "select",
        "options": [
          "Not completed",
          "Completed; gym requirements met",
          "Hold / gym follow-up needed",
          "Client declined"
        ]
      },
      {
        "id": "commitment",
        "label": "5. “On a scale of 1 to 10, how committed are you to actually making this change?”",
        "type": "select",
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
        "id": "ten",
        "label": "“What would have to be true for it to be a 10?”",
        "type": "textarea"
      },
      {
        "id": "discoveryConfirmed",
        "label": "“Did I get that right?” — corrections / confirmation",
        "type": "textarea"
      }
    ]
  },
  {
    "name": "Gap + Reality Check",
    "minutes": 5,
    "blocks": [
      {
        "title": "The cost of staying the same",
        "text": "\"You told me that if nothing changes, by [trigger date / this time next year] you're looking at [their words: still avoiding the stairs, another summer feeling like this, the number still going the wrong way]. That's the path of doing nothing, and it's a real option — it just costs that.\"",
        "kind": "quote"
      },
      {
        "title": "The reality check",
        "text": "\"Here's what getting to [goal] honestly takes, for almost everyone: training [2–3] times a week, every week, for at least [12 weeks / 6 months]. Some weeks you'll be sore. Some weeks you won't feel like coming — the program works because you come on those weeks too. We'll handle [their named obstacle] by [specific mechanism]. If that doesn't sound doable right now, I'd rather we talk about that now than pretend.\"",
        "kind": "quote"
      },
      {
        "title": "Let them respond",
        "text": "Use only what the client told you. Record the frequency and commitment window they accept.",
        "kind": "note"
      }
    ],
    "fields": [
      {
        "id": "inaction",
        "label": "Cost of staying the same — client’s own words",
        "type": "textarea"
      },
      {
        "id": "frequency",
        "label": "Agreed training frequency",
        "type": "text",
        "hint": "Distinguish coached sessions from independent training."
      },
      {
        "id": "window",
        "label": "Agreed minimum commitment window",
        "type": "text"
      },
      {
        "id": "mechanism",
        "label": "How the plan addresses the named obstacle",
        "type": "textarea"
      },
      {
        "id": "realityResponse",
        "label": "Client response / what needs to change",
        "type": "textarea"
      }
    ]
  },
  {
    "name": "Movement Snapshot",
    "minutes": 10,
    "blocks": [
      {
        "title": "Fourteen checks \u2014 the full movement screen",
        "text": "1. **Overhead squat** (bodyweight, arms up) — ankles, hips, trunk, shoulders in one look.\n2. **Hip hinge** (dowel or light kettlebell deadlift pattern) — can they load the hips and spare the back?\n3. **Split stance / reverse lunge** — single-leg control, left-right differences.\n4. **Push-up or elevated push** — pressing strength and trunk stiffness, scaled to their level.\n5. **Ankle knee-to-wall** — quick measured number, in centimeters, each side.\n6. **Carry or grip hold** (suitcase carry, moderate weight, 20–30 seconds) — grip, trunk, gait under load.\n7. **Standing posture** \u2014 front, side and back resting alignment.\n8. **Single-leg balance / squat** \u2014 one-leg control and clean hold time.\n9. **Gait / walking** \u2014 stride, arm swing, trunk quietness.\n10. **Shoulder flexion / overhead reach** \u2014 how the reach is really earned.\n11. **Thoracic rotation** (seated) \u2014 upper-back turning, side to side.\n12. **Row pattern** \u2014 horizontal pull quality and symmetry.\n13. **Plank** \u2014 trunk endurance in clean seconds.\n14. **Hip mobility** \u2014 Thomas test and seated 90/90 rotation.",
        "kind": "note"
      },
      {
        "title": "Coach one thing, then re-test",
        "text": "This is a demonstration, not a test battery: short, narrated, and it ends with the client feeling something improve.\nRe-test the movement so they feel the before-and-after.\nKeep the full baseline battery for the first training sessions.",
        "kind": "note"
      },
      {
        "title": "Record observations",
        "text": "A quick win is not guaranteed. Record what happened, including no change or skipped checks. Do not infer a cause from the snapshot.",
        "kind": "editorial"
      }
    ],
    "fields": [
      {
        "id": "movementConsent",
        "label": "Client agrees to the movement snapshot",
        "type": "select",
        "options": [
          "Yes",
          "Declined",
          "Deferred"
        ]
      },
      {
        "id": "squat",
        "label": "Overhead squat",
        "type": "textarea"
      },
      {
        "id": "hinge",
        "label": "Hip hinge",
        "type": "textarea"
      },
      {
        "id": "split",
        "label": "Split stance / reverse lunge",
        "type": "textarea"
      },
      {
        "id": "push",
        "label": "Push-up or elevated push",
        "type": "textarea"
      },
      {
        "id": "ankle",
        "label": "Ankle knee-to-wall — left / right, centimeters",
        "type": "textarea"
      },
      {
        "id": "carry",
        "label": "Carry or grip hold",
        "type": "textarea"
      },
      {
        "id": "posture",
        "label": "Standing posture",
        "type": "textarea"
      },
      {
        "id": "singleleg",
        "label": "Single-leg balance / squat",
        "type": "textarea"
      },
      {
        "id": "gait",
        "label": "Gait / walking",
        "type": "textarea"
      },
      {
        "id": "shoulder",
        "label": "Shoulder flexion / overhead reach",
        "type": "textarea"
      },
      {
        "id": "rotation",
        "label": "Thoracic rotation / seated rotation",
        "type": "textarea"
      },
      {
        "id": "row",
        "label": "Row pattern / horizontal pull",
        "type": "textarea"
      },
      {
        "id": "plank",
        "label": "Plank / trunk endurance",
        "type": "textarea"
      },
      {
        "id": "hipmob",
        "label": "Hip mobility — Thomas test / 90-90",
        "type": "textarea"
      },
      {
        "id": "painFlags",
        "label": "Client-reported pain / stopped or skipped checks — private notes",
        "type": "textarea"
      },
      {
        "id": "quickWin",
        "label": "Quick win — before, cue / change, re-test result",
        "type": "textarea"
      },
      {
        "id": "findings",
        "label": "2–3 findings agreed for the client summary",
        "type": "textarea"
      }
    ]
  },
  {
    "name": "Goal Architecture",
    "minutes": 5,
    "blocks": [
      {
        "title": "Build four layers together",
        "text": "12-month outcome → dated 90-day milestone → first two weeks of behavior targets → two if-then plans.\nTwo or three behavior targets, no more. Read the whole architecture back to the client.",
        "kind": "note"
      },
      {
        "title": "If-then examples",
        "text": "",
        "kind": "quote"
      }
    ],
    "fields": [
      {
        "id": "goal",
        "label": "12-month outcome — confirm the client’s words",
        "type": "textarea",
        "hint": "Shared with Discovery; edits update the same goal."
      },
      {
        "id": "milestone",
        "label": "90-day milestone — measurable, agreed target",
        "type": "textarea"
      },
      {
        "id": "milestoneDate",
        "label": "Milestone date",
        "type": "date"
      },
      {
        "id": "behaviors",
        "label": "First two weeks — 2–3 behavior targets",
        "type": "textarea"
      },
      {
        "id": "ifThen1",
        "label": "If-then plan 1",
        "type": "textarea"
      },
      {
        "id": "ifThen2",
        "label": "If-then plan 2",
        "type": "textarea"
      },
      {
        "id": "goalConfirmation",
        "label": "Client’s confirmation / changes after read-back",
        "type": "textarea"
      }
    ]
  },
  {
    "name": "Prescription",
    "minutes": 5,
    "blocks": [
      {
        "title": "The plan before the price",
        "text": "\"Based on everything you've told me — [goal], [what failed before], [obstacle] — here's what I'd prescribe. We train [2×/week], in [12-week] blocks. The first block fixes [finding 1] and builds [milestone path]. You get [the program, updated every block], [the accountability structure: check-ins, re-tests every 4 weeks], and [nutrition/sleep support as applicable]. The reason it's built this way is [tie each element to something they said].\"",
        "kind": "quote"
      },
      {
        "title": "Four concrete pieces",
        "text": "Program, schedule, accountability, re-testing. Tie each element to something the client said in Discovery. Show the goal architecture again.",
        "kind": "note"
      }
    ],
    "fields": [
      {
        "id": "program",
        "label": "Recommended program / first-block focus",
        "type": "textarea"
      },
      {
        "id": "frequency",
        "label": "Training frequency — confirm agreed plan",
        "type": "text"
      },
      {
        "id": "window",
        "label": "Block length — confirm agreed plan",
        "type": "text"
      },
      {
        "id": "schedule",
        "label": "Proposed schedule",
        "type": "textarea"
      },
      {
        "id": "accountability",
        "label": "Accountability / check-in structure",
        "type": "textarea"
      },
      {
        "id": "retests",
        "label": "Re-test dates / cadence",
        "type": "textarea"
      },
      {
        "id": "support",
        "label": "Other support included, if applicable",
        "type": "textarea"
      },
      {
        "id": "rationale",
        "label": "Why this plan fits their goal, history, and obstacle",
        "type": "textarea"
      },
      {
        "id": "prescriptionResponse",
        "label": "Client’s response to the recommendation",
        "type": "textarea"
      }
    ]
  },
  {
    "name": "Offer/Close",
    "minutes": 5,
    "blocks": [
      {
        "title": "One recommendation, then silence",
        "text": "\"The program I'd put you on is [package: e.g., 24 sessions, 2× a week over 12 weeks]. The investment is [$X], [payment terms per gym policy]. That covers [what's included]. Based on your trigger date of [date], we'd want your first session this week — I have [day/time] or [day/time] open.\"",
        "kind": "quote"
      },
      {
        "title": "On yes",
        "text": "Book the first two weeks of sessions in the room, starting within 7 days (within 48–72 hours is better). Complete the paperwork and payment per gym process.",
        "kind": "note"
      },
      {
        "title": "What happens next",
        "text": "Your first session is [day]. We’ll run your full baseline assessment then — measurements, movement screen, strength starting points — so wear training clothes. You’ll get a summary from me tonight with your goals and your first two weeks.",
        "kind": "quote"
      },
      {
        "title": "If the client needs time",
        "text": "\"Of course. So I can actually be helpful — what specifically do you want to think through? Usually it's one of three things: the cost, the timing, or whether I'm the right fit. Which one is it for you?\"",
        "kind": "quote"
      },
      {
        "title": "On a clean no",
        "text": "Thank them, mean it, leave the door open. Never discount to rescue a no.",
        "kind": "note"
      }
    ],
    "fields": [
      {
        "id": "package",
        "label": "Recommended package",
        "type": "text"
      },
      {
        "id": "price",
        "label": "Price quoted — gym-approved amount only",
        "type": "text"
      },
      {
        "id": "terms",
        "label": "Payment terms / what is included",
        "type": "textarea",
        "hint": "Record terms only. No payment or account details."
      },
      {
        "id": "decision",
        "label": "Decision status",
        "type": "select",
        "options": [
          "Yes",
          "Undecided",
          "No",
          "Deferred / not a fit"
        ]
      },
      {
        "id": "concern",
        "label": "Actual concern / objection and response",
        "type": "textarea"
      },
      {
        "id": "sessions",
        "label": "First two weeks — actual booked dates and times",
        "type": "textarea",
        "hint": "This app records appointments; it does not book them."
      },
      {
        "id": "firstSession",
        "label": "First booked session",
        "type": "datetime-local"
      },
      {
        "id": "followup",
        "label": "Agreed follow-up date and time",
        "type": "datetime-local"
      },
      {
        "id": "followupPermission",
        "label": "Follow-up preference",
        "type": "select",
        "options": [
          "Client agreed to follow-up",
          "No follow-up requested",
          "Not discussed"
        ]
      },
      {
        "id": "nextStep",
        "label": "Agreed next step — use the client’s actual decision",
        "type": "textarea"
      }
    ]
  },
  {
    "name": "After the FC",
    "minutes": null,
    "blocks": [
      {
        "title": "Same evening",
        "text": "Within the same evening, send the written summary. Every client gets their goal, milestone, findings, plan, first two weeks, investment, and next step.",
        "kind": "note"
      },
      {
        "title": "If no decision",
        "text": "Follow up at 48 hours with a specific question, then once at 7 days. After that, stop selling.",
        "kind": "note"
      },
      {
        "title": "If yes",
        "text": "The onboarding clock starts: full baseline in session 1, day-3 check-in, re-tests every 4 weeks, day-30 review, and day-90 milestone review.",
        "kind": "note"
      }
    ],
    "fields": [
      {
        "id": "decision",
        "label": "Decision status — update after the FC",
        "type": "select",
        "options": [
          "Yes",
          "Undecided",
          "No",
          "Deferred / not a fit"
        ]
      },
      {
        "id": "nextStep",
        "label": "Final agreed next step",
        "type": "textarea"
      },
      {
        "id": "summarySent",
        "label": "Summary actually sent — date and time",
        "type": "datetime-local",
        "hint": "Record only after it has been sent outside this app. Copying does not set this field."
      },
      {
        "id": "followup",
        "label": "Agreed follow-up date and time",
        "type": "datetime-local"
      },
      {
        "id": "followup7",
        "label": "7-day follow-up, if agreed",
        "type": "datetime-local"
      },
      {
        "id": "afterNotes",
        "label": "After-consultation notes — private",
        "type": "textarea"
      }
    ]
  }
];
const OBJECTIONS = [
  {
    "title": "Money",
    "blocks": [
      {
        "title": "Isolate",
        "text": "Fair enough. Is it the total number, or more the month-to-month cash flow?",
        "kind": "quote"
      },
      {
        "title": "If total number",
        "text": "You said [their goal, verbatim — e.g., 'being able to hike with your kids by June'] is the goal. This program is the [12-week] path to it. The question isn't really the number — it's whether that outcome is worth it to you.",
        "kind": "quote"
      },
      {
        "title": "If cash flow",
        "text": "Then let's structure it. [Payment plan per gym policy] — or we start with [fewer sessions per week] at the same per-session rate and build up. What we don't do is discount — the rate is the rate, for everyone.",
        "kind": "quote"
      },
      {
        "title": "Ask once",
        "text": "With that structure, are you in?",
        "kind": "quote"
      }
    ]
  },
  {
    "title": "Spouse / partner",
    "blocks": [
      {
        "title": "Isolate",
        "text": "Of course. Quick check so I can be helpful: if they were fully on board, would you be in?",
        "kind": "quote"
      },
      {
        "title": "If yes",
        "text": "Then let's make that conversation easy. Tonight I'll send you a written summary — your goal, what we found, the plan, and the investment, all in writing. Show them that; it has everything. And if it helps, they're welcome at your first session, or we can do a quick three-way call.",
        "kind": "quote"
      },
      {
        "title": "Set the follow-up",
        "text": "Let's talk [day] at [time], after you've had the conversation. I'll call you then.",
        "kind": "quote"
      },
      {
        "title": "If no",
        "text": "What else is sitting behind it for you?",
        "kind": "quote"
      }
    ]
  },
  {
    "title": "Time",
    "blocks": [
      {
        "title": "Isolate",
        "text": "You told me earlier that getting to [goal] honestly takes [2–3] sessions a week, and that sounded doable. Has something changed, or is it about finding the specific hours?",
        "kind": "quote"
      },
      {
        "title": "Answer",
        "text": "You're already spending time on this problem — thinking about it, starting over every few months. This replaces that with [two/three] fixed hours. Let's find them: which hours in your week are the most protectable?",
        "kind": "quote"
      },
      {
        "title": "Ask once",
        "text": "With [specific days/times] locked, are you in?",
        "kind": "quote"
      }
    ]
  },
  {
    "title": "On my own",
    "blocks": [
      {
        "title": "Clarify — Discovery prompt",
        "text": "What's actually getting in the way right now?",
        "kind": "quote"
      },
      {
        "title": "Agree",
        "text": "You absolutely can. Nothing I'm offering is information you couldn't find. What most people find is the gap isn't knowledge — it's week three: the adjusting, the accountability, and not quitting when a week goes sideways. That's the part this buys.",
        "kind": "quote"
      },
      {
        "title": "Leave the door open",
        "text": "If you try on your own, take the goal page we built today — the milestone and the if-then plans are yours either way. And if week three is where it breaks, you know where I am.",
        "kind": "quote"
      },
      {
        "title": "Source note",
        "text": "Card 4 has no isolation question. This question is taken verbatim from Discovery Q3. Use only if the client wants to explore support; accept their choice.",
        "kind": "note"
      }
    ]
  },
  {
    "title": "Think about it",
    "blocks": [
      {
        "title": "Isolate",
        "text": "Of course. So I can actually be helpful — what specifically do you want to think through? Usually it's one of three things: the cost, the timing, or whether I'm the right fit. Which one is it for you?",
        "kind": "quote"
      },
      {
        "title": "Then",
        "text": "Handle only the concern they name (Cards 1–3), and ask once more.",
        "kind": "note"
      },
      {
        "title": "If they still need time",
        "text": "No problem. Let's talk [day] at [time] — I'll call you then. And tonight I'll send you the written summary of everything we covered, so you have the goal, the plan, and the numbers in front of you while you think.",
        "kind": "quote"
      }
    ]
  }
];


// V2 flow. Each distinct answer ID has exactly one capture location.
const STAGE_PURPOSES = [
  'Set the agenda. Make room for the conversation.',
  'Listen for the goal, the history, and the reason now.',
  'Make the commitment concrete.',
  'Observe. Coach one thing. Record what happened.',
  'Turn the goal into a plan for the next two weeks.',
  'Connect the plan to what the client told you.',
  'Make one recommendation. Respect the decision.',
  'Record the next step and prepare the written summary.'
];
const FLOW = [{type:'start', stage:null, fields:[], blocks:[], image:'img/start.jpg'}];
function intro(stage, blocks=[]) {
  FLOW.push({type:'intro', stage, fields:[], blocks, image:`img/stage-${stage+1}.jpg`});
}
function step(stage, fields=[], blocks=[]) {
  FLOW.push({type:fields.length ? 'field' : 'prompt', stage, fields, blocks});
}
intro(0,[1]);
step(0,['name','date']);
step(0,['openAgreement'],[0]);
step(0,['openNotes']);
intro(1,[0]);
step(1,['goal']);
step(1,[],[1]);
step(1,['history']);
step(1,['obstacle']);
step(1,['trigger','triggerDate']);
step(1,['healthNotes']);
step(1,['readiness']);
step(1,['commitment','ten']);
step(1,['discoveryConfirmed'],[2]);
intro(2);
step(2,['inaction'],[0]);
step(2,['frequency','window'],[1,2]);
step(2,['mechanism']);
step(2,['realityResponse']);
intro(3,[0]);
step(3,['movementConsent']);
for (const id of ['squat','hinge','split','push','ankle','carry','posture','singleleg','gait','shoulder','rotation','row','plank','hipmob']) step(3,[id]);
step(3,['painFlags'],[2]);
step(3,['quickWin'],[1]);
step(3,['findings']);
intro(4,[0]);
step(4,['milestone','milestoneDate']);
step(4,['behaviors']);
step(4,['ifThen1'],[1]);
step(4,['ifThen2']);
step(4,['goalConfirmation']);
intro(5,[1]);
step(5,['program'],[0]);
for (const id of ['schedule','accountability','retests','support','rationale','prescriptionResponse']) step(5,[id]);
intro(6);
step(6,['package','price','terms'],[0]);
step(6,['decision'],[4]);
step(6,['concern'],[3]);
step(6,['sessions','firstSession'],[1]);
step(6,[],[2]);
step(6,['followupPermission','followup']);
step(6,['nextStep']);
intro(7,[0]);
step(7,['summarySent']);
step(7,['followup7'],[1]);
step(7,['afterNotes'],[2]);
FLOW.push({type:'summary', stage:null, fields:[], blocks:[]});
