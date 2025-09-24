# Linux QA Playground

A comprehensive, browser-based Linux command practice environment designed specifically for QA engineers. Practice Linux commands safely in a fully simulated environment with no risk to your actual system.

## 🚀 Features

### Core Functionality
- **Full Linux Command Simulation**: 50+ supported commands including navigation, file operations, system monitoring, and more
- **Realistic File System**: Complete virtual Linux file system with proper permissions, ownership, and directory structure
- **Safe Environment**: Completely isolated - no access to your real files or network

### Learning Modes
1. **Free Practice Mode**: Unrestricted command practice with full file system access
2. **Guided Lessons**: Step-by-step tutorials covering essential Linux skills
3. **Assessment Mode**: Timed challenges to test your knowledge with scoring and feedback

### Supported Commands

#### Navigation
- `pwd` - Print working directory
- `ls [-l] [-a]` - List directory contents
- `cd` - Change directory
- `find` - Search for files and directories
- `tree` - Display directory tree structure

#### File Viewing
- `cat` - Display file contents
- `less` - View file contents page by page
- `head [-n lines]` - Display first lines of file
- `tail [-n lines] [-f]` - Display last lines of file
- `grep` - Search text patterns in files
- `wc [-l] [-w] [-c]` - Count lines, words, and characters

#### File Operations
- `cp` - Copy files or directories
- `mv` - Move/rename files or directories
- `rm [-r]` - Remove files or directories
- `mkdir` - Create directories
- `nano` - Text editor (in-browser)
- `vim` - Vi text editor (basic mode)

#### File Permissions
- `chmod` - Change file permissions
- `chown` - Change file ownership

#### Archives
- `tar [-c|-x] [-v] [-f]` - Archive files
- `zip` - Create ZIP archives
- `unzip` - Extract ZIP archives

#### Process Management
- `ps [aux]` - Display running processes
- `top` - Display system processes (simulated)
- `kill [-9]` - Terminate processes

#### System Information
- `df [-h]` - Display filesystem disk space usage
- `du [-h]` - Display directory space usage
- `free [-h]` - Display memory usage
- `uptime` - Display system uptime

#### Network (Simulated)
- `ping` - Send ICMP packets to network hosts
- `curl` - Transfer data from servers
- `wget` - Download files from web
- `netstat [-a] [-n]` - Display network connections
- `ss [-a] [-n]` - Display socket statistics

#### Utilities
- `clear` - Clear terminal screen
- `history` - Show command history
- `echo` - Display text
- `help` - Show available commands

### Advanced Features
- **Pipe Support**: Use `|` to chain commands (e.g., `ls | grep txt`)
- **Output Redirection**: Use `>` and `>>` to redirect command output to files
- **Tab Completion**: Auto-complete commands and file names
- **Command History**: Navigate through previous commands with arrow keys
- **File Editor**: Built-in text editor with syntax highlighting

## 📚 Learning Content

### Guided Lessons
1. **Basic Navigation** - Learn to navigate the Linux file system
2. **File Operations** - Create, copy, move, and delete files and directories
3. **File Viewing and Search** - Master file viewing and search techniques
4. **File Permissions** - Understand and modify file permissions and ownership
5. **Process Management** - Monitor and manage system processes
6. **Advanced Search** - Master file searching with find, grep, and pipes

### Assessment Challenges
1. **Basic QA Tasks** - Fundamental tasks every QA engineer should master
2. **File Management Assessment** - Test your file and directory management skills
3. **Log Analysis Challenge** - Analyze system logs to identify issues and patterns
4. **System Troubleshooting** - Real-world troubleshooting scenarios

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Architecture**: Modular design with separate systems for:
  - Virtual File System (`filesystem.js`)
  - Command Processing (`commands.js`)
  - Lesson Management (`lessons.js`)
  - Assessment System (`assessment.js`)
  - Main Application (`app.js`)

## 🚀 Getting Started

### Quick Start
1. Open `index.html` in any modern web browser
2. The application will load with the welcome screen
3. Start typing Linux commands to explore!

### Recommended Learning Path
1. Start with **Free Practice Mode** to get familiar with the interface
2. Progress through **Guided Lessons** in order:
   - Basic Navigation
   - File Operations
   - File Viewing and Search
   - File Permissions
   - Process Management
   - Advanced Search
3. Test your skills with **Assessment Mode** challenges

## 💾 Progress Management

### Auto-Save
- Your progress is automatically saved to browser localStorage every 30 seconds
- Progress includes lesson completion, assessment scores, and file system state

### Export/Import
- **Export**: Download your complete progress as a JSON file
- **Import**: Load previously exported progress
- Use this feature to backup progress or transfer between devices

### Reset
- Use the "Reset" button to restore the initial file system state
- This will clear all progress and created files

## 🎯 Educational Value

### For QA Engineers
- **Log Analysis**: Practice finding errors in application logs
- **System Monitoring**: Learn to check system health and performance
- **File Management**: Master file operations essential for QA workflows
- **Troubleshooting**: Develop skills for diagnosing system issues

### For General Linux Learning
- **Safe Practice**: No risk of damaging your actual system
- **Immediate Feedback**: Real-time validation and guidance
- **Comprehensive Coverage**: From basic navigation to advanced system analysis
- **Practical Scenarios**: Real-world examples and challenges

## 🔒 Security & Privacy

- **Fully Offline**: No data sent to external servers
- **Sandboxed Environment**: No access to your real file system
- **Local Storage Only**: Progress saved locally in your browser
- **No Network Access**: Simulated network commands only

## 📱 Browser Compatibility

### Recommended Browsers
- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+

### Mobile Support
- Responsive design works on tablets
- Touch-friendly interface
- Optimized for portrait and landscape orientations

## 🎨 User Interface

### Dark Mode Design
- Professional terminal-like appearance
- Easy on the eyes for extended practice sessions
- Syntax highlighting for better readability

### Responsive Layout
- Desktop-first design with mobile adaptations
- Collapsible side panels for smaller screens
- Touch-friendly controls

## 📊 Assessment Features

### Scoring System
- Points awarded for completing tasks correctly
- Partial credit for incomplete solutions
- Performance tracking across multiple attempts

### Time Management
- Configurable time limits for assessments
- Real-time countdown display
- Automatic submission when time expires

### Detailed Feedback
- Comprehensive results with specific feedback
- Recommendations for improvement
- Progress tracking over time

## 🔧 Customization

### Adding New Commands
The modular architecture makes it easy to extend functionality:
1. Add command definition to `commands.js`
2. Implement command logic
3. Update help system

### Creating New Lessons
1. Define lesson structure in `lessons.js`
2. Add validation logic for each step
3. Include hints and feedback

### Custom Assessments
1. Create assessment definition in `assessment.js`
2. Define tasks and validation criteria
3. Set scoring and time limits

## 🤝 Contributing

This project is designed to be educational and extensible. Potential improvements:
- Additional commands and functionality
- More lesson content
- Advanced assessment scenarios
- Enhanced UI/UX features

## 📄 License

This project is created for educational purposes. Feel free to use, modify, and distribute for learning and training purposes.

## 🙏 Acknowledgments

Inspired by the need for safe, accessible Linux training environments for QA professionals and system administrators.

---

**Ready to start your Linux journey?** Open `index.html` and begin exploring!
