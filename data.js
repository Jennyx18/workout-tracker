// Workout Plan Data
const workoutPlan = {
  warmup: {
    name: "Dynamic Warm-Up",
    duration: "5-10 minutes",
    sections: [
      {
        name: "Dynamic Warm-Up",
        exercises: [
          {
            name: "Arm Circles",
            reps: "10 forward, 10 backward",
            instructions: "Stand with arms extended to sides. Make circles, gradually increasing size."
          },
          {
            name: "Cat-Cow Stretches",
            reps: "10 reps",
            instructions: "On all fours, alternate between arching back up (cat) and dropping belly down (cow)."
          },
          {
            name: "Hip Circles",
            reps: "10 each direction",
            instructions: "Hands on hips, make large circles with your hips."
          },
          {
            name: "Bodyweight Squats",
            reps: "15 reps",
            instructions: "Slow and controlled, focus on form and depth."
          },
          {
            name: "Leg Swings",
            reps: "10 each leg",
            instructions: "Hold onto something for balance. Swing leg forward and back."
          },
          {
            name: "Shoulder Rolls",
            reps: "10 forward, 10 backward",
            instructions: "Roll shoulders in smooth circles, relaxing tension."
          }
        ]
      },
      {
        name: "Glute Activation (Before Lower Body Days)",
        exercises: [
          {
            name: "Glute Bridges",
            reps: "15 reps",
            instructions: "Hold squeeze at top for 2 seconds. Focus on glute contraction."
          },
          {
            name: "Clamshells",
            reps: "15 each side",
            instructions: "Lie on side with knees bent. Keep feet together, open top knee like a clamshell."
          },
          {
            name: "Fire Hydrants",
            reps: "12 each side",
            instructions: "On all fours, lift knee out to the side while keeping 90-degree bend."
          },
          {
            name: "Banded Lateral Walks",
            reps: "10 steps each direction",
            instructions: "Band around thighs, slight squat position, step sideways maintaining tension."
          }
        ]
      }
    ]
  },
  days: [
    {
      name: "Lower Body (Glute Focus)",
      title: "Day 1: Lower Body (Glute Focus)",
      sections: [
        {
          name: "Main Exercises",
          exercises: [
            {
              id: "hip-thrust",
              name: "Dumbbell Hip Thrusts",
              sets: 4,
              reps: "12-15",
              startWeight: "20-30 lbs",
              rest: "90 seconds",
              instructions: [
                "Sit with upper back against bench, feet flat on floor",
                "Place dumbbell on hip crease, hold securely",
                "Drive through heels, lifting hips until body forms straight line",
                "Squeeze glutes hard at the top for 1-2 seconds",
                "Lower with control, don't just drop"
              ],
              tip: "Squeeze glutes HARD at top - this is the money move!"
            },
            {
              id: "bulgarian-split-squat",
              name: "Dumbbell Bulgarian Split Squats",
              sets: 3,
              reps: "10-12 per leg",
              startWeight: "10-15 lbs each",
              rest: "60 seconds",
              instructions: [
                "Stand about 2 feet in front of bench, place rear foot on bench",
                "Hold dumbbells at sides",
                "Lower until front thigh is parallel to floor",
                "Keep front knee tracking over toes",
                "Drive through front heel to stand"
              ],
              tip: "Keep torso upright - don't lean too far forward"
            },
            {
              id: "romanian-deadlift",
              name: "Dumbbell Romanian Deadlifts",
              sets: 3,
              reps: "12",
              startWeight: "15-25 lbs each",
              rest: "60 seconds",
              instructions: [
                "Hold dumbbells in front of thighs, slight knee bend",
                "Hinge at hips, pushing butt back",
                "Lower dumbbells along legs until you feel hamstring stretch",
                "Keep back flat, core braced throughout",
                "Squeeze glutes to return to standing"
              ],
              tip: "Think about pushing your butt to the wall behind you"
            },
            {
              id: "goblet-sumo-squat",
              name: "Goblet Sumo Squats",
              sets: 3,
              reps: "15",
              startWeight: "20-30 lbs",
              rest: "60 seconds",
              instructions: [
                "Wide stance, toes pointed out at 45 degrees",
                "Hold single dumbbell at chest like a goblet",
                "Squat down, keeping knees tracking over toes",
                "Go as deep as comfortable",
                "Squeeze inner thighs and glutes to stand"
              ],
              tip: "This hits inner thighs and glutes differently than regular squats"
            },
            {
              id: "single-leg-glute-bridge",
              name: "Single-Leg Glute Bridges",
              sets: 3,
              reps: "12 per leg",
              startWeight: "Bodyweight",
              rest: "45 seconds",
              instructions: [
                "Lie on back, one foot flat on floor, other leg extended or bent",
                "Drive through heel to lift hips",
                "Squeeze glute at top, hold briefly",
                "Lower with control",
                "Complete all reps on one side before switching"
              ],
              tip: "Keep hips level - don't let them rotate"
            },
            {
              id: "band-kickback",
              name: "Resistance Band Kickbacks",
              sets: 3,
              reps: "15 per leg",
              startWeight: "Band",
              rest: "30 seconds",
              instructions: [
                "Loop band around ankles or attach to anchor point",
                "Stand on one leg, holding something for balance",
                "Kick working leg straight back",
                "Squeeze glute at top of movement",
                "Control the return, don't let band snap back"
              ],
              tip: "Keep core tight and avoid arching lower back"
            }
          ]
        },
        {
          name: "Finisher",
          exercises: [
            {
              id: "walking-lunge-finisher",
              name: "Walking Lunges",
              sets: 3,
              reps: "20 steps",
              startWeight: "Bodyweight",
              rest: "60 seconds",
              instructions: [
                "Take a big step forward, lowering back knee toward ground",
                "Front knee stays over ankle, not past toes",
                "Push through front heel to step forward into next lunge",
                "Keep torso upright throughout",
                "Alternate legs with each step"
              ],
              tip: "Long steps = more glute activation!"
            }
          ]
        }
      ]
    },
    {
      name: "Upper Body + Posture",
      title: "Day 2: Upper Body + Posture Correction",
      sections: [
        {
          name: "Posture-Specific Exercises (Do First!)",
          exercises: [
            {
              id: "wall-angels",
              name: "Wall Angels",
              sets: 3,
              reps: "12",
              startWeight: "Bodyweight",
              rest: "30 seconds",
              instructions: [
                "Stand with back flat against wall",
                "Arms in 'goalpost' position against wall",
                "Slowly slide arms up overhead, keeping contact with wall",
                "Lower back to starting position",
                "Keep lower back pressed to wall throughout"
              ],
              tip: "If you can't keep contact with wall, that's okay - work toward it"
            },
            {
              id: "reverse-fly",
              name: "Dumbbell Reverse Flyes",
              sets: 4,
              reps: "15",
              startWeight: "5-10 lbs each",
              rest: "45 seconds",
              instructions: [
                "Hinge forward at hips, dumbbells hanging below",
                "Slight bend in elbows, maintain throughout",
                "Raise arms out to sides, squeezing shoulder blades",
                "Control the movement - no swinging",
                "Lower slowly to starting position"
              ],
              tip: "Light weight, high reps - feel the burn in upper back"
            },
            {
              id: "band-pull-apart",
              name: "Band Pull-Aparts",
              sets: 3,
              reps: "20",
              startWeight: "Band",
              rest: "30 seconds",
              instructions: [
                "Hold band with both hands at shoulder height, arms extended",
                "Pull band apart by squeezing shoulder blades together",
                "Keep arms straight throughout",
                "Pause at end position, squeeze shoulder blades",
                "Return with control"
              ],
              tip: "Focus on squeezing shoulder blades, not just pulling with arms"
            },
            {
              id: "w-raises",
              name: "Standing W-Raises with Band",
              sets: 3,
              reps: "12",
              startWeight: "Band",
              rest: "45 seconds",
              instructions: [
                "Hold band in front, palms facing up",
                "Pull band apart while raising arms to form a W shape",
                "Elbows at 90 degrees, thumbs pointing back",
                "Squeeze upper back muscles",
                "Lower with control"
              ],
              tip: "Great for rotator cuff and posture muscles"
            }
          ]
        },
        {
          name: "Main Upper Body Exercises",
          exercises: [
            {
              id: "dumbbell-row",
              name: "Dumbbell Rows",
              sets: 3,
              reps: "12 per arm",
              startWeight: "15-20 lbs",
              rest: "60 seconds",
              instructions: [
                "Place one hand and knee on bench for support",
                "Back flat and parallel to floor",
                "Row dumbbell to hip, not to chest",
                "Squeeze back at top of movement",
                "Lower with control, full arm extension"
              ],
              tip: "Imagine pulling your elbow to your back pocket"
            },
            {
              id: "pullover-or-row",
              name: "Dumbbell Pullovers OR Bent-Over Rows",
              sets: 3,
              reps: "10-12",
              startWeight: "15-20 lbs",
              rest: "60 seconds",
              instructions: [
                "Pullovers: Lie on bench, hold dumbbell over chest, lower behind head",
                "Bent-Over Rows: Hinge at hips, pull dumbbells to ribcage",
                "Either variation works - choose based on preference",
                "Focus on controlled movement throughout",
                "Squeeze back muscles at contraction point"
              ],
              tip: "Choose based on what equipment is available and what feels better"
            },
            {
              id: "chest-press",
              name: "Dumbbell Chest Press",
              sets: 3,
              reps: "12",
              startWeight: "15-20 lbs each",
              rest: "60 seconds",
              instructions: [
                "Lie on bench, dumbbells at chest level",
                "Feet flat on floor, slight arch in lower back",
                "Press dumbbells up, bringing them slightly together at top",
                "Lower with control until upper arms are parallel to floor",
                "Keep shoulder blades squeezed together throughout"
              ],
              tip: "Imagine pushing the ceiling away from you"
            },
            {
              id: "lateral-raise",
              name: "Lateral Raises",
              sets: 3,
              reps: "12",
              startWeight: "5-10 lbs each",
              rest: "45 seconds",
              instructions: [
                "Stand with dumbbells at sides",
                "Slight bend in elbows, maintain throughout",
                "Raise arms out to sides until parallel to floor",
                "Lead with elbows, not hands",
                "Lower with control"
              ],
              tip: "Go light - form matters more than weight here"
            }
          ]
        },
        {
          name: "Neck-Specific Exercise",
          exercises: [
            {
              id: "chin-tucks",
              name: "Chin Tucks",
              sets: 3,
              reps: "15",
              startWeight: "Bodyweight",
              rest: "30 seconds",
              instructions: [
                "Sit or stand tall with good posture",
                "Pull chin straight back (like making a double chin)",
                "Keep eyes looking forward, don't tilt head",
                "Hold for 2-3 seconds",
                "Release and repeat"
              ],
              tip: "This strengthens deep neck muscles that support good posture"
            }
          ]
        }
      ]
    },
    {
      name: "Lower Body (Glute + Hamstring)",
      title: "Day 3: Lower Body (Glute + Hamstring Focus)",
      sections: [
        {
          name: "Main Exercises",
          exercises: [
            {
              id: "goblet-squat",
              name: "Goblet Squats",
              sets: 4,
              reps: "10-12",
              startWeight: "25-35 lbs",
              rest: "90 seconds",
              instructions: [
                "Hold dumbbell vertically at chest, elbows pointing down",
                "Feet shoulder-width apart, toes slightly out",
                "Sit back and down, keeping chest up",
                "Go as deep as mobility allows (aim for thighs parallel or below)",
                "Drive through whole foot to stand"
              ],
              tip: "Keep your chest proud - imagine showing off a logo on your shirt"
            },
            {
              id: "bstance-hip-thrust",
              name: "Hip Thrusts (B-Stance or Single-Leg)",
              sets: 4,
              reps: "12-15",
              startWeight: "15-25 lbs",
              rest: "90 seconds",
              instructions: [
                "B-Stance: One foot flat, other foot on heel for support",
                "Single-Leg: Keep non-working leg extended or bent",
                "Drive through working leg heel",
                "Squeeze glute hard at top",
                "Lower with control"
              ],
              tip: "B-stance is a great progression toward single-leg"
            },
            {
              id: "step-up",
              name: "Dumbbell Step-Ups",
              sets: 3,
              reps: "12 per leg",
              startWeight: "10-15 lbs each",
              rest: "60 seconds",
              instructions: [
                "Hold dumbbells at sides, face a sturdy bench or step",
                "Place one foot fully on the step",
                "Drive through heel to step up, bringing other leg up",
                "Step down with control",
                "Complete all reps on one leg before switching"
              ],
              tip: "Don't push off the back foot - make the working leg do the work"
            },
            {
              id: "single-leg-rdl",
              name: "Single-Leg Dumbbell Romanian Deadlifts",
              sets: 3,
              reps: "12 per leg",
              startWeight: "10-15 lbs",
              rest: "45 seconds",
              instructions: [
                "Hold dumbbell in opposite hand from working leg",
                "Stand on one leg, slight knee bend",
                "Hinge forward, extending free leg behind for balance",
                "Keep hips square (don't rotate)",
                "Return to standing by squeezing glute"
              ],
              tip: "Use a wall or rack for balance when learning"
            },
            {
              id: "reverse-lunge",
              name: "Dumbbell Reverse Lunges",
              sets: 3,
              reps: "12 per leg",
              startWeight: "10-15 lbs each",
              rest: "60 seconds",
              instructions: [
                "Hold dumbbells at sides",
                "Step backward into lunge position",
                "Lower back knee toward floor",
                "Push through front heel to return",
                "Alternate legs or complete all reps on one side"
              ],
              tip: "Reverse lunges are easier on knees than forward lunges"
            },
            {
              id: "banded-glute-bridge",
              name: "Banded Glute Bridges",
              sets: 3,
              reps: "20",
              startWeight: "Band",
              rest: "45 seconds",
              instructions: [
                "Loop band around thighs just above knees",
                "Lie on back, feet flat on floor",
                "Push knees out against band throughout",
                "Drive hips up, squeeze glutes at top",
                "Lower with control"
              ],
              tip: "The band adds abduction work to target outer glutes"
            }
          ]
        },
        {
          name: "Finisher",
          exercises: [
            {
              id: "glute-kickback-finisher",
              name: "Glute Kickbacks",
              sets: 3,
              reps: "20 per leg",
              startWeight: "Bodyweight",
              rest: "45 seconds",
              instructions: [
                "On all fours, hands under shoulders, knees under hips",
                "Keeping knee bent at 90 degrees, lift one leg",
                "Press foot toward ceiling, squeeze glute at top",
                "Lower with control, don't touch knee to floor",
                "Complete all reps on one side before switching"
              ],
              tip: "Focus on the squeeze at the top - don't just swing the leg"
            }
          ]
        }
      ]
    },
    {
      name: "Core + Full Body Toning",
      title: "Day 4: Core + Full Body Toning",
      sections: [
        {
          name: "Core Circuit (Complete 3 Rounds)",
          isCircuit: true,
          circuitRest: "90 seconds between rounds",
          exercises: [
            {
              id: "v-ups",
              name: "V-Ups",
              sets: 1,
              reps: "12",
              startWeight: "Bodyweight",
              rest: "0 seconds",
              instructions: [
                "Lie flat on back, arms extended overhead",
                "Simultaneously lift legs and torso",
                "Reach hands toward feet, forming a V shape",
                "Lower with control",
                "Keep legs as straight as possible"
              ],
              tip: "Modify by bending knees if needed"
            },
            {
              id: "russian-twist",
              name: "Russian Twists",
              sets: 1,
              reps: "20 (10 per side)",
              startWeight: "10-15 lbs",
              rest: "0 seconds",
              instructions: [
                "Sit with knees bent, lean back slightly",
                "Hold weight at chest or extend arms",
                "Rotate torso to touch weight to floor on each side",
                "Keep core tight and back straight",
                "Control the rotation - don't use momentum"
              ],
              tip: "Lift feet off floor for extra challenge"
            },
            {
              id: "hip-dips",
              name: "Hip Dips (Side Plank Dips)",
              sets: 1,
              reps: "12 per side",
              startWeight: "Bodyweight",
              rest: "0 seconds",
              instructions: [
                "Get into side plank position on forearm",
                "Drop hip toward floor",
                "Lift hip back up, squeezing obliques",
                "Keep body in straight line at top",
                "Complete all reps on one side, then switch"
              ],
              tip: "Can do from knees to modify"
            },
            {
              id: "knee-tucks",
              name: "Knee Tucks",
              sets: 1,
              reps: "15",
              startWeight: "Bodyweight",
              rest: "0 seconds",
              instructions: [
                "Start in plank position",
                "Pull both knees toward chest in a jump",
                "Extend legs back to plank",
                "Keep core tight throughout",
                "Alternative: do slow alternating knee drives"
              ],
              tip: "Can do seated knee tucks as a modification"
            },
            {
              id: "leg-raises",
              name: "Modified Leg Raises",
              sets: 1,
              reps: "10-15",
              startWeight: "Bodyweight",
              rest: "0 seconds",
              instructions: [
                "Lie on back, hands under lower back for support",
                "Lift legs toward ceiling, keeping them straight",
                "Lower slowly, stopping before back arches",
                "Keep lower back pressed into hands/floor",
                "Bend knees to modify"
              ],
              tip: "The lower you go, the harder it is - find your range"
            }
          ]
        },
        {
          name: "Toning Exercises",
          exercises: [
            {
              id: "thruster",
              name: "Dumbbell Thrusters",
              sets: 3,
              reps: "12",
              startWeight: "10-15 lbs each",
              rest: "60 seconds",
              instructions: [
                "Hold dumbbells at shoulders, feet shoulder-width apart",
                "Squat down to parallel or below",
                "Drive up explosively, pressing dumbbells overhead",
                "Lower dumbbells to shoulders as you descend into next squat",
                "Keep core tight throughout"
              ],
              tip: "Use leg drive to help the press - it's a full-body move"
            },
            {
              id: "db-swing",
              name: "Dumbbell Swings",
              sets: 3,
              reps: "15",
              startWeight: "20-30 lbs",
              rest: "60 seconds",
              instructions: [
                "Hold single dumbbell with both hands",
                "Hinge at hips, swinging weight between legs",
                "Drive hips forward powerfully to swing weight up",
                "Let weight swing to shoulder height",
                "Control the backswing, repeat"
              ],
              tip: "Power comes from hips, not arms - snap those hips!"
            }
          ]
        }
      ]
    }
  ],
  cooldown: {
    name: "Cool-Down Stretches",
    duration: "5-10 minutes",
    instructions: "Hold each stretch for 30-60 seconds. Breathe deeply and relax into each stretch.",
    stretches: [
      {
        name: "Standing Hamstring Stretch",
        duration: "30-60 seconds",
        instructions: "Stand and hinge at hips, reaching toward toes. Keep legs as straight as comfortable."
      },
      {
        name: "Seated Hamstring Stretch",
        duration: "30-60 seconds",
        instructions: "Sit with one leg extended, reach for toes. Keep back straight."
      },
      {
        name: "Lying Hamstring Stretch (with band)",
        duration: "30-60 seconds",
        instructions: "Lie on back, loop band around foot, gently pull leg toward you keeping it straight."
      },
      {
        name: "Figure-4 Glute Stretch",
        duration: "30 seconds each side",
        instructions: "Lie on back, cross ankle over opposite knee, pull thigh toward chest."
      },
      {
        name: "Hip Flexor Stretch",
        duration: "30 seconds each side",
        instructions: "Kneel on one knee, push hips forward. Feel stretch in front of hip."
      },
      {
        name: "Quad Stretch",
        duration: "30 seconds each side",
        instructions: "Stand on one leg, pull opposite heel to butt. Keep knees together."
      },
      {
        name: "Child's Pose",
        duration: "60 seconds",
        instructions: "Kneel and sit back on heels, extend arms forward on floor. Relax and breathe."
      },
      {
        name: "Chest Doorway Stretch",
        duration: "30 seconds",
        instructions: "Stand in doorway, arms on frame at 90 degrees, lean forward gently."
      },
      {
        name: "Upper Trap Stretch",
        duration: "30 seconds each side",
        instructions: "Tilt head to one side, gently pull with same-side hand. Keep opposite shoulder down."
      }
    ]
  }
};

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = workoutPlan;
}
