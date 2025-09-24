// Lesson System for Linux QA Playground
class LessonSystem {
    constructor(terminal, commandSystem) {
        this.terminal = terminal;
        this.commandSystem = commandSystem;
        this.currentLesson = null;
        this.currentStep = 0;
        this.lessons = this.initializeLessons();
    }

    initializeLessons() {
        return {
            basic_navigation: {
                id: 'basic_navigation',
                title: 'Basic Navigation',
                description: 'Learn to navigate the Linux file system using pwd, ls, and cd commands.',
                difficulty: 'Beginner',
                estimatedTime: '10 minutes',
                steps: [
                    {
                        id: 1,
                        title: 'Check Current Directory',
                        description: 'First, let\'s see where you are in the file system.',
                        instruction: 'Type <code>pwd</code> to print the working directory.',
                        expectedCommand: 'pwd',
                        expectedOutput: '/home/qa',
                        hint: 'The pwd command stands for "Print Working Directory".',
                        validation: (input, output) => input.trim() === 'pwd'
                    },
                    {
                        id: 2,
                        title: 'List Directory Contents',
                        description: 'Now let\'s see what\'s in your home directory.',
                        instruction: 'Type <code>ls</code> to list the contents of the current directory.',
                        expectedCommand: 'ls',
                        hint: 'The ls command lists files and directories.',
                        validation: (input, output) => input.trim() === 'ls' && output.includes('documents')
                    },
                    {
                        id: 3,
                        title: 'Detailed Directory Listing',
                        description: 'Get more detailed information about files and directories.',
                        instruction: 'Type <code>ls -l</code> to see detailed information including permissions, size, and date.',
                        expectedCommand: 'ls -l',
                        hint: 'The -l flag provides a long format listing with detailed information.',
                        validation: (input, output) => input.trim() === 'ls -l' && output.includes('drwxr-xr-x')
                    },
                    {
                        id: 4,
                        title: 'Change to Documents Directory',
                        description: 'Navigate to the documents directory.',
                        instruction: 'Type <code>cd documents</code> to change to the documents directory.',
                        expectedCommand: 'cd documents',
                        hint: 'The cd command changes the current directory.',
                        validation: (input, output) => {
                            return input.trim() === 'cd documents' && 
                                   window.vfs.currentPath === '/home/qa/documents';
                        }
                    },
                    {
                        id: 5,
                        title: 'Confirm Your Location',
                        description: 'Verify that you\'ve successfully changed directories.',
                        instruction: 'Type <code>pwd</code> again to confirm you\'re in the documents directory.',
                        expectedCommand: 'pwd',
                        expectedOutput: '/home/qa/documents',
                        hint: 'You should now be in /home/qa/documents.',
                        validation: (input, output) => input.trim() === 'pwd' && output.includes('/home/qa/documents')
                    },
                    {
                        id: 6,
                        title: 'Go Back to Parent Directory',
                        description: 'Navigate back to the parent directory.',
                        instruction: 'Type <code>cd ..</code> to go back to the parent directory.',
                        expectedCommand: 'cd ..',
                        hint: 'The .. represents the parent directory.',
                        validation: (input, output) => {
                            return input.trim() === 'cd ..' && 
                                   window.vfs.currentPath === '/home/qa';
                        }
                    }
                ]
            },
            file_operations: {
                id: 'file_operations',
                title: 'File Operations',
                description: 'Learn to create, copy, move, and delete files and directories.',
                difficulty: 'Beginner',
                estimatedTime: '15 minutes',
                steps: [
                    {
                        id: 1,
                        title: 'Create a New Directory',
                        description: 'Let\'s create a new directory for practice.',
                        instruction: 'Type <code>mkdir practice</code> to create a directory named "practice".',
                        expectedCommand: 'mkdir practice',
                        hint: 'The mkdir command creates new directories.',
                        validation: (input, output) => {
                            return input.trim() === 'mkdir practice' && 
                                   window.vfs.exists('/home/qa/practice');
                        }
                    },
                    {
                        id: 2,
                        title: 'Create a Text File',
                        description: 'Create a simple text file.',
                        instruction: 'Type <code>echo "Hello World" > practice/hello.txt</code> to create a file with content.',
                        expectedCommand: 'echo "Hello World" > practice/hello.txt',
                        hint: 'The > symbol redirects output to a file.',
                        validation: (input, output) => {
                            return input.includes('echo') && input.includes('>') && 
                                   window.vfs.exists('/home/qa/practice/hello.txt');
                        }
                    },
                    {
                        id: 3,
                        title: 'View File Contents',
                        description: 'Display the contents of the file you just created.',
                        instruction: 'Type <code>cat practice/hello.txt</code> to view the file contents.',
                        expectedCommand: 'cat practice/hello.txt',
                        hint: 'The cat command displays file contents.',
                        validation: (input, output) => {
                            return input.trim() === 'cat practice/hello.txt' && 
                                   output.includes('Hello World');
                        }
                    },
                    {
                        id: 4,
                        title: 'Copy a File',
                        description: 'Make a copy of your file.',
                        instruction: 'Type <code>cp practice/hello.txt practice/hello_copy.txt</code> to copy the file.',
                        expectedCommand: 'cp practice/hello.txt practice/hello_copy.txt',
                        hint: 'The cp command copies files. Syntax: cp source destination',
                        validation: (input, output) => {
                            return input.trim() === 'cp practice/hello.txt practice/hello_copy.txt' && 
                                   window.vfs.exists('/home/qa/practice/hello_copy.txt');
                        }
                    },
                    {
                        id: 5,
                        title: 'List Practice Directory',
                        description: 'See the files in your practice directory.',
                        instruction: 'Type <code>ls practice</code> to list the contents of the practice directory.',
                        expectedCommand: 'ls practice',
                        hint: 'You should see both hello.txt and hello_copy.txt.',
                        validation: (input, output) => {
                            return input.trim() === 'ls practice' && 
                                   output.includes('hello.txt') && output.includes('hello_copy.txt');
                        }
                    },
                    {
                        id: 6,
                        title: 'Remove a File',
                        description: 'Delete one of the files.',
                        instruction: 'Type <code>rm practice/hello_copy.txt</code> to remove the copied file.',
                        expectedCommand: 'rm practice/hello_copy.txt',
                        hint: 'The rm command removes files. Be careful - this is permanent!',
                        validation: (input, output) => {
                            return input.trim() === 'rm practice/hello_copy.txt' && 
                                   !window.vfs.exists('/home/qa/practice/hello_copy.txt');
                        }
                    }
                ]
            },
            file_viewing: {
                id: 'file_viewing',
                title: 'File Viewing and Search',
                description: 'Learn different ways to view and search file contents.',
                difficulty: 'Intermediate',
                estimatedTime: '12 minutes',
                steps: [
                    {
                        id: 1,
                        title: 'Navigate to Log Directory',
                        description: 'Let\'s explore some log files.',
                        instruction: 'Type <code>cd /var/log</code> to navigate to the log directory.',
                        expectedCommand: 'cd /var/log',
                        hint: 'The /var/log directory typically contains system log files.',
                        validation: (input, output) => {
                            return input.trim() === 'cd /var/log' && 
                                   window.vfs.currentPath === '/var/log';
                        }
                    },
                    {
                        id: 2,
                        title: 'List Log Files',
                        description: 'See what log files are available.',
                        instruction: 'Type <code>ls -l</code> to see the log files with details.',
                        expectedCommand: 'ls -l',
                        hint: 'Look for files like system.log and app.log.',
                        validation: (input, output) => {
                            return input.trim() === 'ls -l' && 
                                   output.includes('system.log') && output.includes('app.log');
                        }
                    },
                    {
                        id: 3,
                        title: 'View First Few Lines',
                        description: 'Look at the beginning of the system log.',
                        instruction: 'Type <code>head system.log</code> to view the first 10 lines.',
                        expectedCommand: 'head system.log',
                        hint: 'The head command shows the first lines of a file.',
                        validation: (input, output) => {
                            return input.trim() === 'head system.log' && 
                                   output.includes('System started');
                        }
                    },
                    {
                        id: 4,
                        title: 'View Last Few Lines',
                        description: 'Look at the end of the system log.',
                        instruction: 'Type <code>tail system.log</code> to view the last 10 lines.',
                        expectedCommand: 'tail system.log',
                        hint: 'The tail command shows the last lines of a file.',
                        validation: (input, output) => {
                            return input.trim() === 'tail system.log' && 
                                   output.includes('Cron job completed');
                        }
                    },
                    {
                        id: 5,
                        title: 'Search for Errors',
                        description: 'Find error messages in the application log.',
                        instruction: 'Type <code>grep ERROR app.log</code> to find all error messages.',
                        expectedCommand: 'grep ERROR app.log',
                        hint: 'The grep command searches for patterns in files.',
                        validation: (input, output) => {
                            return input.trim() === 'grep ERROR app.log' && 
                                   output.includes('ERROR') && output.includes('Database connection failed');
                        }
                    },
                    {
                        id: 6,
                        title: 'Count Lines in File',
                        description: 'Count how many lines are in the system log.',
                        instruction: 'Type <code>wc -l system.log</code> to count the lines.',
                        expectedCommand: 'wc -l system.log',
                        hint: 'The wc command with -l counts lines.',
                        validation: (input, output) => {
                            return input.trim() === 'wc -l system.log' && 
                                   output.includes('5');
                        }
                    }
                ]
            },
            permissions: {
                id: 'permissions',
                title: 'File Permissions',
                description: 'Understand and modify file permissions and ownership.',
                difficulty: 'Intermediate',
                estimatedTime: '15 minutes',
                steps: [
                    {
                        id: 1,
                        title: 'Go to Home Directory',
                        description: 'Navigate back to your home directory.',
                        instruction: 'Type <code>cd ~</code> to go to your home directory.',
                        expectedCommand: 'cd ~',
                        hint: 'The ~ symbol represents your home directory.',
                        validation: (input, output) => {
                            return input.trim() === 'cd ~' && 
                                   window.vfs.currentPath === '/home/qa';
                        }
                    },
                    {
                        id: 2,
                        title: 'Create Test File',
                        description: 'Create a file to practice with permissions.',
                        instruction: 'Type <code>echo "Test file" > testfile.txt</code> to create a test file.',
                        expectedCommand: 'echo "Test file" > testfile.txt',
                        hint: 'This creates a file with some content.',
                        validation: (input, output) => {
                            return input.includes('echo') && input.includes('>') && 
                                   window.vfs.exists('/home/qa/testfile.txt');
                        }
                    },
                    {
                        id: 3,
                        title: 'Check File Permissions',
                        description: 'See the current permissions of your test file.',
                        instruction: 'Type <code>ls -l testfile.txt</code> to see detailed file information.',
                        expectedCommand: 'ls -l testfile.txt',
                        hint: 'Look at the permission string at the beginning of the line.',
                        validation: (input, output) => {
                            return input.trim() === 'ls -l testfile.txt' && 
                                   output.includes('-rw-r--r--');
                        }
                    },
                    {
                        id: 4,
                        title: 'Make File Executable',
                        description: 'Add execute permission to the file.',
                        instruction: 'Type <code>chmod +x testfile.txt</code> to make the file executable.',
                        expectedCommand: 'chmod +x testfile.txt',
                        hint: 'The +x adds execute permission for all users.',
                        validation: (input, output) => {
                            const item = window.vfs.getItem('/home/qa/testfile.txt');
                            return input.trim() === 'chmod +x testfile.txt' && 
                                   item && item.permissions.includes('x');
                        }
                    },
                    {
                        id: 5,
                        title: 'Verify Permission Change',
                        description: 'Check that the permissions have changed.',
                        instruction: 'Type <code>ls -l testfile.txt</code> again to see the updated permissions.',
                        expectedCommand: 'ls -l testfile.txt',
                        hint: 'You should now see x characters in the permission string.',
                        validation: (input, output) => {
                            return input.trim() === 'ls -l testfile.txt' && 
                                   output.includes('x');
                        }
                    },
                    {
                        id: 6,
                        title: 'Change File Ownership',
                        description: 'Change the owner of the file (simulated).',
                        instruction: 'Type <code>chown root testfile.txt</code> to change ownership to root.',
                        expectedCommand: 'chown root testfile.txt',
                        hint: 'The chown command changes file ownership.',
                        validation: (input, output) => {
                            const item = window.vfs.getItem('/home/qa/testfile.txt');
                            return input.trim() === 'chown root testfile.txt' && 
                                   item && item.owner === 'root';
                        }
                    }
                ]
            },
            process_management: {
                id: 'process_management',
                title: 'Process Management',
                description: 'Learn to view and manage system processes.',
                difficulty: 'Intermediate',
                estimatedTime: '10 minutes',
                steps: [
                    {
                        id: 1,
                        title: 'View Running Processes',
                        description: 'See what processes are currently running.',
                        instruction: 'Type <code>ps</code> to see running processes.',
                        expectedCommand: 'ps',
                        hint: 'The ps command shows running processes.',
                        validation: (input, output) => {
                            return input.trim() === 'ps' && output.includes('PID');
                        }
                    },
                    {
                        id: 2,
                        title: 'View All Processes',
                        description: 'See all processes in the system.',
                        instruction: 'Type <code>ps aux</code> to see all processes with detailed information.',
                        expectedCommand: 'ps aux',
                        hint: 'The aux flags show all processes with user and CPU/memory info.',
                        validation: (input, output) => {
                            return input.trim() === 'ps aux' && 
                                   output.includes('bash') && output.includes('apache2');
                        }
                    },
                    {
                        id: 3,
                        title: 'View System Resources',
                        description: 'Check system resource usage.',
                        instruction: 'Type <code>top</code> to see real-time process information.',
                        expectedCommand: 'top',
                        hint: 'The top command shows processes sorted by resource usage.',
                        validation: (input, output) => {
                            return input.trim() === 'top' && 
                                   output.includes('load average') && output.includes('%CPU');
                        }
                    },
                    {
                        id: 4,
                        title: 'Check Memory Usage',
                        description: 'See how much memory is being used.',
                        instruction: 'Type <code>free -h</code> to see memory usage in human-readable format.',
                        expectedCommand: 'free -h',
                        hint: 'The free command shows memory usage, -h makes it human-readable.',
                        validation: (input, output) => {
                            return input.trim() === 'free -h' && 
                                   output.includes('Mem:') && output.includes('total');
                        }
                    },
                    {
                        id: 5,
                        title: 'Check Disk Usage',
                        description: 'See filesystem disk space usage.',
                        instruction: 'Type <code>df -h</code> to see disk usage in human-readable format.',
                        expectedCommand: 'df -h',
                        hint: 'The df command shows filesystem disk space usage.',
                        validation: (input, output) => {
                            return input.trim() === 'df -h' && 
                                   output.includes('Filesystem') && output.includes('Size');
                        }
                    },
                    {
                        id: 6,
                        title: 'Check System Uptime',
                        description: 'See how long the system has been running.',
                        instruction: 'Type <code>uptime</code> to see system uptime and load.',
                        expectedCommand: 'uptime',
                        hint: 'The uptime command shows system uptime and load averages.',
                        validation: (input, output) => {
                            return input.trim() === 'uptime' && 
                                   output.includes('up') && output.includes('load average');
                        }
                    }
                ]
            },
            advanced_search: {
                id: 'advanced_search',
                title: 'Advanced File Search',
                description: 'Master file searching with find, grep, and pipes.',
                difficulty: 'Advanced',
                estimatedTime: '20 minutes',
                steps: [
                    {
                        id: 1,
                        title: 'Find Files by Name',
                        description: 'Search for files with specific names.',
                        instruction: 'Type <code>find /home -name "*.txt"</code> to find all .txt files.',
                        expectedCommand: 'find /home -name "*.txt"',
                        hint: 'The find command can search by filename pattern.',
                        validation: (input, output) => {
                            return input.includes('find /home -name "*.txt"') && 
                                   output.includes('.txt');
                        }
                    },
                    {
                        id: 2,
                        title: 'Find Files by Type',
                        description: 'Search for files of a specific type.',
                        instruction: 'Type <code>find /var -type f</code> to find only regular files.',
                        expectedCommand: 'find /var -type f',
                        hint: 'The -type f option finds only regular files (not directories).',
                        validation: (input, output) => {
                            return input.trim() === 'find /var -type f' && 
                                   output.includes('/var/log/system.log');
                        }
                    },
                    {
                        id: 3,
                        title: 'Search File Contents',
                        description: 'Search for text within files.',
                        instruction: 'Type <code>grep -r "ERROR" /var/log</code> to recursively search for "ERROR".',
                        expectedCommand: 'grep -r "ERROR" /var/log',
                        hint: 'The -r flag makes grep search recursively through directories.',
                        validation: (input, output) => {
                            return input.includes('grep -r "ERROR" /var/log') && 
                                   output.includes('ERROR');
                        }
                    },
                    {
                        id: 4,
                        title: 'Combine Commands with Pipes',
                        description: 'Use pipes to combine multiple commands.',
                        instruction: 'Type <code>ls -la | grep "txt"</code> to list files and filter for .txt files.',
                        expectedCommand: 'ls -la | grep "txt"',
                        hint: 'The pipe | passes output from the first command to the second.',
                        validation: (input, output) => {
                            return input.includes('ls -la | grep "txt"') && input.includes('|');
                        }
                    },
                    {
                        id: 5,
                        title: 'Count Search Results',
                        description: 'Count how many matches you find.',
                        instruction: 'Type <code>grep "INFO" /var/log/app.log | wc -l</code> to count INFO messages.',
                        expectedCommand: 'grep "INFO" /var/log/app.log | wc -l',
                        hint: 'This pipes grep results to wc -l which counts lines.',
                        validation: (input, output) => {
                            return input.includes('grep "INFO" /var/log/app.log | wc -l') && 
                                   input.includes('|') && /^\d+$/.test(output.trim());
                        }
                    },
                    {
                        id: 6,
                        title: 'Save Search Results',
                        description: 'Save your search results to a file.',
                        instruction: 'Type <code>grep "ERROR" /var/log/app.log > ~/error_log.txt</code> to save errors.',
                        expectedCommand: 'grep "ERROR" /var/log/app.log > ~/error_log.txt',
                        hint: 'The > redirects output to a file instead of the screen.',
                        validation: (input, output) => {
                            return input.includes('grep "ERROR" /var/log/app.log > ~/error_log.txt') && 
                                   window.vfs.exists('/home/qa/error_log.txt');
                        }
                    }
                ]
            }
        };
    }

    startLesson(lessonId) {
        const lesson = this.lessons[lessonId];
        if (!lesson) {
            throw new Error(`Lesson not found: ${lessonId}`);
        }

        this.currentLesson = lesson;
        this.currentStep = 0;

        // Show lesson content in side panel
        this.showLessonPanel();
        this.displayCurrentStep();
    }

    showLessonPanel() {
        const sidePanel = document.getElementById('sidePanel');
        const panelTitle = document.getElementById('panelTitle');
        const panelContent = document.getElementById('panelContent');

        if (sidePanel) {
            sidePanel.classList.remove('hidden');
        }
        if (panelTitle) {
            panelTitle.textContent = 'Guided Lesson';
        }

        this.renderLessonContent(panelContent);
    }

    renderLessonContent(container) {
        if (!this.currentLesson) return;

        container.innerHTML = `
            <div class="lesson-header">
                <div class="lesson-nav-top">
                    <button id="backToLessonsBtn" class="control-btn secondary">← Back to Lessons</button>
                </div>
                <h3>${this.currentLesson.title}</h3>
                <p class="lesson-info">
                    <strong>Difficulty:</strong> ${this.currentLesson.difficulty}<br>
                    <strong>Estimated Time:</strong> ${this.currentLesson.estimatedTime}
                </p>
                <p class="lesson-description">${this.currentLesson.description}</p>
            </div>

            <div id="currentStep" class="current-step">
                <!-- Current step will be rendered here -->
            </div>

            <div class="lesson-controls" id="lessonControlsContainer">
                <!-- Navigation buttons will be rendered here -->
            </div>
        `;

        this.displayCurrentStep();
        this.updateNavigationButtons();
        this.attachLessonEventListeners();
    }

    displayCurrentStep() {
        const currentStepContainer = document.getElementById('currentStep');
        if (!currentStepContainer || !this.currentLesson) return;

        const step = this.currentLesson.steps[this.currentStep];
        
        currentStepContainer.innerHTML = `
            <div class="step-header">
                <h4>Step ${step.id}: ${step.title}</h4>
            </div>
            
            <div class="step-description">
                <p>${step.description}</p>
            </div>
            
            <div class="step-instruction">
                <strong>What to do:</strong>
                <p>${step.instruction}</p>
            </div>
            
            ${step.hint ? `
                <div class="hint-box" id="hintBox" style="display: none;">
                    <h4>💡 Hint</h4>
                    <p>${step.hint}</p>
                </div>
                <button id="showHintBtn" class="control-btn">Show Hint</button>
            ` : ''}
            
            <div id="stepFeedback" class="step-feedback">
                <!-- Feedback will appear here -->
            </div>
        `;

        // Show hint button handler
        const showHintBtn = document.getElementById('showHintBtn');
        if (showHintBtn) {
            showHintBtn.addEventListener('click', () => {
                document.getElementById('hintBox').style.display = 'block';
                showHintBtn.style.display = 'none';
            });
        }

        // Update navigation buttons based on current state
        this.updateNavigationButtons();
    }

    attachLessonEventListeners() {
        // Back to lessons button
        const backBtn = document.getElementById('backToLessonsBtn');
        if (backBtn) {
            backBtn.addEventListener('click', () => this.showLessonMenu());
        }
        
        this.attachNavigationListeners();
    }

    attachNavigationListeners() {
        const prevBtn = document.getElementById('prevStepBtn');
        const nextBtn = document.getElementById('nextStepBtn');
        const nextLessonBtn = document.getElementById('nextLessonBtn');

        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.previousStep());
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextStep());
        }

        if (nextLessonBtn) {
            nextLessonBtn.addEventListener('click', () => this.goToNextLesson());
        }
    }

    validateCommand(input, output) {
        if (!this.currentLesson) return false;

        const step = this.currentLesson.steps[this.currentStep];
        if (!step || !step.validation) return false;

        try {
            const isValid = step.validation(input, output);
            this.showStepFeedback(isValid);
            
            return isValid;
        } catch (error) {
            console.error('Validation error:', error);
            return false;
        }
    }

    showStepFeedback(success) {
        const feedbackContainer = document.getElementById('stepFeedback');
        if (!feedbackContainer) return;

        if (success) {
            feedbackContainer.innerHTML = `
                <div class="feedback success">
                    <strong>✅ Excellent!</strong> You completed this step correctly.
                </div>
            `;
        } else {
            feedbackContainer.innerHTML = `
                <div class="feedback error">
                    <strong>❌ Not quite right.</strong> Try again or use the hint.
                </div>
            `;
        }
    }

    nextStep() {
        if (this.currentStep < this.currentLesson.steps.length - 1) {
            this.currentStep++;
            this.displayCurrentStep();
            this.updateNavigationButtons();
        }
    }

    previousStep() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this.displayCurrentStep();
            this.updateNavigationButtons();
        }
    }

    goToNextLesson() {
        const lessonKeys = Object.keys(this.lessons);
        const currentLessonIndex = lessonKeys.indexOf(this.currentLesson.id);
        
        if (currentLessonIndex < lessonKeys.length - 1) {
            const nextLessonId = lessonKeys[currentLessonIndex + 1];
            this.startLesson(nextLessonId);
        }
    }

    updateNavigationButtons() {
        const controlsContainer = document.getElementById('lessonControlsContainer');
        if (!controlsContainer || !this.currentLesson) return;

        const isFirstStep = this.currentStep === 0;
        const isLastStep = this.currentStep >= this.currentLesson.steps.length - 1;
        
        // Get lesson order for next lesson functionality
        const lessonKeys = Object.keys(this.lessons);
        const currentLessonIndex = lessonKeys.indexOf(this.currentLesson.id);
        const hasNextLesson = currentLessonIndex < lessonKeys.length - 1;
        const nextLessonId = hasNextLesson ? lessonKeys[currentLessonIndex + 1] : null;

        let buttonsHTML = '';

        // Previous button - only show if not on first step
        if (!isFirstStep) {
            buttonsHTML += `
                <button id="prevStepBtn" class="control-btn">
                    Previous
                </button>
            `;
        }

        // Next/Next Lesson button logic
        if (isLastStep && hasNextLesson) {
            // Show Next Lesson button on last step if there's a next lesson
            const nextLesson = this.lessons[nextLessonId];
            buttonsHTML += `
                <button id="nextLessonBtn" class="control-btn primary">
                    Next Lesson: ${nextLesson.title}
                </button>
            `;
        } else if (!isLastStep) {
            // Show regular Next button if not on last step
            buttonsHTML += `
                <button id="nextStepBtn" class="control-btn">
                    Next
                </button>
            `;
        }

        controlsContainer.innerHTML = buttonsHTML;
        
        // Attach event listeners for the new buttons
        this.attachNavigationListeners();
    }

    showLessonComplete() {
        const currentStepContainer = document.getElementById('currentStep');
        if (!currentStepContainer) return;

        currentStepContainer.innerHTML = `
            <div class="lesson-complete">
                <div class="completion-celebration">
                    <h2>🎉 Congratulations!</h2>
                    <p>You have successfully completed the <strong>${this.currentLesson.title}</strong> lesson!</p>
                </div>
                
                <div class="lesson-summary">
                    <h4>What you learned:</h4>
                    <ul>
                        ${this.currentLesson.steps.map(step => 
                            `<li>${step.title}: ${step.description}</li>`
                        ).join('')}
                    </ul>
                </div>
                
                <div class="next-steps">
                    <h4>What's next?</h4>
                    <p>Try another lesson or practice in Free Mode!</p>
                    <button id="chooseLessonBtn" class="control-btn">Choose Another Lesson</button>
                    <button id="freeModeBtn" class="control-btn">Go to Free Mode</button>
                </div>
            </div>
        `;

        // Add event listeners for completion buttons
        document.getElementById('chooseLessonBtn')?.addEventListener('click', () => {
            this.showLessonMenu();
        });

        document.getElementById('freeModeBtn')?.addEventListener('click', () => {
            document.getElementById('freeMode').click();
        });
    }

    showLessonMenu() {
        const sidePanel = document.getElementById('sidePanel');
        const panelTitle = document.getElementById('panelTitle');
        const panelContent = document.getElementById('panelContent');
        
        if (!panelContent) return;

        // Ensure the side panel is visible
        if (sidePanel) {
            sidePanel.classList.remove('hidden');
        }
        if (panelTitle) {
            panelTitle.textContent = 'Guided Lessons';
        }

        let menuHTML = `
            <div class="lesson-menu">
                <h3>Choose a Lesson</h3>
                <p>Select a lesson to start learning Linux commands:</p>
        `;

        for (const [id, lesson] of Object.entries(this.lessons)) {
            menuHTML += `
                <div class="lesson-item" data-lesson-id="${id}">
                    <div class="lesson-title">${lesson.title}</div>
                    <div class="lesson-description">${lesson.description}</div>
                    <div class="lesson-meta">
                        <span class="difficulty">Difficulty: ${lesson.difficulty}</span>
                        <span class="time">⏱️ ${lesson.estimatedTime}</span>
                    </div>
                </div>
            `;
        }

        menuHTML += '</div>';
        panelContent.innerHTML = menuHTML;

        // Add click handlers for lesson items
        panelContent.querySelectorAll('.lesson-item').forEach(item => {
            item.addEventListener('click', () => {
                const lessonId = item.dataset.lessonId;
                this.startLesson(lessonId);
            });
        });
    }
}

// CSS for lesson system (to be added to styles.css)
const additionalLessonStyles = `
.progress-bar {
    width: 100%;
    height: 8px;
    background-color: #333;
    border-radius: 4px;
    margin-top: 0.5rem;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background-color: #00ff88;
    transition: width 0.3s ease;
}

.current-step {
    margin: 1rem 0;
    padding: 1rem;
    background-color: #1f2937;
    border-radius: 6px;
    border-left: 4px solid #00ff88;
}

.step-header h4 {
    color: #00ff88;
    margin-bottom: 0.5rem;
}

.step-description {
    margin-bottom: 1rem;
    color: #d1d5db;
}

.step-instruction {
    background-color: #111827;
    padding: 1rem;
    border-radius: 4px;
    margin-bottom: 1rem;
}

.step-instruction strong {
    color: #00ff88;
}

.step-instruction code {
    background-color: #374151;
    color: #fbbf24;
    padding: 0.2rem 0.4rem;
    border-radius: 3px;
    font-family: 'JetBrains Mono', monospace;
}

.step-feedback {
    margin-top: 1rem;
}

.feedback {
    padding: 0.75rem;
    border-radius: 4px;
    margin-bottom: 0.5rem;
}

.feedback.success {
    background-color: #065f46;
    border: 1px solid #10b981;
    color: #d1fae5;
}

.feedback.error {
    background-color: #7f1d1d;
    border: 1px solid #f87171;
    color: #fecaca;
}

.lesson-controls {
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
    justify-content: center;
}

.lesson-complete {
    text-align: center;
    padding: 2rem 1rem;
}

.completion-celebration h2 {
    color: #00ff88;
    margin-bottom: 1rem;
    font-size: 2rem;
}

.lesson-summary {
    text-align: left;
    margin: 2rem 0;
    background-color: #111827;
    padding: 1rem;
    border-radius: 6px;
}

.lesson-summary h4 {
    color: #00ff88;
    margin-bottom: 0.5rem;
}

.lesson-summary ul {
    list-style: none;
    padding: 0;
}

.lesson-summary li {
    padding: 0.25rem 0;
    color: #d1d5db;
}

.lesson-summary li::before {
    content: "✓ ";
    color: #00ff88;
    font-weight: bold;
}

.lesson-meta {
    display: flex;
    gap: 1rem;
    margin-top: 0.5rem;
    font-size: 0.8rem;
}

.lesson-meta .difficulty {
    color: #fbbf24;
}

.lesson-meta .time {
    color: #60a5fa;
}

.lesson-meta .status {
    color: #00ff88;
}

.lesson-item.completed {
    border-color: #00aa66;
    background-color: #1a2f25;
}

.lesson-item.in-progress {
    border-color: #fbbf24;
    background-color: #2d2614;
}
`;

// Inject additional styles
const lessonStyleSheet = document.createElement('style');
lessonStyleSheet.textContent = additionalLessonStyles;
document.head.appendChild(lessonStyleSheet);

// Make LessonSystem available globally
window.LessonSystem = LessonSystem;
