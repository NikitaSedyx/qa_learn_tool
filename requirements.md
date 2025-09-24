
# Linux QA Playground - Requirements

## Purpose
A **local-only**, browser-based client application that allows QA engineers to practice Linux commands safely and interactively — no backend, no user accounts, just a lightweight training tool they can open and use on their machine.

---

## Functional Requirements

### 1. Interactive Terminal (Core Feature)
- Simulated Linux shell interface in the browser.
- Displays a realistic command prompt (e.g., `qa@playground:~$`).
- Processes supported commands and shows simulated outputs.
- Errors should be displayed for unsupported commands.

### 2. Supported Commands

| **Category**             | **Commands to Support**                                                                 |
|-------------------------|---------------------------------------------------------------------------------------|
| **Navigation**          | `pwd`, `ls`, `ls -l`, `ls -a`, `cd`, `find`, `tree`                                  |
| **File Viewing**        | `cat`, `less`, `head`, `tail`, `tail -f` (simulated live log output), `grep`, `wc`   |
| **File Editing**        | `nano` (open simple in-browser text editor), `vim` (optional/simulated basic mode)   |
| **File Operations**     | `cp`, `mv`, `rm`, `mkdir`                                                           |
| **Permissions**         | `chmod`, `chown`, `ls -l` (already listed)                                          |
| **Compression**         | `tar`, `zip`, `unzip` (simulate by creating/extracting dummy files)                 |
| **Process Monitoring**  | `ps`, `top` (simulated output), `kill`, `df`, `du`, `free`, `uptime`                |
| **Networking**          | `ping`, `curl`, `wget`, `netstat`, `ss`, `scp` (mocked output only)                |
| **Automation / Scripting** | Support redirection (`>`, `>>`, `2>&1`), piping (`|`), and very simple `bash` scripts. |

### 3. Guided Lessons (Training Mode)
- Predefined exercises based on the **modules** in the training (e.g., "Navigate to `/var/log` and list files").
- Step-by-step hints and explanation of expected command output.
- Success message after completing each lesson.

### 4. Free Practice Mode
- Users can type any supported command in a sandbox file system.
- Ability to reset file system state to default with a single button.

### 5. Assessment Mode
- Users complete scenario-based tasks (e.g., "Find all errors in `app.log` and save them in `results.txt`").
- Built-in command validator to check if the task was solved correctly.
- Provide instant feedback.

### 6. Offline-First
- Entire app runs in the browser with no internet connection needed after first load.
- Option to export/import progress (JSON file).

---

## Non-Functional Requirements

- **Technology:** Pure front-end (HTML, CSS, JavaScript or React).
- **Security:** Fully sandboxed — no access to real machine files or network.
- **Performance:** Commands execute in <200ms for smooth experience.
- **User Experience:**
  - Clean, terminal-like UI (dark mode by default).
  - Clear feedback for incorrect or unsupported commands.
  - Responsive layout (desktop-first, but usable on tablets).
- **Maintainability:** Easy to extend with new commands and scenarios.
- **Portability:** Should run locally from a static file server or even just double-clicking `index.html`.
