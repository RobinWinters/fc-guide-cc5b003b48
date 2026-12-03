'use strict';
// Stage 4 checkpoint cards: original schematic line diagrams drawn for this app.
// Content model: NASM overhead squat assessment checkpoints, extended per move;
// quick-win fixes from the Elite Consultation System (Stage 4). See README credits.
const DIAGRAMS = {
squat: {
  title: 'Overhead Squat',
  checkpoints: [
    'Front: feet point straight ahead; knees track over the 2nd\u20133rd toe; arms stay overhead.',
    'Side: shin and torso angles roughly parallel; low back neutral; arms in line with the ears.',
    'Back: heels stay down; feet stay straight; no early heel rise.'
  ],
  views: {
    front: `<svg viewBox="0 0 200 260" class="diagram-fig" role="img" aria-label="Overhead squat, front view"><line x1="10" y1="242" x2="190" y2="242" class="fig-ground"/><circle cx="100" cy="36" r="14" class="fig-body"/><path d="M100 50 V118 M100 62 L68 18 M100 62 L132 18 M100 118 L76 172 L74 236 M100 118 L124 172 L126 236 M60 240 H88 M112 240 H140" class="fig-body"/><g class="fault-dot" data-fault="1" tabindex="0" role="button" aria-label="Fault 1: feet turn out"><circle cx="66" cy="228" r="11"/><text x="66" y="233">1</text></g><g class="fault-dot" data-fault="2" tabindex="0" role="button" aria-label="Fault 2: knees cave in"><circle cx="128" cy="172" r="11"/><text x="128" y="177">2</text></g></svg>`,
    side: `<svg viewBox="0 0 200 260" class="diagram-fig" role="img" aria-label="Overhead squat, side view"><line x1="10" y1="242" x2="190" y2="242" class="fig-ground"/><circle cx="72" cy="58" r="13" class="fig-body"/><path d="M84 76 L122 118 M84 76 L54 28 M122 118 L72 160 L76 236 M52 240 H98" class="fig-body"/><g class="fault-dot" data-fault="3" tabindex="0" role="button" aria-label="Fault 3: heels lift"><circle cx="88" cy="226" r="11"/><text x="88" y="231">3</text></g><g class="fault-dot" data-fault="4" tabindex="0" role="button" aria-label="Fault 4: torso dumps forward"><circle cx="98" cy="86" r="11"/><text x="98" y="91">4</text></g><g class="fault-dot" data-fault="5" tabindex="0" role="button" aria-label="Fault 5: arms fall forward"><circle cx="46" cy="34" r="11"/><text x="46" y="39">5</text></g><g class="fault-dot" data-fault="6" tabindex="0" role="button" aria-label="Fault 6: low back arches"><circle cx="136" cy="104" r="11"/><text x="136" y="109">6</text></g><g class="fault-dot" data-fault="7" tabindex="0" role="button" aria-label="Fault 7: low back rounds at the bottom"><circle cx="140" cy="130" r="11"/><text x="140" y="135">7</text></g></svg>`,
    back: `<svg viewBox="0 0 200 260" class="diagram-fig" role="img" aria-label="Overhead squat, back view"><line x1="10" y1="242" x2="190" y2="242" class="fig-ground"/><circle cx="100" cy="36" r="14" class="fig-body"/><path d="M100 50 V118 M100 62 L68 18 M100 62 L132 18 M100 118 L76 172 L74 236 M100 118 L124 172 L126 236 M60 240 H88 M112 240 H140" class="fig-body"/><g class="fault-dot" data-fault="1" tabindex="0" role="button" aria-label="Fault 1: feet turn out"><circle cx="66" cy="228" r="11"/><text x="66" y="233">1</text></g><g class="fault-dot" data-fault="3" tabindex="0" role="button" aria-label="Fault 3: heels lift"><circle cx="132" cy="228" r="11"/><text x="132" y="233">3</text></g></svg>`
  },
  faults: [
    {n:1, name:'Feet turn out', see:'Toes angle outward as they descend.', means:'Often tight calves or limited ankle motion; sometimes just habit.', fix:'Knee-to-wall ankle rocks, then re-test the squat.'},
    {n:2, name:'Knees cave in', see:'Knees dive inside the line of the feet.', means:'Glutes are not controlling the thigh; the inner thigh muscles dominate.', fix:'Mini-band above the knees, cue \u201Cpush the floor apart,\u201D re-test.'},
    {n:3, name:'Heels lift', see:'Heels rise off the floor at depth.', means:'The ankle has run out of motion.', fix:'Trial with small plates under the heels to confirm, then ankle mobility work as the quick win.'},
    {n:4, name:'Torso dumps forward', see:'Chest dives toward the floor from the side view.', means:'Tight calves or hip flexors, or the core and glutes are not sharing the load.', fix:'Counterbalance squat to a box, cue \u201Cchest tall.\u201D'},
    {n:5, name:'Arms fall forward', see:'Arms drop in front of the ears from the side.', means:'Tight lats and chest, weak mid-back.', fix:'Wall slides, cue \u201Cknuckles to the ceiling.\u201D'},
    {n:6, name:'Low back arches', see:'Ribs flare and the belt line tips as they stand or start.', means:'Hip flexors and low back overwork; the brace is missing.', fix:'Breathing-and-brace reset, then re-test.'},
    {n:7, name:'Low back rounds at the bottom', see:'Pelvis tucks under at full depth.', means:'That depth is beyond the motion they own today.', fix:'Squat to a box at the depth they own, build from there.'}
  ]
},
hinge: {
  title: 'Hip Hinge',
  checkpoints: [
    'Side: a dowel along the back keeps three contact points \u2014 head, upper back, tailbone.',
    'Hips travel back; knees soft and nearly still; shins close to vertical.',
    'The load is felt in glutes and hamstrings, not the low back.'
  ],
  views: {
    side: `<svg viewBox="0 0 200 260" class="diagram-fig" role="img" aria-label="Hip hinge, side view"><line x1="10" y1="242" x2="190" y2="242" class="fig-ground"/><circle cx="58" cy="66" r="13" class="fig-body"/><path d="M72 82 L142 108 M142 108 L96 164 L99 236 M74 88 L66 148" class="fig-body"/><line x1="48" y1="52" x2="152" y2="98" class="fig-dowel"/><circle cx="66" cy="168" r="10" class="fig-weight"/><g class="fault-dot" data-fault="1" tabindex="0" role="button" aria-label="Fault 1: back rounds"><circle cx="106" cy="82" r="11"/><text x="106" y="87">1</text></g><g class="fault-dot" data-fault="2" tabindex="0" role="button" aria-label="Fault 2: it turns into a squat"><circle cx="92" cy="164" r="11"/><text x="92" y="169">2</text></g><g class="fault-dot" data-fault="3" tabindex="0" role="button" aria-label="Fault 3: load drifts away from the legs"><circle cx="52" cy="182" r="11"/><text x="52" y="187">3</text></g><g class="fault-dot" data-fault="4" tabindex="0" role="button" aria-label="Fault 4: lean-back finish"><circle cx="48" cy="48" r="11"/><text x="48" y="53">4</text></g></svg>`
  },
  faults: [
    {n:1, name:'Back rounds', see:'The dowel loses contact at the tailbone; the spine flexes.', means:'The hinge is turning into a back lift.', fix:'Hips-to-wall drill with a shorter range, re-groove the pattern.'},
    {n:2, name:'It turns into a squat', see:'Knees travel forward and hips drop down instead of back.', means:'The pattern is not learned yet.', fix:'Wall hinge, cue \u201Cclose the car door with your hips.\u201D'},
    {n:3, name:'Load drifts away from the legs', see:'A gap opens between the weight and the shins or thighs.', means:'Lats are off, and the low back takes the load instead.', fix:'Cue \u201Csqueeze oranges in your armpits,\u201D drag the load up the legs.'},
    {n:4, name:'Lean-back finish', see:'At the top they lean back, ribs flared, low back arched.', means:'Glutes are not finishing the rep; the back substitutes.', fix:'Cue \u201Cstand tall, squeeze your glutes,\u201D finish at neutral.'}
  ]
},
split: {
  title: 'Split Stance / Reverse Lunge',
  checkpoints: [
    'Front: front knee tracks over the 2nd\u20133rd toe; pelvis stays level; feet point straight.',
    'Side: trunk tall, controlled descent, front shin close to vertical at the bottom.'
  ],
  views: {
    front: `<svg viewBox="0 0 200 260" class="diagram-fig" role="img" aria-label="Split stance, front view"><line x1="10" y1="242" x2="190" y2="242" class="fig-ground"/><circle cx="100" cy="34" r="13" class="fig-body"/><path d="M100 47 V110 M100 58 L80 100 M100 58 L120 100 M100 110 L84 164 L87 236 M100 110 L126 158 L152 214" class="fig-body"/><g class="fault-dot" data-fault="1" tabindex="0" role="button" aria-label="Fault 1: front knee caves in"><circle cx="80" cy="164" r="11"/><text x="80" y="169">1</text></g><g class="fault-dot" data-fault="2" tabindex="0" role="button" aria-label="Fault 2: trunk dumps forward"><circle cx="122" cy="76" r="11"/><text x="122" y="81">2</text></g><g class="fault-dot" data-fault="3" tabindex="0" role="button" aria-label="Fault 3: pelvis drops or rotates"><circle cx="124" cy="112" r="11"/><text x="124" y="117">3</text></g><g class="fault-dot" data-fault="4" tabindex="0" role="button" aria-label="Fault 4: balance goes"><circle cx="158" cy="222" r="11"/><text x="158" y="227">4</text></g></svg>`,
    side: `<svg viewBox="0 0 200 260" class="diagram-fig" role="img" aria-label="Reverse lunge, side view"><line x1="10" y1="242" x2="190" y2="242" class="fig-ground"/><circle cx="84" cy="42" r="13" class="fig-body"/><path d="M85 55 V114 M85 66 L70 104 M85 114 L54 158 L57 236 M85 114 L128 148 L164 222" class="fig-body"/><g class="fault-dot" data-fault="1" tabindex="0" role="button" aria-label="Fault 1: front knee caves in"><circle cx="50" cy="158" r="11"/><text x="50" y="163">1</text></g><g class="fault-dot" data-fault="2" tabindex="0" role="button" aria-label="Fault 2: trunk dumps forward"><circle cx="108" cy="80" r="11"/><text x="108" y="85">2</text></g><g class="fault-dot" data-fault="3" tabindex="0" role="button" aria-label="Fault 3: pelvis drops or rotates"><circle cx="104" cy="118" r="11"/><text x="104" y="123">3</text></g><g class="fault-dot" data-fault="4" tabindex="0" role="button" aria-label="Fault 4: balance goes"><circle cx="170" cy="230" r="11"/><text x="170" y="235">4</text></g></svg>`
  },
  faults: [
    {n:1, name:'Front knee caves in', see:'The front knee dives inside the foot.', means:'Glute control on the stance leg.', fix:'Mini-band cue, or a shorter step and slower tempo, then re-test.'},
    {n:2, name:'Trunk dumps forward', see:'Chest tips toward the front thigh.', means:'The hip and trunk are not sharing the load yet.', fix:'Hands on hips, cue \u201Ctall crown,\u201D reduce depth to what they own.'},
    {n:3, name:'Pelvis drops or rotates', see:'The free-side hip sinks or the belt line twists.', means:'Stance-hip stability is the limiter.', fix:'Fingertip support on a wall and a static split-stance hold first.'},
    {n:4, name:'Balance goes', see:'Wobble, arms windmilling, rushed reps.', means:'The base is too narrow, or the step too long, today.', fix:'Widen the stance slightly; hold the split stance before adding movement.'}
  ]
},
push: {
  title: 'Push-Up / Elevated Push',
  checkpoints: [
    'Side: one straight line from head to heels.',
    'Elbows track about 45\u00B0 from the torso; chest and hips arrive at the bottom together.',
    'Neck long and neutral.'
  ],
  views: {
    side: `<svg viewBox="0 0 200 260" class="diagram-fig" role="img" aria-label="Push-up, side view"><line x1="10" y1="242" x2="190" y2="242" class="fig-ground"/><circle cx="34" cy="96" r="12" class="fig-body"/><path d="M46 106 L148 122 M54 108 L48 168 L57 238 M148 122 L182 172 L188 236" class="fig-body"/><g class="fault-dot" data-fault="1" tabindex="0" role="button" aria-label="Fault 1: hips sag"><circle cx="104" cy="140" r="11"/><text x="104" y="145">1</text></g><g class="fault-dot" data-fault="2" tabindex="0" role="button" aria-label="Fault 2: hips pike up"><circle cx="118" cy="102" r="11"/><text x="118" y="107">2</text></g><g class="fault-dot" data-fault="3" tabindex="0" role="button" aria-label="Fault 3: elbows flare wide"><circle cx="40" cy="168" r="11"/><text x="40" y="173">3</text></g><g class="fault-dot" data-fault="4" tabindex="0" role="button" aria-label="Fault 4: head dives"><circle cx="34" cy="72" r="11"/><text x="34" y="77">4</text></g><g class="fault-dot" data-fault="5" tabindex="0" role="button" aria-label="Fault 5: short range"><circle cx="72" cy="92" r="11"/><text x="72" y="97">5</text></g></svg>`
  },
  faults: [
    {n:1, name:'Hips sag', see:'The low back dips below the head-to-heels line.', means:'The brace is missing.', fix:'Breathing-and-brace reset, hands elevated, re-test.'},
    {n:2, name:'Hips pike up', see:'Hips lift above the line.', means:'They are dodging the load.', fix:'Elevate the hands to a height they can own with a straight line.'},
    {n:3, name:'Elbows flare wide', see:'Elbows point straight out to the sides.', means:'The shoulder takes stress the chest and triceps should share.', fix:'Cue \u201Cscrew your hands into the floor,\u201D set the elbows at 45\u00B0.'},
    {n:4, name:'Head dives', see:'Chin juts and the neck cranes toward the floor.', means:'Neck position is lost under effort.', fix:'Cue \u201Cchin tucked, long neck,\u201D eyes on the floor.'},
    {n:5, name:'Short range', see:'They stop well short of the bottom.', means:'The surface is too low for today\u2019s strength.', fix:'Raise the surface; full range at the right height beats partial range on the floor.'}
  ]
},
ankle: {
  title: 'Ankle Knee-to-Wall',
  checkpoints: [
    'Side: foot points straight; heel stays glued to the floor; knee tracks over the 2nd\u20133rd toe.',
    'Measure the distance from the big toe to the wall in centimeters, both sides.',
    'Working guides: about 10 cm supports comfortable squat depth; a side-to-side difference over about 2 cm is worth writing down. Guides, not medical norms.'
  ],
  views: {
    side: `<svg viewBox="0 0 200 270" class="diagram-fig" role="img" aria-label="Ankle knee-to-wall, side view"><line x1="30" y1="16" x2="30" y2="242" class="fig-wall"/><line x1="10" y1="242" x2="190" y2="242" class="fig-ground"/><circle cx="104" cy="42" r="13" class="fig-body"/><path d="M101 55 L96 118 M96 118 L50 168 L76 234 M44 238 H84 M96 66 L76 104" class="fig-body"/><line x1="30" y1="254" x2="44" y2="254" class="fig-measure"/><path d="M30 254 l8 -3 v6 z M44 254 l-8 -3 v6 z" class="fig-measure-fill"/><text x="52" y="258" class="fig-measure-text">cm</text><g class="fault-dot" data-fault="1" tabindex="0" role="button" aria-label="Fault 1: heel lifts early"><circle cx="86" cy="224" r="11"/><text x="86" y="229">1</text></g><g class="fault-dot" data-fault="2" tabindex="0" role="button" aria-label="Fault 2: knee dives inside the foot"><circle cx="42" cy="160" r="11"/><text x="42" y="165">2</text></g><g class="fault-dot" data-fault="3" tabindex="0" role="button" aria-label="Fault 3: one side clearly less"><circle cx="112" cy="252" r="11"/><text x="112" y="257">3</text></g></svg>`
  },
  faults: [
    {n:1, name:'Heel lifts early', see:'The heel pops up well before the knee reaches its limit.', means:'Calf and soleus restriction.', fix:'The test is the drill: knee-to-wall rocks, then re-measure.'},
    {n:2, name:'Knee dives inside the foot', see:'The knee collapses toward the big-toe side, or inside it.', means:'Control, not just motion.', fix:'Cue the knee toward the little-toe side and re-test.'},
    {n:3, name:'One side clearly less', see:'A gap of 2+ cm between sides.', means:'Expect it to show up in the squat, on that side.', fix:'Mobility drill on the stiff side, then re-test the overhead squat as the quick win.'}
  ]
},
carry: {
  title: 'Carry / Grip Hold',
  checkpoints: [
    'Front: shoulders level and down, away from the ears; ribs stacked over the pelvis.',
    'Walking line stays straight; grip holds for the full 20\u201330 seconds.'
  ],
  views: {
    front: `<svg viewBox="0 0 200 260" class="diagram-fig" role="img" aria-label="Suitcase carry, front view"><line x1="10" y1="242" x2="190" y2="242" class="fig-ground"/><circle cx="100" cy="34" r="13" class="fig-body"/><path d="M100 47 V114 M100 58 L82 62 L70 104 M100 58 L120 100 M100 114 L84 168 L79 236 M100 114 L119 164 L126 228" class="fig-body"/><circle cx="67" cy="120" r="10" class="fig-weight"/><g class="fault-dot" data-fault="1" tabindex="0" role="button" aria-label="Fault 1: loaded shoulder shrugs"><circle cx="76" cy="46" r="11"/><text x="76" y="51">1</text></g><g class="fault-dot" data-fault="2" tabindex="0" role="button" aria-label="Fault 2: leaning away from the load"><circle cx="126" cy="84" r="11"/><text x="126" y="89">2</text></g><g class="fault-dot" data-fault="3" tabindex="0" role="button" aria-label="Fault 3: gait gets sloppy"><circle cx="134" cy="228" r="11"/><text x="134" y="233">3</text></g><g class="fault-dot" data-fault="4" tabindex="0" role="button" aria-label="Fault 4: grip gives out early"><circle cx="52" cy="132" r="11"/><text x="52" y="137">4</text></g></svg>`
  },
  faults: [
    {n:1, name:'Loaded shoulder shrugs', see:'The shoulder creeps toward the ear on the loaded side.', means:'The upper trap is substituting for the trunk and lat.', fix:'Cue \u201Cshoulder in your back pocket,\u201D lighten the load.'},
    {n:2, name:'Leaning away from the load', see:'The trunk side-bends away from, or into, the weight.', means:'The trunk cannot resist the side load yet.', fix:'Lighter load, shorter walk, cue \u201Cstay tall.\u201D'},
    {n:3, name:'Gait gets sloppy', see:'Steps wander, trunk rotates, pace rushes.', means:'The load is beyond today\u2019s control.', fix:'Slow down, heel-to-toe steps, shorten the distance.'},
    {n:4, name:'Grip gives out early', see:'Fingers open before the time is up.', means:'Grip is the limiter \u2014 that is the finding.', fix:'Record the time; grip and carries become a program target.'}
  ]
}
};
