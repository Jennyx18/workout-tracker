// ===== App State =====
let currentDay = 0;
let completedExercises = {};
let trackingData = {
  weights: {},
  lastExported: null
};
let collapsedTrackerDays = {}; // Track collapsed state for weight tracker days

// ===== DOM Elements =====
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// ===== Tab Navigation =====
function initTabs() {
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;
      switchTab(tabId);
    });
  });
}

function switchTab(tabId) {
  // Update buttons
  tabButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  // Update content
  tabContents.forEach(content => {
    content.classList.toggle('active', content.id === tabId);
  });

  // Re-render content when switching tabs
  if (tabId === 'tab-plan') {
    renderDetailedPlan();
  } else if (tabId === 'tab-quick') {
    renderQuickReference();
  } else if (tabId === 'tab-tracker') {
    renderWeightTracker();
  }
}

// ===== Day Selector =====
function createDaySelector(containerId, onChange) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';

  workoutPlan.days.forEach((day, index) => {
    const pill = document.createElement('button');
    pill.className = `day-pill ${index === currentDay ? 'active' : ''}`;
    pill.textContent = `Day ${index + 1}`;
    pill.addEventListener('click', () => {
      currentDay = index;
      updateDaySelectors();
      if (onChange) onChange();
    });
    container.appendChild(pill);
  });
}

function updateDaySelectors() {
  document.querySelectorAll('.day-selector').forEach(selector => {
    const pills = selector.querySelectorAll('.day-pill');
    pills.forEach((pill, index) => {
      pill.classList.toggle('active', index === currentDay);
    });
  });
}

// ===== Tab 1: Detailed Plan =====
function renderDetailedPlan() {
  const container = document.getElementById('plan-content');
  container.innerHTML = '';

  // Day selector
  const daySelector = document.createElement('div');
  daySelector.className = 'day-selector';
  daySelector.id = 'plan-day-selector';
  container.appendChild(daySelector);
  createDaySelector('plan-day-selector', renderDetailedPlan);

  // Warm-up section
  container.appendChild(createWarmupSection());

  // Main workout section
  container.appendChild(createMainWorkoutSection());

  // Cool-down section
  container.appendChild(createCooldownSection());
}

function createWarmupSection() {
  const section = document.createElement('div');
  section.className = 'section';

  // Build warmup content with subsections
  let warmupContent = '';
  if (workoutPlan.warmup.sections) {
    workoutPlan.warmup.sections.forEach(subsection => {
      warmupContent += `
        <div class="subsection">
          <h4 class="subsection-header">${subsection.name}</h4>
          ${subsection.exercises.map(ex => `
            <div class="warmup-exercise">
              <span class="warmup-name">${ex.name}</span>
              <span class="warmup-reps">${ex.reps}</span>
              <p class="warmup-instructions">${ex.instructions}</p>
            </div>
          `).join('')}
        </div>
      `;
    });
  } else {
    // Fallback for old format
    warmupContent = workoutPlan.warmup.exercises.map(ex => `
      <div class="warmup-exercise">
        <span class="warmup-name">${ex.name}</span>
        <span class="warmup-reps">${ex.reps}</span>
        <p class="warmup-instructions">${ex.instructions}</p>
      </div>
    `).join('');
  }

  section.innerHTML = `
    <div class="section-header" onclick="toggleSection(this.parentElement)">
      <span class="section-title">🔥 Warm-Up (${workoutPlan.warmup.duration})</span>
      <span class="section-toggle">▼</span>
    </div>
    <div class="section-content">
      ${warmupContent}
    </div>
  `;
  return section;
}

function createMainWorkoutSection() {
  const day = workoutPlan.days[currentDay];
  const section = document.createElement('div');
  section.className = 'section';

  // Build workout content with subsections
  let workoutContent = '';
  if (day.sections) {
    day.sections.forEach(subsection => {
      const circuitNote = subsection.isCircuit
        ? `<p class="circuit-note">Complete all exercises, then rest ${subsection.circuitRest}. Repeat 3 times total.</p>`
        : '';

      workoutContent += `
        <div class="subsection">
          <h4 class="subsection-header">${subsection.name}</h4>
          ${circuitNote}
          ${subsection.exercises.map(ex => createExerciseDetail(ex, subsection.isCircuit)).join('')}
        </div>
      `;
    });
  } else {
    // Fallback for old format
    workoutContent = day.exercises.map(ex => createExerciseDetail(ex)).join('');
  }

  section.innerHTML = `
    <div class="section-header" onclick="toggleSection(this.parentElement)">
      <span class="section-title">💪 ${day.title || day.name}</span>
      <span class="section-toggle">▼</span>
    </div>
    <div class="section-content">
      ${workoutContent}
    </div>
  `;
  return section;
}

function createExerciseDetail(exercise, isCircuit = false) {
  const setsDisplay = isCircuit ? '' : `${exercise.sets} sets × `;
  return `
    <div class="exercise-detail">
      <h3 class="exercise-name">${exercise.name}</h3>
      <div class="exercise-meta">
        <span class="meta-badge primary">${setsDisplay}${exercise.reps} reps</span>
        <span class="meta-badge">Start: ${exercise.startWeight}</span>
        ${!isCircuit ? `<span class="meta-badge">Rest: ${exercise.rest}</span>` : ''}
      </div>
      <ul class="instructions-list">
        ${exercise.instructions.map(inst => `<li>${inst}</li>`).join('')}
      </ul>
      <div class="exercise-tip">${exercise.tip}</div>
    </div>
  `;
}

function createCooldownSection() {
  const section = document.createElement('div');
  section.className = 'section';
  section.innerHTML = `
    <div class="section-header" onclick="toggleSection(this.parentElement)">
      <span class="section-title">🧘 Cool-Down (${workoutPlan.cooldown.duration})</span>
      <span class="section-toggle">▼</span>
    </div>
    <div class="section-content">
      <p style="margin-bottom: 12px; color: var(--text-muted); font-size: 0.9rem;">
        ${workoutPlan.cooldown.instructions}
      </p>
      ${workoutPlan.cooldown.stretches.map(stretch => `
        <div class="cooldown-stretch">
          <span class="cooldown-name">${stretch.name}</span>
          ${stretch.duration ? `<span class="cooldown-duration">${stretch.duration}</span>` : ''}
          <p class="cooldown-instructions">${stretch.instructions}</p>
        </div>
      `).join('')}
    </div>
  `;
  return section;
}

function toggleSection(section) {
  section.classList.toggle('collapsed');
}

// ===== Tab 2: Quick Reference =====
function renderQuickReference() {
  const container = document.getElementById('quick-content');
  container.innerHTML = '';

  // Day selector
  const daySelector = document.createElement('div');
  daySelector.className = 'day-selector';
  daySelector.id = 'quick-day-selector';
  container.appendChild(daySelector);
  createDaySelector('quick-day-selector', renderQuickReference);

  // Day title
  const day = workoutPlan.days[currentDay];
  const dayTitle = document.createElement('h2');
  dayTitle.className = 'quick-day-title';
  dayTitle.textContent = day.title || day.name;
  container.appendChild(dayTitle);

  // Quick actions
  const actions = document.createElement('div');
  actions.className = 'quick-actions';
  actions.innerHTML = `
    <button class="reset-btn" onclick="resetDay()">Reset Day</button>
  `;
  container.appendChild(actions);

  // Build content with subsections
  if (day.sections) {
    day.sections.forEach(subsection => {
      const subsectionDiv = document.createElement('div');
      subsectionDiv.className = 'quick-subsection';

      const header = document.createElement('h3');
      header.className = 'quick-subsection-header';
      header.textContent = subsection.name;
      subsectionDiv.appendChild(header);

      if (subsection.isCircuit) {
        const note = document.createElement('p');
        note.className = 'circuit-note';
        note.textContent = `Complete all exercises, then rest ${subsection.circuitRest}. Repeat 3 times total.`;
        subsectionDiv.appendChild(note);
      }

      const grid = document.createElement('div');
      grid.className = 'exercise-cards-grid';

      subsection.exercises.forEach(ex => {
        grid.appendChild(createExerciseCard(ex, subsection.isCircuit));
      });

      subsectionDiv.appendChild(grid);
      container.appendChild(subsectionDiv);
    });
  } else {
    // Fallback for old format
    const grid = document.createElement('div');
    grid.className = 'exercise-cards-grid';
    grid.id = 'exercise-cards';

    day.exercises.forEach(ex => {
      grid.appendChild(createExerciseCard(ex));
    });

    container.appendChild(grid);
  }
}

function createExerciseCard(exercise, isCircuit = false) {
  const isCompleted = completedExercises[`${currentDay}-${exercise.id}`] || false;
  const currentWeight = trackingData.weights[exercise.id]?.current || '';

  const card = document.createElement('div');
  card.className = `exercise-card ${isCompleted ? 'completed' : ''}`;
  card.dataset.exerciseId = exercise.id;

  const setsDisplay = isCircuit ? '' : `${exercise.sets} × `;

  card.innerHTML = `
    <div class="card-header">
      <input type="checkbox"
             class="card-checkbox"
             ${isCompleted ? 'checked' : ''}
             onchange="toggleExerciseComplete('${exercise.id}', this.checked)">
      <span class="card-exercise-name">${exercise.name}</span>
    </div>
    <div class="card-meta">
      <span class="meta-badge primary">${setsDisplay}${exercise.reps}</span>
      ${!isCircuit ? `<span class="meta-badge">Rest: ${exercise.rest}</span>` : ''}
    </div>
    <div class="card-weight">
      <label>Weight:</label>
      <input type="number"
             class="weight-input"
             value="${currentWeight}"
             placeholder="${exercise.startWeight}"
             onchange="updateQuickWeight('${exercise.id}', this.value)">
      <span>lbs</span>
    </div>
    <p class="card-tip">${exercise.tip}</p>
  `;

  return card;
}

function toggleExerciseComplete(exerciseId, completed) {
  const key = `${currentDay}-${exerciseId}`;
  completedExercises[key] = completed;

  const card = document.querySelector(`[data-exercise-id="${exerciseId}"]`);
  if (card) {
    card.classList.toggle('completed', completed);
  }
}

function updateQuickWeight(exerciseId, weight) {
  if (!weight) return;

  const weightNum = parseFloat(weight);
  if (isNaN(weightNum)) return;

  if (!trackingData.weights[exerciseId]) {
    trackingData.weights[exerciseId] = {
      current: weightNum,
      history: []
    };
  } else {
    trackingData.weights[exerciseId].current = weightNum;
  }
}

function resetDay() {
  const day = workoutPlan.days[currentDay];

  // Handle new section-based structure
  if (day.sections) {
    day.sections.forEach(section => {
      section.exercises.forEach(ex => {
        const key = `${currentDay}-${ex.id}`;
        completedExercises[key] = false;
      });
    });
  } else {
    // Fallback for old format
    day.exercises.forEach(ex => {
      const key = `${currentDay}-${ex.id}`;
      completedExercises[key] = false;
    });
  }

  renderQuickReference();
  showToast('Day reset!');
}

// ===== Tab 3: Weight Tracker =====
function renderWeightTracker() {
  const container = document.getElementById('tracker-content');
  container.innerHTML = '';

  // Import/Export buttons
  const actions = document.createElement('div');
  actions.className = 'tracker-actions';
  actions.innerHTML = `
    <button class="action-btn primary" onclick="exportData()">
      📤 Export Data
    </button>
    <button class="action-btn secondary" onclick="document.getElementById('import-file').click()">
      📥 Import Data
    </button>
    <input type="file" id="import-file" class="file-input" accept=".json" onchange="importData(event)">
  `;
  container.appendChild(actions);

  // Group exercises by day with collapsible sections
  workoutPlan.days.forEach((day, dayIndex) => {
    const isCollapsed = collapsedTrackerDays[dayIndex] !== false; // Default to collapsed except first
    if (dayIndex === 0 && collapsedTrackerDays[dayIndex] === undefined) {
      collapsedTrackerDays[dayIndex] = false; // First day expanded by default
    }

    const group = document.createElement('div');
    group.className = `tracker-day-group ${isCollapsed ? 'collapsed' : ''}`;
    group.dataset.dayIndex = dayIndex;

    // Get all exercises for this day (handling sections)
    const exercises = day.sections
      ? day.sections.flatMap(section => section.exercises)
      : day.exercises;

    group.innerHTML = `
      <div class="tracker-day-header" onclick="toggleTrackerDay(${dayIndex})">
        <span class="tracker-day-title">${day.title || `Day ${dayIndex + 1}: ${day.name}`}</span>
        <span class="tracker-day-count">${exercises.length} exercises</span>
        <span class="tracker-day-toggle">▼</span>
      </div>
      <div class="tracker-day-content">
        ${exercises.map(ex => createTrackerExerciseHTML(ex)).join('')}
      </div>
    `;

    container.appendChild(group);
  });
}

function toggleTrackerDay(dayIndex) {
  collapsedTrackerDays[dayIndex] = !collapsedTrackerDays[dayIndex];
  const group = document.querySelector(`.tracker-day-group[data-day-index="${dayIndex}"]`);
  if (group) {
    group.classList.toggle('collapsed');
  }
}

function createTrackerExerciseHTML(exercise) {
  const data = trackingData.weights[exercise.id] || { current: null, history: [] };
  const lastWeight = data.history.length > 0 ? data.history[data.history.length - 1].weight : null;
  const weightChange = data.current && lastWeight ? data.current - lastWeight : null;

  let changeIndicator = '';
  if (weightChange !== null && weightChange !== 0) {
    const direction = weightChange > 0 ? 'up' : 'down';
    const arrow = weightChange > 0 ? '↑' : '↓';
    changeIndicator = `<span class="weight-change ${direction}">${arrow} ${Math.abs(weightChange)} lbs</span>`;
  }

  return `
    <div class="tracker-exercise" data-exercise-id="${exercise.id}">
      <div class="tracker-exercise-header">
        <span class="tracker-exercise-name">${exercise.name}</span>
        <div class="current-weight">
          ${data.current ? `${data.current} lbs` : 'No weight logged'}
          ${changeIndicator}
        </div>
      </div>
      <div class="weight-input-row">
        <input type="number"
               class="tracker-input"
               placeholder="Enter new weight (lbs)"
               id="input-${exercise.id}">
        <button class="log-btn" onclick="logWeight('${exercise.id}')">Log</button>
      </div>
      <div class="weight-history">
        <button class="history-toggle" onclick="toggleHistory('${exercise.id}')">
          <span>📊 History (${data.history.length} entries)</span>
          <span class="toggle-arrow">▼</span>
        </button>
        <div class="history-list hidden" id="history-${exercise.id}">
          ${data.history.length === 0
            ? '<p style="color: var(--text-muted); font-size: 0.85rem;">No history yet</p>'
            : data.history.slice().reverse().map(entry => `
                <div class="history-item">
                  <span>${formatDate(entry.date)}</span>
                  <span>${entry.weight} lbs</span>
                </div>
              `).join('')
          }
        </div>
      </div>
    </div>
  `;
}

function createTrackerExercise(exercise) {
  const div = document.createElement('div');
  div.className = 'tracker-exercise';
  div.dataset.exerciseId = exercise.id;
  div.innerHTML = createTrackerExerciseHTML(exercise);
  return div;
}

function logWeight(exerciseId) {
  const input = document.getElementById(`input-${exerciseId}`);
  const weight = parseFloat(input.value);

  if (isNaN(weight) || weight <= 0) {
    showToast('Please enter a valid weight', 'error');
    return;
  }

  if (!trackingData.weights[exerciseId]) {
    trackingData.weights[exerciseId] = {
      current: null,
      history: []
    };
  }

  // Add current to history if it exists
  const data = trackingData.weights[exerciseId];
  if (data.current !== null) {
    data.history.push({
      date: new Date().toISOString(),
      weight: data.current
    });
  }

  // Update current
  data.current = weight;
  input.value = '';

  // Re-render the tracker
  renderWeightTracker();
  showToast('Weight logged!', 'success');
}

function toggleHistory(exerciseId) {
  const historyList = document.getElementById(`history-${exerciseId}`);
  historyList.classList.toggle('hidden');
}

function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

// ===== Export/Import =====
function exportData() {
  const exportObj = {
    weights: trackingData.weights,
    lastExported: new Date().toISOString()
  };

  const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `workout-data-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast('Data exported!', 'success');
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);

      if (data.weights) {
        trackingData.weights = data.weights;
        trackingData.lastExported = data.lastExported;
        renderWeightTracker();
        showToast('Data imported successfully!', 'success');
      } else {
        showToast('Invalid data format', 'error');
      }
    } catch (err) {
      showToast('Error reading file', 'error');
      console.error(err);
    }
  };
  reader.readAsText(file);

  // Reset file input
  event.target.value = '';
}

// ===== Toast Notifications =====
function showToast(message, type = 'default') {
  // Remove existing toasts
  document.querySelectorAll('.toast').forEach(t => t.remove());

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ===== Initialize App =====
function init() {
  initTabs();
  renderDetailedPlan();
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
