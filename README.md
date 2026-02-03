# Workout Tracker

A mobile-first, single-file web application for tracking personalized workout routines. Built with vanilla JavaScript, HTML, and CSS - no dependencies required.

## Features

- **Four-Tab Interface**: Full Plan, Quick View, Weight Tracker, Settings
- **Personalized 4-Day Workout Plan**: Lower Body, Upper Body + Posture, Lower Body + Hamstring, Core + Full Body
- **Warm-up with Subsections**: Dynamic Warm-Up and Glute Activation exercises
- **Cool-down Stretches**: 9 stretches with duration times
- **Exercise Details**: Sets, reps, notes, and expandable instructions for each exercise
- **Weight Tracking**: Log weights for each exercise with collapsible day groups
- **Progress Persistence**: All data saved to localStorage
- **Export/Import**: Backup and restore workout data as JSON
- **Day Reset**: Clear progress for individual days
- **Circuit Training Support**: Day 4 includes circuit exercises with round tracking
- **PWA-Ready**: Mobile app-like experience with meta tags for home screen installation

## File Structure

```
workout-website/
├── index.html      # Entry point (redirects to workout.html)
├── workout.html    # Single-file deployment (CSS + JS + HTML combined)
├── data.js         # Workout data (exercises, warm-up, cool-down)
├── app.js          # Application logic and rendering
├── styles.css      # Styling
└── README.md       # This file
```

## Data Structure

### data.js

The workout data is organized as follows:

```javascript
const workoutData = {
  warmup: {
    sections: [
      {
        name: "Dynamic Warm-Up",
        exercises: [{ name, sets, reps, notes, instructions }]
      },
      {
        name: "Glute Activation (Before Lower Body Days)",
        exercises: [...]
      }
    ]
  },
  days: [
    {
      name: "Lower Body (Glute Focus)",
      title: "Day 1: Lower Body (Glute Focus)",
      sections: [
        { name: "Main Exercises", exercises: [...] },
        { name: "Finisher", exercises: [...] }
      ]
    },
    // Day 2: Upper Body + Posture (3 sections: Posture-Specific, Main Upper Body, Neck-Specific)
    // Day 3: Lower Body + Hamstring (2 sections: Main Exercises, Finisher)
    // Day 4: Core + Full Body Toning (2 sections: Core Circuit, Toning Exercises)
  ],
  cooldown: {
    stretches: [{ name, duration, instructions }]
  }
}
```

### Section Flags

- `isCircuit: true` - Marks a section as circuit training (hides individual sets display)
- `circuitRest: "90 seconds between rounds"` - Rest time between circuit rounds

## App State (app.js)

```javascript
let currentDay = 0;                    // Active workout day (0-3)
let currentTab = 'full-plan';          // Active tab
let exerciseProgress = {};             // Completed sets per exercise
let weightLog = {};                    // Weight entries per exercise
let collapsedTrackerDays = {};         // Collapsed state for weight tracker days
```

### LocalStorage Keys

- `exerciseProgress` - Object mapping exercise names to completed set counts
- `weightLog` - Object mapping exercise names to weight values
- `currentDay` - Last selected day index

## Key Functions (app.js)

| Function | Description |
|----------|-------------|
| `init()` | Initialize app, load saved state, render UI |
| `initTabs()` | Set up tab navigation |
| `renderDetailedPlan()` | Render Full Plan tab with all exercises |
| `renderQuickReference()` | Render Quick View tab with compact exercise list |
| `renderWeightTracker()` | Render Weight Tracker with collapsible day groups |
| `createWarmupSection()` | Generate warm-up HTML with subsections |
| `createMainWorkoutSection()` | Generate workout day HTML with subsections |
| `createCooldownSection()` | Generate cool-down stretches HTML |
| `toggleSet(exerciseName, setNumber)` | Toggle set completion status |
| `updateWeight(exerciseName, weight)` | Save weight entry for exercise |
| `toggleTrackerDay(dayIndex)` | Expand/collapse day in weight tracker |
| `resetDay(dayIndex)` | Clear progress for a specific day |
| `exportData()` | Download workout data as JSON file |
| `importData(event)` | Restore workout data from JSON file |

## Styling (styles.css)

### CSS Custom Properties

```css
:root {
  --primary: #5D737E;      /* Headers, buttons */
  --secondary: #9CB686;    /* Accents, active states */
  --accent: #A8D5BA;       /* Highlights */
  --background: #FAF8F5;   /* Page background */
  --card: #FFFFFF;         /* Card backgrounds */
  --text: #3D3D3D;         /* Primary text */
  --text-muted: #8B8B8B;   /* Secondary text */
}
```

### Key CSS Classes

| Class | Purpose |
|-------|---------|
| `.tab-btn` | Tab navigation buttons |
| `.day-pill` | Day selector pills |
| `.exercise-card` | Exercise card container |
| `.set-btn` | Set completion toggle buttons |
| `.subsection` | Exercise subsection container |
| `.subsection-header` | Subsection title styling |
| `.circuit-note` | Circuit training instructions |
| `.tracker-day-group` | Collapsible weight tracker day |
| `.tracker-day-header` | Clickable day header for collapse |

## Deployment

### Single-File Deployment

Use `workout.html` for single-file deployment. It contains all CSS, JavaScript, and HTML combined.

### Multi-File Development

For development, use the separate files:
- Edit `data.js` to modify exercises
- Edit `app.js` to modify functionality
- Edit `styles.css` to modify appearance

After making changes, regenerate `workout.html` by combining:
1. HTML structure from `index.html`
2. CSS from `styles.css` (inline in `<style>` tag)
3. Data from `data.js` (inline in `<script>` tag)
4. Logic from `app.js` (inline in `<script>` tag)

### Serving with Caddy

Example Caddyfile:
```
:8080 {
    root * /path/to/workout-website
    file_server
    try_files {path} /workout.html
}
```

## Modifying Exercises

To add/modify exercises, edit `data.js`:

```javascript
// Add a new exercise to Day 1 Main Exercises
days[0].sections[0].exercises.push({
  name: "New Exercise",
  sets: 3,
  reps: "10-12",
  notes: "Optional notes",
  instructions: "Step-by-step instructions"
});
```

After modifying `data.js`, regenerate `workout.html` for single-file deployment.

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile-optimized with touch-friendly controls
- PWA-ready for home screen installation

## License

Personal use project.
