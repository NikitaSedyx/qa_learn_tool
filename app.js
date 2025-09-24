// Main Application File for Linux QA Playground
class LinuxQAPlayground {
    constructor() {
        this.vfs = window.vfs; // Virtual file system
        this.commandSystem = null;
        this.lessonSystem = null;
        this.currentMode = 'free';
        this.editorOpen = false;
        this.currentEditFile = null;
        
        this.initializeApplication();
    }

    initializeApplication() {
        // Initialize components
        this.commandSystem = new CommandSystem(this.vfs, this);
        this.lessonSystem = new LessonSystem(this, this.commandSystem);

        // Set up event listeners
        this.setupEventListeners();
        
        // Initialize terminal
        this.setupTerminal();
        
        // Set initial focus to terminal input
        this.focusTerminalInput();

        console.log('Linux QA Playground initialized successfully!');
    }

    setupEventListeners() {
        // Mode switching
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchMode(e.target.dataset.mode);
            });
        });

        // Control buttons
        document.getElementById('resetBtn')?.addEventListener('click', () => {
            this.resetApplication();
        });

        // Side panel close button
        document.getElementById('closePanelBtn')?.addEventListener('click', () => {
            this.closeSidePanel();
        });

        // Terminal input
        const terminalInput = document.getElementById('terminalInput');
        terminalInput?.addEventListener('keydown', (e) => {
            this.handleTerminalInput(e);
        });

        // Text editor modal
        document.getElementById('closeEditorBtn')?.addEventListener('click', () => {
            this.closeEditor();
        });

        document.getElementById('editorTextarea')?.addEventListener('keydown', (e) => {
            this.handleEditorInput(e);
        });

        // Window resize handler
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Prevent page reload on form submission
        document.addEventListener('submit', (e) => {
            e.preventDefault();
        });
    }

    setupTerminal() {
        this.terminalHistory = [];
        this.historyIndex = -1;
        this.updatePrompt();
        
        // Add welcome message
        const welcomeOutput = document.querySelector('.welcome-message');
        if (welcomeOutput) {
            welcomeOutput.classList.add('fade-in');
        }
    }

    handleTerminalInput(event) {
        const input = document.getElementById('terminalInput');
        const key = event.key;

        if (key === 'Enter') {
            event.preventDefault();
            const command = input.value.trim();
            
            if (command) {
                this.executeCommand(command);
                input.value = '';
                this.historyIndex = -1;
            }
        } else if (key === 'ArrowUp') {
            event.preventDefault();
            this.navigateHistory('up');
        } else if (key === 'ArrowDown') {
            event.preventDefault();
            this.navigateHistory('down');
        } else if (key === 'Tab') {
            event.preventDefault();
            this.handleTabCompletion(input);
        }
    }

    executeCommand(input) {
        // Add command to terminal display
        this.addOutput(`<span class="command-prompt">${this.getPrompt()}</span> <span class="command-text">${input}</span>`, 'command-line');
        
        // Execute command and get output
        const output = this.commandSystem.execute(input);
        
        // Add output to terminal display
        if (output) {
            this.addOutput(output, 'command-output');
        }
        
        // Validate lesson steps
        if (this.currentMode === 'lesson' && this.lessonSystem.currentLesson) {
            this.lessonSystem.validateCommand(input, output);
        }
        
        // Add to history
        this.terminalHistory.unshift(input);
        if (this.terminalHistory.length > 100) {
            this.terminalHistory.pop();
        }
        
        // Update prompt (in case current directory changed)
        this.updatePrompt();
        
        // Scroll to bottom
        this.scrollToBottom();
    }

    addOutput(content, className = 'command-output') {
        const outputContainer = document.getElementById('terminalOutput');
        const outputElement = document.createElement('div');
        outputElement.className = className;
        outputElement.innerHTML = content;
        outputElement.classList.add('slide-up');
        
        outputContainer.appendChild(outputElement);
        this.scrollToBottom();
    }

    scrollToBottom() {
        const outputContainer = document.getElementById('terminalOutput');
        outputContainer.scrollTop = outputContainer.scrollHeight;
    }

    navigateHistory(direction) {
        const input = document.getElementById('terminalInput');
        
        if (direction === 'up') {
            if (this.historyIndex < this.terminalHistory.length - 1) {
                this.historyIndex++;
                input.value = this.terminalHistory[this.historyIndex];
            }
        } else if (direction === 'down') {
            if (this.historyIndex > 0) {
                this.historyIndex--;
                input.value = this.terminalHistory[this.historyIndex];
            } else if (this.historyIndex === 0) {
                this.historyIndex = -1;
                input.value = '';
            }
        }
        
        // Move cursor to end
        input.setSelectionRange(input.value.length, input.value.length);
    }

    handleTabCompletion(input) {
        const value = input.value;
        const parts = value.split(' ');
        const lastPart = parts[parts.length - 1];
        
        // Simple tab completion for commands
        if (parts.length === 1) {
            const commands = Object.keys(this.commandSystem.commands);
            const matches = commands.filter(cmd => cmd.startsWith(lastPart));
            
            if (matches.length === 1) {
                input.value = matches[0] + ' ';
            } else if (matches.length > 1) {
                this.addOutput(`Available commands: ${matches.join(', ')}`, 'command-output');
            }
        }
        // File/directory completion
        else {
            try {
                const currentDir = this.vfs.currentPath;
                const dirContents = this.vfs.listDirectory(currentDir);
                const matches = dirContents
                    .map(item => item.name)
                    .filter(name => name.startsWith(lastPart));
                
                if (matches.length === 1) {
                    parts[parts.length - 1] = matches[0];
                    input.value = parts.join(' ') + ' ';
                } else if (matches.length > 1) {
                    this.addOutput(`Available: ${matches.join(', ')}`, 'command-output');
                }
            } catch (error) {
                // Ignore completion errors
            }
        }
        
        // Move cursor to end
        input.setSelectionRange(input.value.length, input.value.length);
    }

    getPrompt() {
        const user = 'qa';
        const hostname = 'playground';
        const path = this.vfs.currentPath === '/home/qa' ? '~' : this.vfs.currentPath;
        return `${user}@${hostname}:${path}$`;
    }

    updatePrompt() {
        const promptElement = document.getElementById('prompt');
        if (promptElement) {
            promptElement.textContent = this.getPrompt();
        }
    }

    clearOutput() {
        const outputContainer = document.getElementById('terminalOutput');
        outputContainer.innerHTML = '';
    }

    focusTerminalInput() {
        const input = document.getElementById('terminalInput');
        if (input) {
            input.focus();
        }
    }

    // Mode switching functionality
    switchMode(mode) {
        this.currentMode = mode;
        
        // Update active button
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const activeBtn = document.querySelector(`[data-mode="${mode}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
        
        // Handle mode-specific logic
        switch (mode) {
            case 'free':
                this.closeSidePanel();
                this.updateStatusText('Free Practice Mode - Type any command to explore');
                break;
            case 'lesson':
                this.showSidePanel();
                this.lessonSystem.showLessonMenu();
                this.updateStatusText('Lesson Mode - Choose a lesson to start learning');
                break;
        }
        
        this.focusTerminalInput();
    }

    closeSidePanel() {
        const sidePanel = document.getElementById('sidePanel');
        if (sidePanel) {
            sidePanel.classList.add('hidden');
        }
    }

    showSidePanel() {
        const sidePanel = document.getElementById('sidePanel');
        if (sidePanel) {
            sidePanel.classList.remove('hidden');
        }
    }

    updateStatusText(text) {
        const statusElement = document.getElementById('statusText');
        if (statusElement) {
            statusElement.textContent = text;
        }
    }

    // Text editor functionality
    openEditor(filePath, content) {
        this.currentEditFile = filePath;
        this.editorOpen = true;
        
        const modal = document.getElementById('editorModal');
        const title = document.getElementById('editorTitle');
        const textarea = document.getElementById('editorTextarea');
        
        if (modal && title && textarea) {
            title.textContent = `nano - ${filePath}`;
            textarea.value = content;
            modal.classList.remove('hidden');
            textarea.focus();
        }
    }

    handleEditorInput(event) {
        const key = event.key;
        
        if (event.ctrlKey) {
            if (key === 's') {
                event.preventDefault();
                this.saveEditorContent();
            } else if (key === 'x') {
                event.preventDefault();
                this.closeEditor();
            }
        }
    }

    saveEditorContent() {
        if (!this.currentEditFile) return;
        
        const textarea = document.getElementById('editorTextarea');
        const content = textarea.value;
        
        try {
            this.vfs.writeFile(this.currentEditFile, content);
            this.addOutput(`File saved: ${this.currentEditFile}`, 'success-output');
        } catch (error) {
            this.addOutput(`Error saving file: ${error.message}`, 'error-output');
        }
    }

    closeEditor() {
        const modal = document.getElementById('editorModal');
        if (modal) {
            modal.classList.add('hidden');
        }
        
        this.editorOpen = false;
        this.currentEditFile = null;
        this.focusTerminalInput();
    }

    // Application management
    resetApplication() {
        if (confirm('This will reset the file system and clear all progress. Are you sure?')) {
            // Reset file system
            this.vfs.reset();
            
            // Clear terminal
            this.clearOutput();
            
            // Update prompt
            this.updatePrompt();
            
            // Show reset message
            this.addOutput('System reset to initial state.', 'success-output');
            this.updateStatusText('System reset - Ready for fresh start');
        }
    }

    handleResize() {
        // Handle responsive behavior
        const sidePanel = document.getElementById('sidePanel');
        if (window.innerWidth < 768 && sidePanel && !sidePanel.classList.contains('hidden')) {
            // On small screens, ensure side panel doesn't interfere
            this.focusTerminalInput();
        }
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new LinuxQAPlayground();
});

// Handle focus management
document.addEventListener('click', (e) => {
    // If clicking in terminal area, focus input
    if (e.target.closest('.terminal-container') && !e.target.closest('.side-panel')) {
        const input = document.getElementById('terminalInput');
        if (input && !window.app.editorOpen) {
            setTimeout(() => input.focus(), 10);
        }
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl+L to clear terminal
    if (e.ctrlKey && e.key === 'l' && !window.app.editorOpen) {
        e.preventDefault();
        window.app.commandSystem.execute('clear');
    }
    
    // Escape to close modals/panels
    if (e.key === 'Escape') {
        if (window.app.editorOpen) {
            window.app.closeEditor();
        } else {
            window.app.closeSidePanel();
        }
    }
});

console.log('Linux QA Playground application loaded successfully!');
