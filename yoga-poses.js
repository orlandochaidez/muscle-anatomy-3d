const YOGA_POSES = [
 {
  "name": "Mountain Pose",
  "sanskrit": "Tadasana",
  "level": "Beginner",
  "hold": "30-60 sec",
  "targets": [
   "rectus_femoris",
   "gluteus_maximus",
   "rectus_abdominis"
  ],
  "how": "Stand tall with feet together, arms at your sides, palms facing forward. Press through all four corners of your feet, lengthen your spine, roll your shoulders back and down, and breathe slow and deep.",
  "tip": "The foundation of every standing pose. Sounds like just standing — done right, your whole body wakes up.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Child's Pose",
  "sanskrit": "Balasana",
  "level": "Beginner",
  "hold": "1-3 min",
  "targets": [
   "latissimus_dorsi",
   "gluteus_maximus",
   "erector_spinae"
  ],
  "how": "Kneel, big toes touching, knees wide. Sit hips toward heels, fold forward, arms stretched out, forehead down (or on hands). Breathe into your back. Tip: Rest pose; cushion knees/ankles, go easy with knee problems or pregnancy — widen knees.",
  "tip": "The universal rest pose. Great for a tight lower back — go easy if your knees complain.",
  "src": "NHS"
 },
 {
  "name": "Cat-Cow",
  "sanskrit": "Marjaryasana-Bitilasana",
  "level": "Beginner",
  "hold": "5-10 rounds",
  "targets": [
   "erector_spinae",
   "rectus_abdominis",
   "trapezius"
  ],
  "how": "On hands and knees, inhale and drop your belly, lifting chest and tailbone (Cow). Exhale and round your spine to the ceiling, tucking chin and tailbone (Cat). Flow slowly with your breath.",
  "tip": "Best morning spine-waker there is. Move slow — this is mobility, not reps.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Downward Facing Dog",
  "sanskrit": "Adho Mukha Svanasana",
  "level": "Beginner",
  "hold": "30-60 sec",
  "targets": [
   "gastrocnemius",
   "biceps_femoris",
   "latissimus_dorsi",
   "deltoid"
  ],
  "how": "From hands and knees, tuck toes and lift hips up and back into an upside-down V. Press floor away, lengthen spine, bend knees as needed, heels reaching down. Tip: Head-down pose — come out if dizzy; ask a clinician first with glaucoma, uncontrolled blood pressure, or pregnancy.",
  "tip": "Bent knees + long spine beats straight legs + rounded back every time.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Plank Pose",
  "sanskrit": "Phalakasana",
  "level": "Beginner",
  "hold": "20-60 sec",
  "targets": [
   "rectus_abdominis",
   "deltoid",
   "serratus_anterior",
   "gluteus_maximus"
  ],
  "how": "Push-up position: wrists under shoulders, body in one straight line head to heels. Squeeze glutes and belly like you're about to get poked, push the floor away so your upper back spreads.",
  "tip": "Hips sagging or piking means the set is over. Shorter + clean beats longer + sloppy.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Cobra Pose",
  "sanskrit": "Bhujangasana",
  "level": "Beginner",
  "hold": "15-30 sec",
  "targets": [
   "erector_spinae",
   "pectoralis_major",
   "rectus_abdominis"
  ],
  "how": "Lie face down, hands under shoulders, elbows tucked. Press through your hands to lift your chest, keeping hips and legs on the floor and a soft bend in the elbows. Look forward, shoulders away from ears.",
  "tip": "Think chest up and forward, not just up. Stop if your lower back pinches.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Sphinx Pose",
  "sanskrit": "Salamba Bhujangasana",
  "level": "Beginner",
  "hold": "1-3 min",
  "targets": [
   "erector_spinae",
   "rectus_abdominis"
  ],
  "how": "Lie face down and prop up on your forearms, elbows under shoulders. Let your lower back gently arch, legs relaxed behind you, breathe slow.",
  "tip": "Cobra's chill cousin — a gentle backbend you can actually relax into.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Bridge Pose",
  "sanskrit": "Setu Bandhasana",
  "level": "Beginner",
  "hold": "30-60 sec",
  "targets": [
   "gluteus_maximus",
   "biceps_femoris",
   "erector_spinae"
  ],
  "how": "Lie on your back, knees bent, feet flat hip-width. Press through your heels and lift your hips until knees, hips and shoulders form a line. Squeeze glutes at the top, chest open.",
  "tip": "Push through heels, not toes, to keep it in the glutes instead of the quads.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Chair Pose",
  "sanskrit": "Utkatasana",
  "level": "Beginner",
  "hold": "30-45 sec",
  "targets": [
   "rectus_femoris",
   "vastus_lateralis",
   "gluteus_maximus",
   "deltoid"
  ],
  "how": "Feet together, sit your hips back and down like a chair is behind you, arms reaching up by your ears. Chest lifted, weight in your heels, knees behind toes.",
  "tip": "Looks easy, burns like a squat hold. That's the point.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Warrior I",
  "sanskrit": "Virabhadrasana I",
  "level": "Beginner",
  "hold": "30-45 sec/side",
  "targets": [
   "rectus_femoris",
   "gluteus_maximus",
   "gastrocnemius",
   "deltoid"
  ],
  "how": "Step one foot back, back heel down at an angle, front knee bent over the ankle. Square your hips forward, reach both arms overhead, chest tall.",
  "tip": "Shorten your stance if your hips won't square up — form over depth.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Warrior II",
  "sanskrit": "Virabhadrasana II",
  "level": "Beginner",
  "hold": "30-45 sec/side",
  "targets": [
   "rectus_femoris",
   "vastus_lateralis",
   "deltoid",
   "adductor_longus"
  ],
  "how": "Wide stance, front foot turned out, front knee bent over ankle. Arms stretch out over both legs at shoulder height, gaze over your front fingertips, torso upright.",
  "tip": "Front thigh working toward parallel is the goal — build up to it.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Reverse Warrior",
  "sanskrit": "Viparita Virabhadrasana",
  "level": "Beginner",
  "hold": "20-30 sec/side",
  "targets": [
   "external_oblique",
   "latissimus_dorsi",
   "rectus_femoris"
  ],
  "how": "From Warrior II, flip your front palm up and reach that arm up and back over your head, back hand sliding down your back leg. Keep the front knee bent.",
  "tip": "A side-body opener hiding inside a leg burner.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Triangle Pose",
  "sanskrit": "Trikonasana",
  "level": "Beginner",
  "hold": "30-45 sec/side",
  "targets": [
   "biceps_femoris",
   "external_oblique",
   "adductor_longus"
  ],
  "how": "Wide stance, front foot out, both legs straight. Hinge from the hip and reach your front hand down to shin, ankle or floor, other arm straight up. Chest open to the side wall.",
  "tip": "Hand on your shin is not cheating — a long spine is the whole pose.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Extended Side Angle",
  "sanskrit": "Utthita Parsvakonasana",
  "level": "Intermediate",
  "hold": "30-45 sec/side",
  "targets": [
   "external_oblique",
   "rectus_femoris",
   "gluteus_medius"
  ],
  "how": "From Warrior II, rest your front forearm on your front thigh (or hand to floor) and sweep the top arm over your ear, making one long line from back heel to fingertips.",
  "tip": "That long diagonal line is the pose — reach, don't collapse.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Tree Pose",
  "sanskrit": "Vrksasana",
  "level": "Beginner",
  "hold": "30-60 sec/side",
  "targets": [
   "gluteus_medius",
   "gastrocnemius",
   "adductor_longus"
  ],
  "how": "Stand on one leg, place the other foot on your inner calf or thigh (never on the knee), knee open to the side. Hands at heart center or branches overhead. Fix your eyes on one still point.",
  "tip": "Wobbling is the workout. Foot low on the calf is a legit version.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Eagle Pose",
  "sanskrit": "Garudasana",
  "level": "Intermediate",
  "hold": "20-30 sec/side",
  "targets": [
   "deltoid",
   "trapezius",
   "gluteus_medius",
   "gastrocnemius"
  ],
  "how": "Wrap one arm under the other, palms pressing. Cross one thigh over the other, foot hooked behind calf only if it goes easily. Sit down a little near support. Tip: Fall risk — practice by a wall; unwind slowly.",
  "tip": "Balance + shoulder stretch in one knot. Unwind slowly, you will feel it.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Warrior III",
  "sanskrit": "Virabhadrasana III",
  "level": "Intermediate",
  "hold": "20-30 sec/side",
  "targets": [
   "gluteus_maximus",
   "biceps_femoris",
   "erector_spinae"
  ],
  "how": "Balance on one leg by a wall/chair, hinge forward, back leg lifting behind, arms forward or on support — body in a T, hips level. Tip: Support first; level hips over height. Skip unsupported with balance problems.",
  "tip": "Hands on a wall or chair first. Level hips matter more than height.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Half Moon Pose",
  "sanskrit": "Ardha Chandrasana",
  "level": "Intermediate",
  "hold": "20-30 sec/side",
  "targets": [
   "gluteus_medius",
   "biceps_femoris",
   "external_oblique"
  ],
  "how": "From Triangle by a wall, bend front knee, hand on block/floor ahead, float back leg to hip height, top arm up. Tip: Block + wall make it doable; skip unsupported with balance problems.",
  "tip": "A block under the bottom hand makes this 10x more doable.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Dancer Pose",
  "sanskrit": "Natarajasana",
  "level": "Intermediate",
  "hold": "20-30 sec/side",
  "targets": [
   "rectus_femoris",
   "gluteus_maximus",
   "erector_spinae",
   "deltoid"
  ],
  "how": "Stand on one leg near support, bend other knee, grab inside of foot behind you (or strap). Kick foot up/back as you hinge forward, free arm ahead. Tip: Backbend+balance — go easy with back/shoulder problems; wall first.",
  "tip": "Kick into your hand — the leg lift creates the backbend.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Standing Forward Fold",
  "sanskrit": "Uttanasana",
  "level": "Beginner",
  "hold": "30-60 sec",
  "targets": [
   "biceps_femoris",
   "gastrocnemius",
   "erector_spinae"
  ],
  "how": "Feet hip-width, hinge from hips and fold forward, hands to floor or opposite elbows. Bend knees generously, head hangs, sway a little. Tip: Roll up slowly. Head-down — skip or modify with glaucoma, uncontrolled BP, dizziness, or back/leg pain.",
  "tip": "Ragdoll energy. Roll up slowly — head rush is real.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Wide-Leg Forward Fold",
  "sanskrit": "Prasarita Padottanasana",
  "level": "Beginner",
  "hold": "30-60 sec",
  "targets": [
   "adductor_longus",
   "biceps_femoris",
   "gluteus_maximus"
  ],
  "how": "Feet wide and parallel, hinge and fold forward, hands walking back between feet, crown reaching down, hips over ankles. Bend knees if hamstrings/back complain. Tip: Head-down pose — same glaucoma/BP/dizziness cautions; come up slowly.",
  "tip": "Inner thighs and hamstrings get it at the same time here.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Pyramid Pose",
  "sanskrit": "Parsvottanasana",
  "level": "Intermediate",
  "hold": "30 sec/side",
  "targets": [
   "biceps_femoris",
   "gastrocnemius",
   "gluteus_maximus"
  ],
  "how": "Short stance, back foot angled, hips squared forward. Hinge over your straight front leg with a flat back, hands on floor, blocks or shins.",
  "tip": "The hamstring stretch that humbles everybody. Micro-bend the front knee.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Low Lunge",
  "sanskrit": "Anjaneyasana",
  "level": "Beginner",
  "hold": "30-45 sec/side",
  "targets": [
   "rectus_femoris",
   "gluteus_maximus",
   "gastrocnemius"
  ],
  "how": "One foot forward, back knee down, front knee over ankle. Sink hips forward and down, torso tall, arms overhead or hands on front thigh.",
  "tip": "The hip-flexor opener desk workers need most. Pad the back knee.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Crescent Lunge",
  "sanskrit": "Ashta Chandrasana",
  "level": "Intermediate",
  "hold": "30 sec/side",
  "targets": [
   "rectus_femoris",
   "gluteus_maximus",
   "gastrocnemius",
   "deltoid"
  ],
  "how": "Like Low Lunge but back heel lifted, back leg straight and strong, arms overhead. Hips square, front thigh toward parallel.",
  "tip": "Balance, legs and lungs all at once. Shorten the stance to survive it.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Goddess Pose",
  "sanskrit": "Utkata Konasana",
  "level": "Beginner",
  "hold": "30-45 sec",
  "targets": [
   "adductor_longus",
   "gluteus_maximus",
   "rectus_femoris"
  ],
  "how": "Wide stance, toes turned out, sink hips down in line with knees, knees tracking over toes. Arms bent in a cactus shape, chest tall.",
  "tip": "Inner thighs + glutes on fire. Pulse small at the bottom if you hate yourself.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Garland Squat",
  "sanskrit": "Malasana",
  "level": "Beginner",
  "hold": "30-60 sec",
  "targets": [
   "adductor_longus",
   "gluteus_maximus",
   "gastrocnemius"
  ],
  "how": "Feet wider than hips, toes out, sink into a deep squat holding support if needed. Elbows press knees open gently, chest lifted, heels down or on a towel. Tip: Skip deep range with knee/hip problems; come up using hands if dizzy.",
  "tip": "The deep squat humans were built for. Ankles and hips open up fast with practice.",
  "src": "NHS"
 },
 {
  "name": "Pigeon Pose",
  "sanskrit": "Eka Pada Rajakapotasana",
  "level": "Intermediate",
  "hold": "1-2 min/side",
  "targets": [
   "gluteus_maximus",
   "gluteus_medius",
   "rectus_femoris"
  ],
  "how": "Front shin angled across mat, back leg long, hips squared with a cushion under the front hip if needed. Stay upright or fold forward gently. Tip: Knee pain means back off — use Figure-Four. Go easy with hip/knee injury history.",
  "tip": "The famous hip opener. Knee pain means back off — use Figure-Four instead.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Figure-Four Stretch",
  "sanskrit": "Supta Kapotasana",
  "level": "Beginner",
  "hold": "1 min/side",
  "targets": [
   "gluteus_maximus",
   "gluteus_medius"
  ],
  "how": "Lie on your back, cross one ankle over the opposite thigh, and pull that thigh toward your chest until you feel the outer hip stretch. Head and shoulders relaxed down.",
  "tip": "Pigeon's gentle twin — same target, way kinder to knees.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Seated Forward Fold",
  "sanskrit": "Paschimottanasana",
  "level": "Beginner",
  "hold": "1-2 min",
  "targets": [
   "biceps_femoris",
   "gastrocnemius",
   "erector_spinae"
  ],
  "how": "Sit with legs straight (knees soft), hinge from hips and reach toward feet with a long back. Grab shins/ankles/feet where you land flat-backed; breathe and soften, never bounce or force. Tip: Chest toward thighs beats forehead to knees. Go easy with back pain or osteoporosis.",
  "tip": "Chest toward thighs beats forehead toward knees.",
  "src": "NHS"
 },
 {
  "name": "Butterfly Pose",
  "sanskrit": "Baddha Konasana",
  "level": "Beginner",
  "hold": "1-2 min",
  "targets": [
   "adductor_longus",
   "gluteus_medius"
  ],
  "how": "Sit tall, soles of feet together, knees dropped open. Hold your feet, lengthen your spine, then hinge forward from the hips as far as feels good.",
  "tip": "Don't bounce the knees down. Gravity + time does the work.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Boat Pose",
  "sanskrit": "Navasana",
  "level": "Intermediate",
  "hold": "20-30 sec",
  "targets": [
   "rectus_abdominis",
   "rectus_femoris"
  ],
  "how": "Sit, lean back slightly, lift legs and chest into a V, arms forward. Shins parallel is the starter; straighten legs only if back stays long. Breathe normally, no breath-holding. Tip: If back rounds or hurts, bend knees or put feet down.",
  "tip": "Chest lifted is everything — if your back rounds, bend the knees.",
  "src": "NHS"
 },
 {
  "name": "Locust Pose",
  "sanskrit": "Salabhasana",
  "level": "Beginner",
  "hold": "20-30 sec",
  "targets": [
   "erector_spinae",
   "gluteus_maximus",
   "biceps_femoris"
  ],
  "how": "Lie face down, arms by sides. Lift chest, arms and legs a little at once, squeezing glutes, gaze down, breathing normally. Tip: Small lift, big squeeze. Skip if it pinches your back.",
  "tip": "Small lift, big squeeze. The whole back side of you switches on.",
  "src": "NHS"
 },
 {
  "name": "Bow Pose",
  "sanskrit": "Dhanurasana",
  "level": "Intermediate",
  "hold": "20-30 sec",
  "targets": [
   "erector_spinae",
   "rectus_femoris",
   "pectoralis_major"
  ],
  "how": "Lie face down, bend knees, grab ankles or use a strap. Kick feet into hands to lift chest and thighs a little, breathing normally. Tip: Skip with lower-back, neck, or shoulder problems, or pregnancy. Small lift is plenty.",
  "tip": "Front body opens, back body works. Skip it if your lower back is cranky.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Camel Pose",
  "sanskrit": "Ustrasana",
  "level": "Intermediate",
  "hold": "20-30 sec",
  "targets": [
   "rectus_femoris",
   "pectoralis_major",
   "rectus_abdominis"
  ],
  "how": "Kneel tall, hands on lower back, lift chest and lean back only as far as comfortable — hands to heels only if easy. Hips over knees, head back only if neck is happy. Tip: Big backbend; skip with back/neck problems, dizziness, or pregnancy. Come out slowly, sit a second after.",
  "tip": "Biggest front-body opener on the list. Come out slowly, sit a second after.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Thread the Needle",
  "sanskrit": "Parsva Balasana",
  "level": "Beginner",
  "hold": "45-60 sec/side",
  "targets": [
   "trapezius",
   "deltoid",
   "latissimus_dorsi"
  ],
  "how": "On hands and knees, slide one arm under your chest, palm up, shoulder and ear resting down. Other hand presses the floor or reaches overhead.",
  "tip": "Upper-back and shoulder tension melts here. A favorite for desk necks.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Puppy Pose",
  "sanskrit": "Uttana Shishosana",
  "level": "Beginner",
  "hold": "45-60 sec",
  "targets": [
   "latissimus_dorsi",
   "pectoralis_major",
   "deltoid"
  ],
  "how": "From hands and knees, walk hands forward and melt your chest toward the floor, hips staying over knees, forehead down.",
  "tip": "Downward Dog's lazy sibling — all the shoulder opening, none of the leg work.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Happy Baby",
  "sanskrit": "Ananda Balasana",
  "level": "Beginner",
  "hold": "1-2 min",
  "targets": [
   "adductor_longus",
   "gluteus_maximus",
   "biceps_femoris"
  ],
  "how": "Lie on your back, grab the outsides of your feet, knees bent toward armpits, shins vertical. Rock gently side to side, lower back heavy on the floor.",
  "tip": "Looks goofy, feels amazing on hips and lower back.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Legs Up the Wall",
  "sanskrit": "Viparita Karani",
  "level": "Beginner",
  "hold": "3-5 min",
  "targets": [
   "biceps_femoris",
   "gastrocnemius"
  ],
  "how": "Sit sideways against a wall, swing legs up and lie back, arms relaxed, hips as close as comfortable. Breathe normally. Tip: Skip or modify in pregnancy (long flat-on-back), glaucoma, or if dizzy; roll to your side to get up.",
  "tip": "The laziest pose with the biggest payoff — tired legs and racing mind both settle.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Corpse Pose",
  "sanskrit": "Savasana",
  "level": "Beginner",
  "hold": "3-5 min",
  "targets": [
   "rectus_abdominis",
   "trapezius"
  ],
  "how": "Lie on your back, legs apart, arms by sides palms up, eyes closed, breathe naturally and let muscles go heavy. Tip: In pregnancy, prop up or lie on your side instead of flat for long periods.",
  "tip": "Every practice ends here. The stillness is where it all sinks in.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Dolphin Pose",
  "sanskrit": "Ardha Pincha Mayurasana",
  "level": "Intermediate",
  "hold": "30-45 sec",
  "targets": [
   "deltoid",
   "trapezius",
   "biceps_femoris",
   "gastrocnemius"
  ],
  "how": "Forearms on floor, elbows under shoulders, hips lifted like Downward Dog on forearms. Walk feet in only as far as comfortable, head off floor, breathe normally. Tip: Head-down pose — glaucoma/BP/dizziness cautions apply; stop for shoulder or neck pain.",
  "tip": "The gateway to forearm stand. Shoulders will shake — that's them getting strong.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Side Plank",
  "sanskrit": "Vasisthasana",
  "level": "Intermediate",
  "hold": "20-30 sec/side",
  "targets": [
   "external_oblique",
   "deltoid",
   "gluteus_medius"
  ],
  "how": "From plank, roll onto one hand and the outer edge of that foot, stacking feet or staggering them. Top arm reaches up, hips lifted, body one long line.",
  "tip": "Drop the bottom knee for the starter version. Hips sagging = set over.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Revolved Triangle",
  "sanskrit": "Parivrtta Trikonasana",
  "level": "Intermediate",
  "hold": "20-30 sec/side",
  "targets": [
   "biceps_femoris",
   "external_oblique",
   "gluteus_maximus"
  ],
  "how": "Short stance, hips squared. Hinge over front leg with a long back, hand on a block/shin (not forced to floor), other arm up, twist gently from the ribs. Tip: Balance+twist+hamstring — bend front knee or skip with back problems; never crank the twist.",
  "tip": "Balance + twist + hamstring all at once. A block under the bottom hand saves it.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Wild Thing",
  "sanskrit": "Camatkarasana",
  "level": "Intermediate",
  "hold": "20-30 sec/side",
  "targets": [
   "pectoralis_major",
   "deltoid",
   "gluteus_maximus",
   "rectus_femoris"
  ],
  "how": "From Side Plank, step the top foot behind you, lift hips high and flip your chest open to the ceiling, top arm reaching back overhead.",
  "tip": "A backbend that feels like showing off. Warm up shoulders and hips first.",
  "src": "",
  "flag": true
 },
 {
  "name": "Tabletop Pose",
  "sanskrit": "Bharmanasana",
  "level": "Beginner",
  "hold": "30-60 sec",
  "targets": [
   "rectus_abdominis",
   "erector_spinae",
   "deltoid",
   "gluteus_maximus"
  ],
  "how": "On hands and knees, wrists under shoulders, knees under hips. Flat back, belly gently pulled in, gaze down so your neck stays long.",
  "tip": "The starting block for Cat-Cow and half of floor yoga. Pad your knees with a folded towel if needed.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Knees-to-Chest",
  "sanskrit": "Apanasana",
  "level": "Beginner",
  "hold": "30-60 sec",
  "targets": [
   "erector_spinae",
   "gluteus_maximus",
   "biceps_femoris"
  ],
  "how": "Lie on your back and hug both knees toward your chest, hands on shins or behind thighs. Rock very gently side to side if it feels good.",
  "tip": "Keep your head and tailbone down. This is a lower-back reset button.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Supine Twist",
  "sanskrit": "Supta Matsyendrasana",
  "level": "Beginner",
  "hold": "30-60 sec each side",
  "targets": [
   "external_oblique",
   "erector_spinae",
   "gluteus_medius"
  ],
  "how": "Lie on your back, hug one knee in, then guide it across your body toward the floor with the opposite hand. Other arm stretches out to the side, gaze away from the knee.",
  "tip": "Both shoulders try to stay down. Never force the knee to the floor.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Windshield Wipers",
  "sanskrit": "Supta Parivartanasana variation",
  "level": "Beginner",
  "hold": "8-10 slow reps",
  "targets": [
   "external_oblique",
   "adductor_longus",
   "gluteus_medius"
  ],
  "how": "Lie on your back, knees bent, feet wider than hips. Slowly drop both knees to one side, then float them over to the other, like windshield wipers.",
  "tip": "Move slow enough to feel your obliques steer. Smaller range if your back complains.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Ragdoll Forward Fold",
  "sanskrit": "Ragdoll Uttanasana",
  "level": "Beginner",
  "hold": "30-60 sec",
  "targets": [
   "biceps_femoris",
   "semitendinosus",
   "erector_spinae",
   "gastrocnemius"
  ],
  "how": "Stand with feet hip-width, bend your knees generously, and fold forward holding opposite elbows. Let your head and arms hang heavy, sway a tiny bit.",
  "tip": "Bent knees are the whole trick — this one is about letting go, not touching toes.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Standing Half Fold",
  "sanskrit": "Ardha Uttanasana",
  "level": "Beginner",
  "hold": "20-30 sec",
  "targets": [
   "biceps_femoris",
   "erector_spinae",
   "gluteus_maximus"
  ],
  "how": "From a forward fold, press hands into shins and lift your chest halfway up with a flat back, gaze slightly forward. Hinge from the hips, not the waist.",
  "tip": "Think 'long spine, proud chest.' Great between Downward Dog reps.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Staff Pose",
  "sanskrit": "Dandasana",
  "level": "Beginner",
  "hold": "30-60 sec",
  "targets": [
   "rectus_femoris",
   "erector_spinae",
   "rectus_abdominis"
  ],
  "how": "Sit with legs straight out front, feet flexed, hands pressing the floor beside your hips. Sit tall like your spine is a staff planted in the ground.",
  "tip": "If your back rounds, sit on a folded blanket or bend your knees a little.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Gate Pose",
  "sanskrit": "Parighasana",
  "level": "Beginner",
  "hold": "30-45 sec each side",
  "targets": [
   "external_oblique",
   "adductor_longus",
   "latissimus_dorsi"
  ],
  "how": "Kneel on one knee, extend the other leg straight out to the side, foot flat. Reach the arm on the kneeling side up and over toward the straight leg, other hand resting on that leg.",
  "tip": "Pad the kneeling knee. You should feel a long stretch down your whole side.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Half Split",
  "sanskrit": "Ardha Hanumanasana",
  "level": "Beginner",
  "hold": "30-45 sec each side",
  "targets": [
   "biceps_femoris",
   "semimembranosus",
   "gastrocnemius"
  ],
  "how": "From a low lunge, shift your hips back and straighten the front leg, heel on floor, toes up. Fold forward over the front leg with a flat back.",
  "tip": "Hands on blocks or the floor for support. Hamstring stretch, not a contest.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Reclined Hand-to-Big-Toe",
  "sanskrit": "Supta Padangusthasana",
  "level": "Beginner",
  "hold": "30-45 sec each side",
  "targets": [
   "biceps_femoris",
   "gastrocnemius",
   "gluteus_maximus"
  ],
  "how": "Lie on your back, loop a belt or towel around one foot, and extend that leg up toward the ceiling. Other leg stays bent with foot flat, or straight if comfortable.",
  "tip": "A strap is not cheating, it's smart. Keep both hips heavy on the floor.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Banana Pose",
  "sanskrit": "Bananasana",
  "level": "Beginner",
  "hold": "1-2 min each side",
  "targets": [
   "external_oblique",
   "latissimus_dorsi",
   "tensor_fasciae_latae"
  ],
  "how": "Lie on your back, walk feet and shoulders over to one side so your body curves like a banana, arms overhead holding opposite wrist. Breathe into the long side.",
  "tip": "A yin-style side-body melt. Small curve, long hold.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Deer Pose",
  "sanskrit": "Mrigasana",
  "level": "Beginner",
  "hold": "1-2 min each side",
  "targets": [
   "gluteus_medius",
   "piriformis",
   "adductor_longus"
  ],
  "how": "Sit with one shin parallel to the front of your mat, the other leg bent behind you with foot near your opposite hip. Sit tall or fold gently forward.",
  "tip": "Kinder cousin of Pigeon for cranky knees. Switch sides halfway.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Three-Legged Downward Dog",
  "sanskrit": "Eka Pada Adho Mukha Svanasana",
  "level": "Intermediate",
  "hold": "20-30 sec each side",
  "targets": [
   "gluteus_maximus",
   "biceps_femoris",
   "deltoid",
   "latissimus_dorsi"
  ],
  "how": "From Downward Facing Dog, lift one leg up behind you, hips square to the floor, pressing through both hands. Flex the lifted foot.",
  "tip": "Hips square beats leg height. Bend the standing knee if your back arches.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Fallen Triangle",
  "sanskrit": "Patita Tarasana",
  "level": "Intermediate",
  "hold": "20-30 sec each side",
  "targets": [
   "external_oblique",
   "gluteus_medius",
   "deltoid",
   "adductor_longus"
  ],
  "how": "From Side Plank, step the top foot behind you onto the floor and reach the top arm overhead, making one long diagonal line from foot to fingertips.",
  "tip": "Stack your wrist under your shoulder. Drop the bottom knee down while learning.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Side Lunge",
  "sanskrit": "Skandasana",
  "level": "Intermediate",
  "hold": "30-45 sec each side",
  "targets": [
   "adductor_magnus",
   "gluteus_maximus",
   "rectus_femoris",
   "soleus"
  ],
  "how": "Take a wide stance and shift all your weight into one bent leg, sitting your hips back and down while the other leg stays straight, toes up. Hands at heart or on the floor.",
  "tip": "Heel of the bent leg can lift. This one builds serious hip mobility.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Lizard Pose",
  "sanskrit": "Utthan Pristhasana",
  "level": "Intermediate",
  "hold": "45-60 sec each side",
  "targets": [
   "psoas_major",
   "gluteus_maximus",
   "adductor_longus",
   "biceps_femoris"
  ],
  "how": "From a low lunge, walk both hands inside your front foot and lower onto forearms if you can. Back leg long, hips sinking toward the floor.",
  "tip": "Blocks under forearms make this way friendlier. Deep hip opener — breathe.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Frog Pose",
  "sanskrit": "Mandukasana",
  "level": "Intermediate",
  "hold": "1-2 min",
  "targets": [
   "adductor_magnus",
   "adductor_longus",
   "gracilis",
   "gluteus_maximus"
  ],
  "how": "On hands and knees, slide knees wide apart, shins parallel, feet flexed. Lower to forearms and gently rock hips back until you feel the inner thighs.",
  "tip": "Intense groin stretch — pad your knees and never bounce. Back out if anything pinches.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Fish Pose",
  "sanskrit": "Matsyasana",
  "level": "Intermediate",
  "hold": "20-30 sec",
  "targets": [
   "pectoralis_major",
   "rectus_abdominis",
   "sternocleidomastoid"
  ],
  "how": "Lie on your back, slide hands under your hips palms down, press forearms into the floor and lift your chest, letting the crown of your head rest lightly down.",
  "tip": "Your forearms carry the weight, not your neck. Skip if you have neck issues.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Cow Face Pose",
  "sanskrit": "Gomukhasana",
  "level": "Intermediate",
  "hold": "45-60 sec each side",
  "targets": [
   "gluteus_medius",
   "piriformis",
   "triceps_brachii",
   "latissimus_dorsi"
  ],
  "how": "Stack one knee over the other sitting tall, feet out to opposite sides. Reach one arm up and bend it behind your head, other arm behind your back, fingers walking toward each other.",
  "tip": "Use a strap between hands if they don't meet. Hips and shoulders in one pose.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Humble Warrior",
  "sanskrit": "Baddha Virabhadrasana",
  "level": "Intermediate",
  "hold": "20-30 sec each side",
  "targets": [
   "rectus_femoris",
   "gluteus_maximus",
   "pectoralis_major",
   "deltoid"
  ],
  "how": "From Warrior I stance, interlace fingers behind your back, straighten arms, and fold forward inside your front leg, head bowing toward the floor.",
  "tip": "Front knee stays bent and tracking over toes. The bow is the point — humble, remember.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Crow Pose",
  "sanskrit": "Bakasana",
  "level": "Advanced",
  "hold": "10-30 sec",
  "targets": [
   "deltoid",
   "triceps_brachii",
   "rectus_abdominis",
   "serratus_anterior"
  ],
  "how": "Squat down, hands flat shoulder-width, elbows bent like a shelf. Knees nestle high on your upper arms, lean forward slowly until feet float off the floor, gaze ahead not down.",
  "tip": "Put a pillow in front of your face the first week. Everyone faceplants learning crow.",
  "src": "",
  "flag": true
 },
 {
  "name": "Wheel Pose",
  "sanskrit": "Urdhva Dhanurasana",
  "level": "Advanced",
  "hold": "15-30 sec",
  "targets": [
   "erector_spinae",
   "deltoid",
   "gluteus_maximus",
   "rectus_femoris"
  ],
  "how": "Lie on your back, hands by your ears fingers pointing to shoulders, feet flat. Press through hands and feet to lift into a full backbend, arms and legs straightening, chest pushing through.",
  "tip": "Bridge and Camel first for a few weeks. Wrists and shoulders need the prep.",
  "src": "NIH/NCCIH",
  "flag": true
 },
 {
  "name": "King Pigeon Pose",
  "sanskrit": "Eka Pada Rajakapotasana II",
  "level": "Advanced",
  "hold": "30 sec/side",
  "targets": [
   "rectus_femoris",
   "gluteus_maximus",
   "pectoralis_major",
   "erector_spinae"
  ],
  "how": "From Pigeon, bend the back knee and reach back with both hands to catch the foot, lifting chest into a backbend, foot drawing toward your head.",
  "tip": "Hip flexor + quad + chest all maxed. A strap around the foot bridges the gap.",
  "src": "",
  "flag": true
 },
 {
  "name": "Compass Pose",
  "sanskrit": "Parivrtta Surya Yantrasana",
  "level": "Advanced",
  "hold": "20-30 sec/side",
  "targets": [
   "biceps_femoris",
   "adductor_longus",
   "external_oblique",
   "deltoid"
  ],
  "how": "Seated, one leg bent with foot flat, other leg lifted. Duck your shoulder under the lifted leg, grab the foot with the opposite hand and straighten the leg up beside your head.",
  "tip": "Hamstring flexibility is the whole game here. Bend the top knee until it isn't.",
  "src": "",
  "flag": true
 },
 {
  "name": "Firefly Pose",
  "sanskrit": "Tittibhasana",
  "level": "Advanced",
  "hold": "10-20 sec",
  "targets": [
   "triceps_brachii",
   "rectus_abdominis",
   "adductor_longus",
   "biceps_femoris"
  ],
  "how": "Squat with feet wide, hands planted behind your heels. Sit back onto your upper arms, then straighten both legs out in front of you, feet flexed, balancing on hands.",
  "tip": "Crow's harder cousin. Blocks under your hands buy you clearance.",
  "src": "",
  "flag": true
 },
 {
  "name": "Eight-Angle Pose",
  "sanskrit": "Astavakrasana",
  "level": "Advanced",
  "hold": "10-20 sec/side",
  "targets": [
   "triceps_brachii",
   "rectus_abdominis",
   "adductor_longus",
   "deltoid"
  ],
  "how": "Hook one leg high over your shoulder, hands planted, lift your seat, cross ankles. Bend elbows like chaturanga and extend both legs out to the side.",
  "tip": "Looks impossible, mostly leverage. If you can crow, you can learn this.",
  "src": "",
  "flag": true
 },
 {
  "name": "Standing Split",
  "sanskrit": "Urdhva Prasarita Eka Padasana",
  "level": "Advanced",
  "hold": "20-30 sec/side",
  "targets": [
   "biceps_femoris",
   "gluteus_maximus",
   "gastrocnemius"
  ],
  "how": "From a forward fold, shift weight into one leg and lift the other straight up behind you, hands on floor or holding the standing ankle, hips squared down.",
  "tip": "Wall behind you for balance. The standing leg hamstring does the real work.",
  "src": "",
  "flag": true
 },
 {
  "name": "Supported Headstand",
  "sanskrit": "Salamba Sirsasana",
  "level": "Advanced",
  "hold": "30-60 sec",
  "targets": [
   "deltoid",
   "trapezius",
   "rectus_abdominis",
   "gluteus_maximus"
  ],
  "how": "Interlace fingers, forearms down, crown of head in the basket of your hands. Walk feet in, lift hips, then float legs up one at a time against a wall. Most weight stays in forearms, not neck.",
  "tip": "Wall first, always. Any neck pain = come down immediately, no exceptions.",
  "src": "NIH/NCCIH",
  "flag": true
 },
 {
  "name": "Forearm Stand",
  "sanskrit": "Pincha Mayurasana",
  "level": "Advanced",
  "hold": "15-30 sec",
  "targets": [
   "deltoid",
   "trapezius",
   "rectus_abdominis",
   "gluteus_maximus"
  ],
  "how": "From Dolphin against a wall, walk feet in and kick one leg up to the wall, then the other. Press forearms down hard, ribs in, glutes squeezed, find the balance point.",
  "tip": "Dolphin holds for a month first. Shoulder strength is the entry ticket.",
  "src": "NIH/NCCIH",
  "flag": true
 },
 {
  "name": "Handstand Prep",
  "sanskrit": "Adho Mukha Vrksasana",
  "level": "Advanced",
  "hold": "20-40 sec",
  "targets": [
   "deltoid",
   "triceps_brachii",
   "serratus_anterior",
   "rectus_abdominis"
  ],
  "how": "Hands on floor near a wall, walk feet up the wall into an L shape, hips over shoulders. Practice shifting weight and lifting one foot off the wall at a time.",
  "tip": "Wall L-holds build the strength safely. Kick-ups come later — wrists warm up first.",
  "src": "NIH/NCCIH",
  "flag": true
 },
 {
  "name": "Lotus Pose",
  "sanskrit": "Padmasana",
  "level": "Advanced",
  "hold": "1-3 min",
  "targets": [
   "adductor_longus",
   "gluteus_medius",
   "gluteus_maximus"
  ],
  "how": "Seated, place each foot on the opposite thigh, soles up, knees dropping toward the floor. Spine tall, hands resting on knees. Only go here if hips rotate freely.",
  "tip": "Never force lotus — knees pay for tight hips. Half lotus or cross-legged is fine forever.",
  "src": "NIH/NCCIH",
  "flag": true
 },
 {
  "name": "Hero Pose",
  "sanskrit": "Virasana",
  "level": "Beginner",
  "hold": "30-60 sec",
  "targets": [
   "rectus_femoris",
   "tibialis_anterior"
  ],
  "how": "Kneel with knees together and feet slightly wider than your hips, then sit back between your heels. Sit on a block or pillow if your knees or ankles complain. Spine tall, hands on thighs.",
  "tip": "Great quad and ankle stretch. Knee pain means come out — no exceptions.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Thunderbolt Pose",
  "sanskrit": "Vajrasana",
  "level": "Beginner",
  "hold": "1-3 min",
  "targets": [
   "rectus_femoris",
   "gastrocnemius"
  ],
  "how": "Kneel and sit back onto your heels, tops of the feet flat on the floor, spine tall, hands resting on your thighs. Breathe slowly.",
  "tip": "The classic after-meal sitting pose. A pillow between calves and thighs makes it friendly.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Supine Bound Angle",
  "sanskrit": "Supta Baddha Konasana",
  "level": "Beginner",
  "hold": "2-5 min",
  "targets": [
   "adductor_longus",
   "adductor_magnus",
   "iliacus"
  ],
  "how": "Lie on your back, soles of the feet together, knees falling open. Support your knees with pillows so your hips can fully relax. Arms rest out to the sides.",
  "tip": "Pure restoration. If your groin pulls, raise the knee supports higher.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Seated Twist",
  "sanskrit": "Bharadvajasana",
  "level": "Beginner",
  "hold": "30 sec per side",
  "targets": [
   "external_oblique",
   "erector_spinae"
  ],
  "how": "Sit with legs to one side or crossed, spine tall. Place one hand behind you and the other on your knee, then gently twist toward the back hand. Breathe into the twist.",
  "tip": "Twist from the ribs, not by cranking your neck around.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Head-to-Knee Pose",
  "sanskrit": "Janu Sirsasana",
  "level": "Beginner",
  "hold": "30-60 sec per side",
  "targets": [
   "biceps_femoris",
   "erector_spinae"
  ],
  "how": "Sit with one leg straight and the other foot against its inner thigh. Hinge forward from the hips over the straight leg with a long spine, reaching toward your foot.",
  "tip": "Flat back first, depth second. A strap around the foot helps.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Wide-Leg Seated Fold",
  "sanskrit": "Upavistha Konasana",
  "level": "Beginner",
  "hold": "1-2 min",
  "targets": [
   "adductor_magnus",
   "biceps_femoris"
  ],
  "how": "Sit with legs wide apart, toes pointing up, and walk your hands forward between your legs, hinging from the hips with a long spine.",
  "tip": "Sit on a folded blanket if your lower back rounds right away.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Crocodile Pose",
  "sanskrit": "Makarasana",
  "level": "Beginner",
  "hold": "2-5 min",
  "targets": [
   "erector_spinae",
   "gluteus_maximus"
  ],
  "how": "Lie face down with legs apart, heels falling in, forehead resting on stacked hands. Let your whole back soften with each exhale.",
  "tip": "One of the best lower-back decompressors there is. Just lie there and breathe.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Forearm Plank",
  "sanskrit": "Phalakasana (forearm)",
  "level": "Beginner",
  "hold": "20-40 sec",
  "targets": [
   "rectus_abdominis",
   "transversus_abdominis",
   "deltoid"
  ],
  "how": "Forearms on the floor, elbows under shoulders, body in one straight line from head to heels. Squeeze glutes and brace your core like you are about to be poked in the stomach.",
  "tip": "Drop knees to the floor to make it easier — same core work, kinder shoulders.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Upward Facing Dog",
  "sanskrit": "Urdhva Mukha Svanasana",
  "level": "Beginner",
  "hold": "15-30 sec",
  "targets": [
   "pectoralis_major",
   "rectus_abdominis",
   "triceps_brachii"
  ],
  "how": "Lie face down, hands under shoulders, press up straightening your arms and lifting your thighs off the floor, tops of feet pressing down. Chest forward, shoulders away from ears.",
  "tip": "Too much on the lower back? Cobra pose is the gentler cousin.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Supine Pigeon",
  "sanskrit": "Supta Kapotasana",
  "level": "Beginner",
  "hold": "1-2 min per side",
  "targets": [
   "piriformis",
   "gluteus_maximus"
  ],
  "how": "Lie on your back, cross one ankle over the opposite thigh, and gently pull that thigh toward your chest until you feel the outer hip stretch.",
  "tip": "Figure-four lying down. Keep your head and shoulders relaxed on the floor.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Revolved Chair Pose",
  "sanskrit": "Parivrtta Utkatasana",
  "level": "Intermediate",
  "hold": "20-30 sec per side",
  "targets": [
   "rectus_femoris",
   "external_oblique",
   "gluteus_maximus"
  ],
  "how": "From chair pose with palms together at your chest, twist and hook your elbow outside the opposite knee. Keep knees level and spine long.",
  "tip": "Heels can lift slightly. The twist comes from your ribs, not your arms pushing.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Chaturanga",
  "sanskrit": "Chaturanga Dandasana",
  "level": "Intermediate",
  "hold": "5-10 sec",
  "targets": [
   "pectoralis_major",
   "triceps_brachii",
   "rectus_abdominis"
  ],
  "how": "From plank, shift forward onto your toes and lower halfway down with elbows hugging your ribs, body in one straight line. Hold, then press back up or lower all the way down.",
  "tip": "Halfway only — elbows at rib height. Knees down version builds the same strength safely.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Half Frog Pose",
  "sanskrit": "Ardha Bhekasana",
  "level": "Intermediate",
  "hold": "30-60 sec per side",
  "targets": [
   "rectus_femoris",
   "iliacus"
  ],
  "how": "Lie face down, bend one knee and reach back to hold the foot, gently drawing heel toward glute. Keep hips level and forehead resting on your other hand.",
  "tip": "Intense quad stretch. Use a strap if you cannot reach the foot.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Revolved Head-to-Knee",
  "sanskrit": "Parivrtta Janu Sirsasana",
  "level": "Intermediate",
  "hold": "30 sec per side",
  "targets": [
   "external_oblique",
   "quadratus_lumborum",
   "biceps_femoris"
  ],
  "how": "Sit with one leg straight and the other foot to its inner thigh. Reach the same-side arm overhead and lean over the straight leg, opening your chest toward the ceiling.",
  "tip": "Think side bend plus twist. The top shoulder rolls back, not down.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Seated Side Bend",
  "sanskrit": "Parsva Upavistha Konasana",
  "level": "Intermediate",
  "hold": "30 sec per side",
  "targets": [
   "quadratus_lumborum",
   "latissimus_dorsi"
  ],
  "how": "Sit with legs wide, reach one arm overhead and lean toward the opposite foot, keeping both sitting bones grounded.",
  "tip": "Lengthen first, then lean. You should feel the whole side body open.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Dolphin Push-Ups",
  "sanskrit": "Ardha Pincha Mayurasana flow",
  "level": "Intermediate",
  "hold": "5-8 reps",
  "targets": [
   "deltoid",
   "triceps_brachii",
   "serratus_anterior"
  ],
  "how": "From dolphin pose on forearms, shift forward until your chin passes your hands, then push back. Move slow and controlled.",
  "tip": "Builds the shoulder strength for forearm stand without being upside down.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Extended Hand-to-Big-Toe",
  "sanskrit": "Utthita Hasta Padangusthasana",
  "level": "Intermediate",
  "hold": "20-30 sec per side",
  "targets": [
   "rectus_femoris",
   "gluteus_medius",
   "biceps_femoris"
  ],
  "how": "Stand tall, lift one knee and hold the big toe (or shin, or use a strap), then slowly extend the leg forward as far as balance allows. Standing leg strong, spine tall.",
  "tip": "Bent knee version is still the real pose. Wall nearby = smart, not cheating.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Standing Figure-Four",
  "sanskrit": "Eka Pada Utkatasana",
  "level": "Intermediate",
  "hold": "20-30 sec per side",
  "targets": [
   "piriformis",
   "gluteus_maximus",
   "rectus_femoris"
  ],
  "how": "Stand on one leg, cross the other ankle over the thigh, and sit back like a chair. Hands at chest or reaching forward.",
  "tip": "Balance plus hip opener. Hold a wall until the wobble settles.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Shoulderstand",
  "sanskrit": "Sarvangasana",
  "level": "Advanced",
  "hold": "1-3 min",
  "targets": [
   "trapezius",
   "deltoid",
   "rectus_abdominis"
  ],
  "how": "Lie on your back, lift legs and hips overhead supporting your lower back with your hands, elbows tucked in, body stacked over shoulders — weight on shoulders and upper arms, never the neck. Blankets under shoulders help.",
  "tip": "Skip entirely with neck issues, glaucoma, or high blood pressure. Legs up the wall gives most of the benefit safely.",
  "src": "NIH/NCCIH",
  "flag": true
 },
 {
  "name": "Plow Pose",
  "sanskrit": "Halasana",
  "level": "Advanced",
  "hold": "30-60 sec",
  "targets": [
   "erector_spinae",
   "biceps_femoris",
   "trapezius"
  ],
  "how": "From shoulderstand, lower your feet overhead toward the floor behind you, legs straight, hands supporting your back or reaching toward your feet. Breathe slow.",
  "tip": "Same neck warnings as shoulderstand. Feet do not need to touch the floor.",
  "src": "NIH/NCCIH",
  "flag": true
 },
 {
  "name": "Wind-Relieving Pose",
  "sanskrit": "Pawanmuktasana",
  "level": "Beginner",
  "hold": "30-60 sec",
  "targets": [
   "erector_spinae",
   "gluteus_maximus"
  ],
  "how": "Lie on your back and hug both knees into your chest, rocking gently side to side if that feels good. Keep your head and shoulders relaxed on the floor.",
  "tip": "The name is honest lol. Great for a stiff lower back first thing in the morning.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Supported Bridge",
  "sanskrit": "Setu Bandha Sarvangasana (supported)",
  "level": "Beginner",
  "hold": "2-5 min",
  "targets": [
   "gluteus_maximus",
   "erector_spinae"
  ],
  "how": "Lie on your back with knees bent, lift your hips and slide a block or firm pillow under your sacrum. Arms rest by your sides, palms up. Let your weight melt into the support.",
  "tip": "All the chest-opening of bridge with zero effort. Perfect before bed.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Melting Heart Pose",
  "sanskrit": "Anahatasana",
  "level": "Beginner",
  "hold": "1-3 min",
  "targets": [
   "latissimus_dorsi",
   "pectoralis_major",
   "triceps_brachii"
  ],
  "how": "From all fours, walk your hands forward and let your chest melt toward the floor, hips staying over knees, forehead down or chin resting.",
  "tip": "Puppy pose deeper. Shoulders and upper back will thank you.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Seal Pose",
  "sanskrit": "Salamba Bhujangasana (yin)",
  "level": "Beginner",
  "hold": "1-3 min",
  "targets": [
   "rectus_abdominis",
   "erector_spinae"
  ],
  "how": "Lie face down and prop up on straight arms slightly wider than shoulders, legs relaxed and apart. Let your lower back sink into a gentle backbend.",
  "tip": "Yin version of cobra. Come down to sphinx on forearms if it is too much.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Reverse Tabletop",
  "sanskrit": "Ardha Purvottanasana",
  "level": "Beginner",
  "hold": "20-30 sec",
  "targets": [
   "gluteus_maximus",
   "triceps_brachii",
   "deltoid"
  ],
  "how": "Sit with knees bent, feet flat, hands behind you fingers pointing forward. Press through hands and feet to lift hips until thighs are parallel to the floor, chest open.",
  "tip": "Counterpose for all-day sitting. Keep your neck neutral, gaze up.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Half Boat Pose",
  "sanskrit": "Ardha Navasana",
  "level": "Intermediate",
  "hold": "15-30 sec",
  "targets": [
   "rectus_abdominis",
   "iliacus"
  ],
  "how": "From boat pose, lower your back and legs halfway toward the floor, arms reaching forward, lower back pressed down. Hold and breathe.",
  "tip": "If your back arches off the floor, bend knees or come higher.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Bound Side Angle",
  "sanskrit": "Baddha Parsvakonasana",
  "level": "Intermediate",
  "hold": "20-30 sec per side",
  "targets": [
   "rectus_femoris",
   "pectoralis_major",
   "external_oblique"
  ],
  "how": "From extended side angle, wrap your bottom arm under the front thigh and top arm behind your back to clasp hands. Chest rotates open toward the ceiling.",
  "tip": "Strap between hands if they do not meet. Legs stay strong the whole time.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Sugarcane Pose",
  "sanskrit": "Ardha Chandra Chapasana",
  "level": "Intermediate",
  "hold": "15-30 sec per side",
  "targets": [
   "gluteus_medius",
   "rectus_femoris",
   "biceps_femoris"
  ],
  "how": "From half moon, bend your lifted knee and reach back to hold the foot, kicking into your hand to open the chest and front of the thigh.",
  "tip": "Half moon plus a bow. Wall behind you makes learning it way easier.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Sleeping Swan",
  "sanskrit": "Eka Pada Rajakapotasana (yin)",
  "level": "Intermediate",
  "hold": "2-3 min per side",
  "targets": [
   "piriformis",
   "gluteus_maximus"
  ],
  "how": "From all fours, bring one shin forward across the mat and extend the other leg back, then fold forward over the front leg, resting on forearms or forehead.",
  "tip": "Yin pigeon — long hold, deep hip release. Pad the front knee.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Dragon Pose",
  "sanskrit": "Anjaneyasana (yin)",
  "level": "Intermediate",
  "hold": "2-3 min per side",
  "targets": [
   "iliacus",
   "psoas_major",
   "rectus_femoris"
  ],
  "how": "Low lunge with the back knee down, hands inside the front foot, hips sinking forward and down. Stay and breathe into the front of the back hip.",
  "tip": "The hip-flexor opener for desk bodies. Padding under the back knee.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Shoelace Pose",
  "sanskrit": "Gomukhasana (legs)",
  "level": "Intermediate",
  "hold": "1-2 min per side",
  "targets": [
   "gluteus_medius",
   "piriformis",
   "adductor_longus"
  ],
  "how": "Sit and stack your knees one on top of the other, feet out to opposite sides. Sit tall, or fold forward if hips allow.",
  "tip": "Intense outer-hip stretch. Sit on a block if knees hover high.",
  "src": "NIH/NCCIH"
 },
 {
  "name": "Reclined Hero Pose",
  "sanskrit": "Supta Virasana",
  "level": "Advanced",
  "hold": "30-60 sec",
  "targets": [
   "rectus_femoris",
   "tibialis_anterior"
  ],
  "how": "From hero pose sitting between your heels, walk your hands back and lower onto forearms, then your back if knees and lower back allow. Come up the same way.",
  "tip": "Knees or lower back say no? Listen immediately. Block under your back makes it doable.",
  "src": "NIH/NCCIH",
  "flag": true
 }
];
