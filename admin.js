// Admin Dashboard Logic

let currentEditingTestIndex = null;
let sectionCounter = 0;

// Check admin authentication
if (sessionStorage.getItem('isAdmin') !== 'true') {
    window.location.href = 'admin-login.html';
}

// Load existing tests on page load
loadExistingTests();

function showCreateTest() {
    document.getElementById('createTestSection').classList.remove('hidden');
    document.getElementById('testName').value = '';
    document.getElementById('sectionsContainer').innerHTML = '';
    document.getElementById('enableTimer').checked = false;
    document.getElementById('timerMinutes').value = 30;
    document.getElementById('timerInputs').classList.add('hidden');
    currentEditingTestIndex = null;
    sectionCounter = 0;
    addSection();
}

// Timer toggle
document.addEventListener('DOMContentLoaded', function() {
    const enableTimer = document.getElementById('enableTimer');
    const timerInputs = document.getElementById('timerInputs');
    
    if (enableTimer) {
        enableTimer.addEventListener('change', function() {
            if (this.checked) {
                timerInputs.classList.remove('hidden');
            } else {
                timerInputs.classList.add('hidden');
            }
        });
    }
});

function cancelEdit() {
    document.getElementById('createTestSection').classList.add('hidden');
    currentEditingTestIndex = null;
}

function addSection() {
    const sectionsContainer = document.getElementById('sectionsContainer');
    const sectionId = sectionCounter++;
    
    const sectionDiv = document.createElement('div');
    sectionDiv.className = 'section-editor';
    sectionDiv.id = `section_${sectionId}`;
    sectionDiv.innerHTML = `
        <h3>Section ${sectionId + 1}</h3>
        <div class="form-group">
            <label>Section Name</label>
            <input type="text" class="section-name" placeholder="Enter section name">
        </div>
        <div class="form-group timer-section">
            <label>
                <input type="checkbox" class="section-timer-enabled"> ⏱️ Enable Timer for this section
            </label>
            <div class="section-timer-inputs" style="display: none; margin-top: 10px;">
                <label>Duration (minutes)</label>
                <input type="number" class="section-timer-minutes" min="1" max="300" value="15" placeholder="15">
            </div>
        </div>
        <div class="questions-container" id="questions_${sectionId}"></div>
        <button class="btn btn-secondary btn-sm" onclick="addQuestion(${sectionId})">Add Question</button>
        <button class="btn btn-danger btn-sm" onclick="removeSection(${sectionId})">Remove Section</button>
        <hr>
    `;
    
    sectionsContainer.appendChild(sectionDiv);
    
    // Add event listener for section timer toggle
    const timerCheckbox = sectionDiv.querySelector('.section-timer-enabled');
    const timerInputs = sectionDiv.querySelector('.section-timer-inputs');
    
    timerCheckbox.addEventListener('change', function() {
        if (this.checked) {
            timerInputs.style.display = 'block';
        } else {
            timerInputs.style.display = 'none';
        }
    });
}

function removeSection(sectionId) {
    const sectionDiv = document.getElementById(`section_${sectionId}`);
    if (sectionDiv) {
        sectionDiv.remove();
    }
}

function addQuestion(sectionId) {
    const questionsContainer = document.getElementById(`questions_${sectionId}`);
    const questionId = questionsContainer.children.length;
    
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-editor';
    questionDiv.innerHTML = `
        <div class="form-group">
            <label>Question ${questionId + 1}</label>
            <input type="text" class="question-text" placeholder="Enter question text">
        </div>
        <div class="form-group">
            <label>
                <input type="checkbox" class="multiple-answers"> Multiple correct answers
            </label>
        </div>
        <div class="options-container">
            <div class="option-item">
                <input type="text" class="option-text" placeholder="Option 1">
                <label><input type="checkbox" class="correct-answer"> Correct</label>
            </div>
            <div class="option-item">
                <input type="text" class="option-text" placeholder="Option 2">
                <label><input type="checkbox" class="correct-answer"> Correct</label>
            </div>
            <div class="option-item">
                <input type="text" class="option-text" placeholder="Option 3">
                <label><input type="checkbox" class="correct-answer"> Correct</label>
            </div>
            <div class="option-item">
                <input type="text" class="option-text" placeholder="Option 4">
                <label><input type="checkbox" class="correct-answer"> Correct</label>
            </div>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="addOption(this)">Add Option</button>
        <button class="btn btn-danger btn-sm" onclick="removeQuestion(this)">Remove Question</button>
    `;
    
    questionsContainer.appendChild(questionDiv);
}

function addOption(button) {
    const questionDiv = button.closest('.question-editor');
    const optionsContainer = questionDiv.querySelector('.options-container');
    const optionCount = optionsContainer.children.length + 1;
    
    const optionDiv = document.createElement('div');
    optionDiv.className = 'option-item';
    optionDiv.innerHTML = `
        <input type="text" class="option-text" placeholder="Option ${optionCount}">
        <label><input type="checkbox" class="correct-answer"> Correct</label>
        <button class="btn btn-danger btn-sm" onclick="removeOption(this)">Remove</button>
    `;
    
    optionsContainer.appendChild(optionDiv);
}

function removeOption(button) {
    button.closest('.option-item').remove();
}

function removeQuestion(button) {
    button.closest('.question-editor').remove();
}

function saveTest() {
    const testName = document.getElementById('testName').value.trim();
    
    if (!testName) {
        alert('Please enter a test name');
        return;
    }
    
    const sections = [];
    const sectionDivs = document.querySelectorAll('.section-editor');
    const skippedSections = [];
    
    sectionDivs.forEach((sectionDiv) => {
        const sectionName = sectionDiv.querySelector('.section-name').value.trim();
        if (!sectionName) return;
        
        // Get section timer settings
        const sectionTimerEnabled = sectionDiv.querySelector('.section-timer-enabled').checked;
        const sectionTimerMinutes = sectionTimerEnabled ? 
            parseInt(sectionDiv.querySelector('.section-timer-minutes').value) || 15 : null;
        
        const questions = [];
        const questionDivs = sectionDiv.querySelectorAll('.question-editor');
        
        questionDivs.forEach((questionDiv) => {
            const questionText = questionDiv.querySelector('.question-text').value.trim();
            if (!questionText) return;
            
            const multipleAnswers = questionDiv.querySelector('.multiple-answers').checked;
            
            const options = [];
            const correctAnswers = [];
            const optionItems = questionDiv.querySelectorAll('.option-item');
            
            optionItems.forEach((optionItem, index) => {
                const optionText = optionItem.querySelector('.option-text').value.trim();
                if (optionText) {
                    options.push(optionText);
                    if (optionItem.querySelector('.correct-answer').checked) {
                        correctAnswers.push(index);
                    }
                }
            });
            
            // More lenient validation - allow questions with options even if no correct answers are marked
            if (options.length >= 2) {
                if (correctAnswers.length === 0) {
                    console.warn(`Question "${questionText}" has no correct answers marked. Please mark at least one correct answer.`);
                }
                questions.push({
                    text: questionText,
                    options: options,
                    correctAnswers: correctAnswers.length > 0 ? correctAnswers : [0], // Default to first option if none marked
                    multipleAnswers: multipleAnswers
                });
            } else {
                console.warn(`Question "${questionText}" has insufficient options (${options.length}). Need at least 2 options.`);
            }
        });
        
        if (questions.length > 0) {
            sections.push({
                name: sectionName,
                questions: questions,
                timer: sectionTimerMinutes
            });
        } else {
            // Track sections without questions
            skippedSections.push(sectionName);
        }
    });
    
    // Warn about skipped sections
    if (skippedSections.length > 0) {
        alert(`Warning: The following sections have no questions and will be skipped:\n${skippedSections.join(', ')}\n\nPlease add questions to these sections or remove them.`);
    }
    
    if (sections.length === 0) {
        alert('Please add at least one section with questions');
        return;
    }
    
    // Get timer settings
    const enableTimer = document.getElementById('enableTimer').checked;
    const timerMinutes = enableTimer ? parseInt(document.getElementById('timerMinutes').value) || 30 : null;
    
    // Get result visibility setting
    const showResultsToUsers = document.getElementById('showResultsToUsers').checked;
    
    const test = {
        name: testName,
        sections: sections,
        timer: enableTimer ? timerMinutes : null,
        showResultsToUsers: showResultsToUsers,
        createdAt: new Date().toISOString()
    };
    
    const tests = JSON.parse(localStorage.getItem('tests')) || [];
    
    if (currentEditingTestIndex !== null) {
        tests[currentEditingTestIndex] = test;
    } else {
        tests.push(test);
    }
    
    localStorage.setItem('tests', JSON.stringify(tests));
    
    // Debug information
    console.log('Test saved:', test);
    console.log('Total sections:', sections.length);
    console.log('Section names:', sections.map(s => s.name));
    console.log('Total questions:', sections.reduce((sum, s) => sum + s.questions.length, 0));
    
    alert(`Test saved successfully!\n\nSections: ${sections.length}\nTotal Questions: ${sections.reduce((sum, s) => sum + s.questions.length, 0)}`);
    cancelEdit();
    loadExistingTests();
}

function loadExistingTests() {
    const tests = JSON.parse(localStorage.getItem('tests')) || [];
    const testsListDiv = document.getElementById('testsList');
    
    if (tests.length === 0) {
        testsListDiv.innerHTML = '<p>No tests created yet.</p>';
        return;
    }
    
    testsListDiv.innerHTML = '';
    
    tests.forEach((test, index) => {
        const testCard = document.createElement('div');
        testCard.className = 'test-card';
        const timerInfo = test.timer ? `<p>⏱️ Test Timer: ${test.timer} minutes</p>` : '<p>⏱️ No Test Timer</p>';
        
        // Show section timer info
        const sectionTimers = test.sections.map(section => 
            section.timer ? `${section.name}: ${section.timer}min` : `${section.name}: No timer`
        ).join('<br>');
        
        // Result visibility info
        const resultVisibility = test.showResultsToUsers === false ? 
            '<p style="color: #dc3545;">📊 Results hidden from users</p>' : 
            '<p style="color: #28a745;">📊 Results visible to users</p>';
        
        testCard.innerHTML = `
            <h3>${test.name}</h3>
            <p>Sections: ${test.sections.length}</p>
            <p>Total Questions: ${test.sections.reduce((sum, s) => sum + s.questions.length, 0)}</p>
            ${timerInfo}
            <p><strong>Section Timers:</strong><br>${sectionTimers}</p>
            ${resultVisibility}
            <p class="test-date">Created: ${new Date(test.createdAt).toLocaleDateString()}</p>
            <button class="btn btn-secondary btn-sm" onclick="editTest(${index})">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteTest(${index})">Delete</button>
            <button class="btn btn-primary btn-sm" onclick="viewTestResults('${test.name}')">View Results</button>
        `;
        testsListDiv.appendChild(testCard);
    });
}

function editTest(testIndex) {
    const tests = JSON.parse(localStorage.getItem('tests')) || [];
    const test = tests[testIndex];
    
    currentEditingTestIndex = testIndex;
    document.getElementById('createTestSection').classList.remove('hidden');
    document.getElementById('testName').value = test.name;
    
    // Load timer settings
    if (test.timer) {
        document.getElementById('enableTimer').checked = true;
        document.getElementById('timerMinutes').value = test.timer;
        document.getElementById('timerInputs').classList.remove('hidden');
    } else {
        document.getElementById('enableTimer').checked = false;
        document.getElementById('timerMinutes').value = 30;
        document.getElementById('timerInputs').classList.add('hidden');
    }
    
    // Load result visibility setting
    if (test.showResultsToUsers !== undefined) {
        document.getElementById('showResultsToUsers').checked = test.showResultsToUsers;
    } else {
        // Default to true for existing tests
        document.getElementById('showResultsToUsers').checked = true;
    }
    
    document.getElementById('sectionsContainer').innerHTML = '';
    sectionCounter = 0;
    
    test.sections.forEach((section, sectionIndex) => {
        addSection();
        const currentSectionId = sectionCounter - 1;
        const sectionDiv = document.getElementById(`section_${currentSectionId}`);
        sectionDiv.querySelector('.section-name').value = section.name;
        
        // Load section timer settings
        if (section.timer) {
            sectionDiv.querySelector('.section-timer-enabled').checked = true;
            sectionDiv.querySelector('.section-timer-minutes').value = section.timer;
            sectionDiv.querySelector('.section-timer-inputs').style.display = 'block';
        }
        
        section.questions.forEach((question) => {
            addQuestion(currentSectionId);
            const questionsContainer = document.getElementById(`questions_${currentSectionId}`);
            const questionDiv = questionsContainer.lastElementChild;
            
            questionDiv.querySelector('.question-text').value = question.text;
            questionDiv.querySelector('.multiple-answers').checked = question.multipleAnswers;
            
            const optionsContainer = questionDiv.querySelector('.options-container');
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, optionIndex) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option-item';
                optionDiv.innerHTML = `
                    <input type="text" class="option-text" placeholder="Option ${optionIndex + 1}" value="${option}">
                    <label><input type="checkbox" class="correct-answer" ${question.correctAnswers.includes(optionIndex) ? 'checked' : ''}> Correct</label>
                    <button class="btn btn-danger btn-sm" onclick="removeOption(this)">Remove</button>
                `;
                optionsContainer.appendChild(optionDiv);
            });
        });
    });
}

function viewTestResults(testName) {
    // Create a modal or new section to display results
    const results = JSON.parse(localStorage.getItem('testResults')) || [];
    const testResults = results.filter(result => result.testName === testName);
    
    if (testResults.length === 0) {
        alert('No results found for this test yet.');
        return;
    }
    
    // Create modal content
    const modalContent = `
        <div id="resultsModal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center;">
            <div style="background: white; padding: 30px; border-radius: 10px; max-width: 90%; max-height: 90%; overflow-y: auto;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h2>Results for: ${testName}</h2>
                    <button onclick="closeResultsModal()" style="background: #dc3545; color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer;">Close</button>
                </div>
                <div style="margin-bottom: 20px;">
                    <button onclick="exportTestResults('${testName}')" style="background: #28a745; color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer; margin-right: 10px;">Export CSV</button>
                    <span>Total Submissions: ${testResults.length}</span>
                </div>
                <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                    <thead>
                        <tr style="background: #667eea; color: white;">
                            <th style="padding: 10px; border: 1px solid #ddd;">Student Name</th>
                            <th style="padding: 10px; border: 1px solid #ddd;">Email</th>
                            <th style="padding: 10px; border: 1px solid #ddd;">Reg Number</th>
                            <th style="padding: 10px; border: 1px solid #ddd;">Score</th>
                            <th style="padding: 10px; border: 1px solid #ddd;">Percentage</th>
                            <th style="padding: 10px; border: 1px solid #ddd;">Date</th>
                            <th style="padding: 10px; border: 1px solid #ddd;">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${testResults.map(result => `
                            <tr>
                                <td style="padding: 10px; border: 1px solid #ddd;">${result.user.name}</td>
                                <td style="padding: 10px; border: 1px solid #ddd;">${result.user.email}</td>
                                <td style="padding: 10px; border: 1px solid #ddd;">${result.user.regNumber}</td>
                                <td style="padding: 10px; border: 1px solid #ddd;">${result.score}/${result.total}</td>
                                <td style="padding: 10px; border: 1px solid #ddd;">${result.percentage}%</td>
                                <td style="padding: 10px; border: 1px solid #ddd;">${new Date(result.date).toLocaleString()}</td>
                                <td style="padding: 10px; border: 1px solid #ddd; color: ${result.autoSubmitted ? '#dc3545' : '#28a745'};">
                                    ${result.autoSubmitted ? 'Auto-submitted' : 'Normal'}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalContent);
}

function closeResultsModal() {
    const modal = document.getElementById('resultsModal');
    if (modal) {
        modal.remove();
    }
}

function exportTestResults(testName) {
    const results = JSON.parse(localStorage.getItem('testResults')) || [];
    const testResults = results.filter(result => result.testName === testName);
    
    if (testResults.length === 0) {
        alert('No results to export.');
        return;
    }
    
    // Create CSV content
    const csvContent = [
        ['Student Name', 'Email', 'Registration Number', 'Score', 'Total Questions', 'Percentage', 'Date', 'Status', 'Reason'],
        ...testResults.map(result => [
            result.user.name,
            result.user.email,
            result.user.regNumber,
            result.score,
            result.total,
            result.percentage,
            new Date(result.date).toLocaleString(),
            result.autoSubmitted ? 'Auto-submitted' : 'Normal',
            result.reason || ''
        ])
    ].map(row => row.map(field => `"${field}"`).join(',')).join('\n');
    
    // Download CSV
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${testName}_results_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}
