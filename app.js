// State management
let currentLessonIndex = 0;
let completedLessons = new Set();

// DOM elements
const markdownInput = document.getElementById('markdownInput');
const preview = document.getElementById('preview');
const lessonTitle = document.getElementById('lessonTitle');
const lessonHeading = document.getElementById('lessonHeading');
const lessonDescription = document.getElementById('lessonDescription');
const lessonTips = document.getElementById('lessonTips');
const exercisePrompt = document.getElementById('exercisePrompt');
const exerciseHint = document.getElementById('exerciseHint');
const feedback = document.getElementById('feedback');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const resetBtn = document.getElementById('resetBtn');
const copyBtn = document.getElementById('copyBtn');
const checkBtn = document.getElementById('checkBtn');
const showAnswerBtn = document.getElementById('showAnswerBtn');
const completeBtn = document.getElementById('completeBtn');

// Initialize app
function init() {
    loadProgress();
    loadLesson(currentLessonIndex);
    attachEventListeners();
}

// Load progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('markdownTutorProgress');
    if (saved) {
        const data = JSON.parse(saved);
        completedLessons = new Set(data.completed || []);
        currentLessonIndex = data.currentLesson || 0;
    }
    updateProgressBar();
}

// Save progress to localStorage
function saveProgress() {
    const data = {
        completed: Array.from(completedLessons),
        currentLesson: currentLessonIndex
    };
    localStorage.setItem('markdownTutorProgress', JSON.stringify(data));
    updateProgressBar();
}

// Update progress bar
function updateProgressBar() {
    const percentage = (completedLessons.size / lessons.length) * 100;
    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `${completedLessons.size}/${lessons.length} lessons`;
}

// Load a lesson
function loadLesson(index) {
    const lesson = lessons[index];
    currentLessonIndex = index;

    // Update lesson info
    lessonTitle.textContent = `Lesson ${lesson.id}`;
    lessonHeading.textContent = lesson.title;
    lessonDescription.textContent = lesson.description;
    lessonTips.innerHTML = lesson.tips;

    // Load example into editor
    markdownInput.value = lesson.example;
    updatePreview();

    // Load exercise
    exercisePrompt.textContent = lesson.exercise.prompt;
    exerciseHint.textContent = `💡 Hint: ${lesson.exercise.hint}`;
    exerciseHint.classList.remove('visible');

    // Reset feedback
    feedback.classList.remove('visible', 'success', 'error');
    feedback.textContent = '';

    // Update buttons
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === lessons.length - 1;

    // Mark button state
    if (completedLessons.has(lesson.id)) {
        completeBtn.textContent = '✓ Completed';
        completeBtn.style.background = '#6b7280';
    } else {
        completeBtn.textContent = 'Mark Complete & Continue';
        completeBtn.style.background = '';
    }

    // Save current lesson
    saveProgress();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Update preview with markdown rendering
function updatePreview() {
    const markdown = markdownInput.value;
    preview.innerHTML = marked.parse(markdown);
}

// Check exercise answer
function checkAnswer() {
    const lesson = lessons[currentLessonIndex];
    const userInput = markdownInput.value;
    const result = lesson.exercise.validation(userInput);

    feedback.classList.add('visible');

    if (result.valid) {
        feedback.classList.remove('error');
        feedback.classList.add('success');
        feedback.textContent = `✓ ${result.message}`;

        // Auto-show hint for next steps
        setTimeout(() => {
            exerciseHint.classList.add('visible');
        }, 1000);
    } else {
        feedback.classList.remove('success');
        feedback.classList.add('error');
        feedback.textContent = `✗ ${result.message}`;

        // Show hint after failed attempt
        setTimeout(() => {
            exerciseHint.classList.add('visible');
        }, 500);
    }
}

// Show answer
function showAnswer() {
    const lesson = lessons[currentLessonIndex];
    markdownInput.value = lesson.exercise.answer;
    updatePreview();
    exerciseHint.classList.add('visible');
}

// Reset editor to example
function resetEditor() {
    const lesson = lessons[currentLessonIndex];
    markdownInput.value = lesson.example;
    updatePreview();
    feedback.classList.remove('visible');
    exerciseHint.classList.remove('visible');
}

// Copy markdown to clipboard
async function copyToClipboard() {
    const text = markdownInput.value;
    try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = '✓ Copied!';
        setTimeout(() => {
            copyBtn.textContent = 'Copy';
        }, 2000);
    } catch (err) {
        console.error('Failed to copy:', err);
    }
}

// Mark lesson as complete and move to next
function completeLesson() {
    const lesson = lessons[currentLessonIndex];

    if (!completedLessons.has(lesson.id)) {
        completedLessons.add(lesson.id);
        saveProgress();

        // Show success message
        feedback.classList.add('visible', 'success');
        feedback.classList.remove('error');
        feedback.textContent = '🎉 Lesson completed! Moving to next lesson...';

        // Move to next lesson after short delay
        setTimeout(() => {
            if (currentLessonIndex < lessons.length - 1) {
                loadLesson(currentLessonIndex + 1);
            } else {
                feedback.textContent = '🎉 Congratulations! You\'ve completed all lessons!';
            }
        }, 1500);
    } else {
        // Just move to next lesson
        if (currentLessonIndex < lessons.length - 1) {
            loadLesson(currentLessonIndex + 1);
        }
    }
}

// Event listeners
function attachEventListeners() {
    markdownInput.addEventListener('input', updatePreview);

    prevBtn.addEventListener('click', () => {
        if (currentLessonIndex > 0) {
            loadLesson(currentLessonIndex - 1);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentLessonIndex < lessons.length - 1) {
            loadLesson(currentLessonIndex + 1);
        }
    });

    resetBtn.addEventListener('click', resetEditor);
    copyBtn.addEventListener('click', copyToClipboard);
    checkBtn.addEventListener('click', checkAnswer);
    showAnswerBtn.addEventListener('click', showAnswer);
    completeBtn.addEventListener('click', completeLesson);

    // Keyboard shortcuts
    markdownInput.addEventListener('keydown', (e) => {
        // Tab key for indentation
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = markdownInput.selectionStart;
            const end = markdownInput.selectionEnd;
            markdownInput.value = markdownInput.value.substring(0, start) + '  ' + markdownInput.value.substring(end);
            markdownInput.selectionStart = markdownInput.selectionEnd = start + 2;
            updatePreview();
        }

        // Ctrl/Cmd + Enter to check answer
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            checkAnswer();
        }
    });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
