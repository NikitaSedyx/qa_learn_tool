// Command System for Linux QA Playground
class CommandSystem {
    constructor(vfs, terminal) {
        this.vfs = vfs;
        this.terminal = terminal;
        this.aliases = {
            'll': 'ls -l',
            'la': 'ls -a'
        };
        this.lastOutput = '';
    }

    // Command registry with all supported commands
    commands = {
        help: {
            description: 'Show available commands',
            usage: 'help [command]',
            execute: (args) => this.help(args)
        },
        pwd: {
            description: 'Print working directory',
            usage: 'pwd',
            execute: () => this.pwd()
        },
        ls: {
            description: 'List directory contents',
            usage: 'ls [-l] [-a] [directory]',
            execute: (args) => this.ls(args)
        },
        cd: {
            description: 'Change directory',
            usage: 'cd [directory]',
            execute: (args) => this.cd(args)
        },
        find: {
            description: 'Search for files and directories',
            usage: 'find [path] [-name pattern] [-type f|d]',
            execute: (args) => this.find(args)
        },
        tree: {
            description: 'Display directory tree structure',
            usage: 'tree [directory]',
            execute: (args) => this.tree(args)
        },
        cat: {
            description: 'Display file contents',
            usage: 'cat <file>',
            execute: (args) => this.cat(args)
        },
        less: {
            description: 'View file contents page by page',
            usage: 'less <file>',
            execute: (args) => this.less(args)
        },
        head: {
            description: 'Display first lines of file',
            usage: 'head [-n lines] <file>',
            execute: (args) => this.head(args)
        },
        tail: {
            description: 'Display last lines of file',
            usage: 'tail [-n lines] [-f] <file>',
            execute: (args) => this.tail(args)
        },
        grep: {
            description: 'Search text patterns in files',
            usage: 'grep [pattern] <file>',
            execute: (args) => this.grep(args)
        },
        wc: {
            description: 'Count lines, words, and characters',
            usage: 'wc [-l] [-w] [-c] <file>',
            execute: (args) => this.wc(args)
        },
        nano: {
            description: 'Text editor',
            usage: 'nano <file>',
            execute: (args) => this.nano(args)
        },
        vim: {
            description: 'Vi text editor (basic mode)',
            usage: 'vim <file>',
            execute: (args) => this.vim(args)
        },
        cp: {
            description: 'Copy files or directories',
            usage: 'cp <source> <destination>',
            execute: (args) => this.cp(args)
        },
        mv: {
            description: 'Move/rename files or directories',
            usage: 'mv <source> <destination>',
            execute: (args) => this.mv(args)
        },
        rm: {
            description: 'Remove files or directories',
            usage: 'rm [-r] <file/directory>',
            execute: (args) => this.rm(args)
        },
        mkdir: {
            description: 'Create directories',
            usage: 'mkdir <directory>',
            execute: (args) => this.mkdir(args)
        },
        chmod: {
            description: 'Change file permissions',
            usage: 'chmod <permissions> <file>',
            execute: (args) => this.chmod(args)
        },
        chown: {
            description: 'Change file ownership',
            usage: 'chown <owner>[:<group>] <file>',
            execute: (args) => this.chown(args)
        },
        tar: {
            description: 'Archive files',
            usage: 'tar [-c|-x] [-v] [-f archive] [files...]',
            execute: (args) => this.tar(args)
        },
        zip: {
            description: 'Create ZIP archives',
            usage: 'zip <archive.zip> <files...>',
            execute: (args) => this.zip(args)
        },
        unzip: {
            description: 'Extract ZIP archives',
            usage: 'unzip <archive.zip>',
            execute: (args) => this.unzip(args)
        },
        ps: {
            description: 'Display running processes',
            usage: 'ps [aux]',
            execute: (args) => this.ps(args)
        },
        top: {
            description: 'Display system processes (simulated)',
            usage: 'top',
            execute: () => this.top()
        },
        kill: {
            description: 'Terminate processes',
            usage: 'kill [-9] <pid>',
            execute: (args) => this.kill(args)
        },
        df: {
            description: 'Display filesystem disk space usage',
            usage: 'df [-h]',
            execute: (args) => this.df(args)
        },
        du: {
            description: 'Display directory space usage',
            usage: 'du [-h] [directory]',
            execute: (args) => this.du(args)
        },
        free: {
            description: 'Display memory usage',
            usage: 'free [-h]',
            execute: (args) => this.free(args)
        },
        uptime: {
            description: 'Display system uptime',
            usage: 'uptime',
            execute: () => this.uptime()
        },
        ping: {
            description: 'Send ICMP packets to network hosts (simulated)',
            usage: 'ping <hostname>',
            execute: (args) => this.ping(args)
        },
        curl: {
            description: 'Transfer data from servers (simulated)',
            usage: 'curl <url>',
            execute: (args) => this.curl(args)
        },
        wget: {
            description: 'Download files from web (simulated)',
            usage: 'wget <url>',
            execute: (args) => this.wget(args)
        },
        netstat: {
            description: 'Display network connections (simulated)',
            usage: 'netstat [-a] [-n]',
            execute: (args) => this.netstat(args)
        },
        ss: {
            description: 'Display socket statistics (simulated)',
            usage: 'ss [-a] [-n]',
            execute: (args) => this.ss(args)
        },
        clear: {
            description: 'Clear terminal screen',
            usage: 'clear',
            execute: () => this.clear()
        },
        history: {
            description: 'Show command history',
            usage: 'history',
            execute: () => this.history()
        },
        echo: {
            description: 'Display text',
            usage: 'echo <text>',
            execute: (args) => this.echo(args)
        }
    };

    // Execute command with pipe and redirection support
    execute(input) {
        const trimmedInput = input.trim();
        if (!trimmedInput) return '';

        this.vfs.commandHistory.push(trimmedInput);

        // Handle pipes
        if (trimmedInput.includes('|')) {
            return this.handlePipe(trimmedInput);
        }

        // Handle redirection
        if (trimmedInput.includes('>')) {
            return this.handleRedirection(trimmedInput);
        }

        // Execute single command
        return this.executeSingleCommand(trimmedInput);
    }

    executeSingleCommand(input) {
        // Handle aliases
        for (const [alias, command] of Object.entries(this.aliases)) {
            if (input.startsWith(alias)) {
                input = input.replace(alias, command);
                break;
            }
        }

        const parts = this.parseCommand(input);
        const [command, ...args] = parts;

        if (this.commands[command]) {
            try {
                const result = this.commands[command].execute(args);
                this.lastOutput = result;
                return result;
            } catch (error) {
                return `${command}: ${error.message}`;
            }
        } else {
            return `Command not found: ${command}. Type 'help' for available commands.`;
        }
    }

    handlePipe(input) {
        const commands = input.split('|').map(cmd => cmd.trim());
        let output = '';

        for (let i = 0; i < commands.length; i++) {
            if (i === 0) {
                output = this.executeSingleCommand(commands[i]);
            } else {
                // Pass previous output as input to next command
                output = this.executePipeCommand(commands[i], output);
            }
        }

        return output;
    }

    executePipeCommand(command, input) {
        const parts = this.parseCommand(command);
        const [cmd, ...args] = parts;

        // Special handling for common pipe commands
        switch (cmd) {
            case 'grep':
                return this.grepFromInput(args, input);
            case 'wc':
                return this.wcFromInput(args, input);
            case 'head':
                return this.headFromInput(args, input);
            case 'tail':
                return this.tailFromInput(args, input);
            case 'sort':
                return input.split('\n').sort().join('\n');
            default:
                return `${cmd}: command not supported in pipe`;
        }
    }

    handleRedirection(input) {
        const redirectMatch = input.match(/^(.+?)\s*(>>?)\s*(.+)$/);
        if (!redirectMatch) {
            return this.executeSingleCommand(input);
        }

        const [, command, operator, filename] = redirectMatch;
        const output = this.executeSingleCommand(command.trim());
        const append = operator === '>>';

        try {
            this.vfs.writeFile(filename.trim(), output + '\n', append);
            return `Output ${append ? 'appended to' : 'written to'} ${filename.trim()}`;
        } catch (error) {
            return `Redirection failed: ${error.message}`;
        }
    }

    parseCommand(input) {
        const parts = [];
        let current = '';
        let inQuotes = false;
        let quoteChar = '';

        for (let i = 0; i < input.length; i++) {
            const char = input[i];

            if ((char === '"' || char === "'") && !inQuotes) {
                inQuotes = true;
                quoteChar = char;
            } else if (char === quoteChar && inQuotes) {
                inQuotes = false;
                quoteChar = '';
            } else if (char === ' ' && !inQuotes) {
                if (current) {
                    parts.push(current);
                    current = '';
                }
            } else {
                current += char;
            }
        }

        if (current) {
            parts.push(current);
        }

        return parts;
    }

    // Command implementations
    help(args) {
        if (args.length === 0) {
            let output = 'Available commands:\n\n';
            const categories = {
                'Navigation': ['pwd', 'ls', 'cd', 'find', 'tree'],
                'File Viewing': ['cat', 'less', 'head', 'tail', 'grep', 'wc'],
                'File Operations': ['cp', 'mv', 'rm', 'mkdir', 'chmod', 'chown'],
                'File Editing': ['nano', 'vim'],
                'Archives': ['tar', 'zip', 'unzip'],
                'Process Management': ['ps', 'top', 'kill'],
                'System Info': ['df', 'du', 'free', 'uptime'],
                'Network': ['ping', 'curl', 'wget', 'netstat', 'ss'],
                'Utilities': ['clear', 'history', 'echo', 'help']
            };

            for (const [category, commands] of Object.entries(categories)) {
                output += `${category}:\n  ${commands.join(', ')}\n\n`;
            }
            output += 'Type "help <command>" for detailed usage information.';
            return output;
        } else {
            const command = args[0];
            if (this.commands[command]) {
                return `${command}: ${this.commands[command].description}\nUsage: ${this.commands[command].usage}`;
            } else {
                return `No help available for '${command}'`;
            }
        }
    }

    pwd() {
        return this.vfs.currentPath;
    }

    ls(args) {
        const options = { long: false, all: false };
        const paths = [];

        for (const arg of args) {
            if (arg.startsWith('-')) {
                if (arg.includes('l')) options.long = true;
                if (arg.includes('a')) options.all = true;
            } else {
                paths.push(arg);
            }
        }

        const targetPath = paths.length > 0 ? paths[0] : this.vfs.currentPath;

        try {
            const entries = this.vfs.listDirectory(targetPath, options);

            if (!options.long) {
                return entries.map(entry => {
                    if (entry.type === 'directory') {
                        return `<span class="directory-name">${entry.name}</span>`;
                    } else if (entry.permissions.includes('x')) {
                        return `<span class="executable-name">${entry.name}</span>`;
                    } else {
                        return `<span class="file-name">${entry.name}</span>`;
                    }
                }).join('  ');
            } else {
                let output = '';
                for (const entry of entries) {
                    const perms = `<span class="file-permissions">${entry.permissions}</span>`;
                    const size = `<span class="file-size">${this.vfs.formatSize(entry.size).toString().padStart(8)}</span>`;
                    const date = `<span class="file-date">${this.vfs.formatDate(entry.modified).padStart(12)}</span>`;
                    let name;
                    
                    if (entry.type === 'directory') {
                        name = `<span class="directory-name">${entry.name}</span>`;
                    } else if (entry.permissions.includes('x')) {
                        name = `<span class="executable-name">${entry.name}</span>`;
                    } else {
                        name = `<span class="file-name">${entry.name}</span>`;
                    }

                    output += `${perms} ${entry.owner.padEnd(8)} ${entry.group.padEnd(8)} ${size} ${date} ${name}\n`;
                }
                return output.trim();
            }
        } catch (error) {
            return error.message;
        }
    }

    cd(args) {
        let targetPath = args.length > 0 ? args[0] : '/home/qa';
        
        // Handle special cases
        if (targetPath === '~') {
            targetPath = '/home/qa';
        } else if (targetPath === '-') {
            targetPath = this.vfs.previousPath || this.vfs.currentPath;
        }

        const normalizedPath = this.vfs.normalizePath(targetPath);

        if (!this.vfs.exists(normalizedPath)) {
            return `cd: ${targetPath}: No such file or directory`;
        }

        if (!this.vfs.isDirectory(normalizedPath)) {
            return `cd: ${targetPath}: Not a directory`;
        }

        this.vfs.previousPath = this.vfs.currentPath;
        this.vfs.currentPath = normalizedPath;
        this.terminal.updatePrompt();
        return '';
    }

    find(args) {
        let searchPath = '/';
        let namePattern = '';
        let typeFilter = '';

        for (let i = 0; i < args.length; i++) {
            const arg = args[i];
            if (arg === '-name' && i + 1 < args.length) {
                namePattern = args[++i];
            } else if (arg === '-type' && i + 1 < args.length) {
                typeFilter = args[++i];
            } else if (!arg.startsWith('-')) {
                searchPath = arg;
            }
        }

        try {
            const results = this.vfs.findFiles(searchPath, namePattern, typeFilter);
            return results.length > 0 ? results.join('\n') : '';
        } catch (error) {
            return error.message;
        }
    }

    tree(args) {
        const startPath = args.length > 0 ? args[0] : this.vfs.currentPath;
        
        if (!this.vfs.exists(startPath)) {
            return `tree: ${startPath}: No such file or directory`;
        }

        const buildTree = (path, prefix = '', isLast = true) => {
            const item = this.vfs.getItem(path);
            if (!item) return '';

            const name = this.vfs.getBaseName(path) || path;
            let result = prefix + (isLast ? '└── ' : '├── ') + name + '\n';

            if (item.type === 'directory' && item.contents) {
                const entries = Object.keys(item.contents);
                entries.forEach((entry, index) => {
                    const isLastEntry = index === entries.length - 1;
                    const newPrefix = prefix + (isLast ? '    ' : '│   ');
                    result += buildTree(this.vfs.joinPaths(path, entry), newPrefix, isLastEntry);
                });
            }

            return result;
        };

        const rootName = this.vfs.getBaseName(startPath) || startPath;
        let output = rootName + '\n';
        
        const item = this.vfs.getItem(startPath);
        if (item && item.type === 'directory' && item.contents) {
            const entries = Object.keys(item.contents);
            entries.forEach((entry, index) => {
                const isLast = index === entries.length - 1;
                output += buildTree(this.vfs.joinPaths(startPath, entry), '', isLast);
            });
        }

        return output.trim();
    }

    cat(args) {
        if (args.length === 0) {
            return 'cat: missing file operand';
        }

        const results = [];
        for (const filePath of args) {
            try {
                const content = this.vfs.readFile(filePath);
                results.push(content);
            } catch (error) {
                results.push(error.message);
            }
        }

        return results.join('\n');
    }

    less(args) {
        if (args.length === 0) {
            return 'less: missing file operand';
        }

        try {
            const content = this.vfs.readFile(args[0]);
            const lines = content.split('\n');
            
            if (lines.length <= 20) {
                return content;
            } else {
                return lines.slice(0, 20).join('\n') + '\n\n(Press Space for more, q to quit) [Simulated - showing first 20 lines]';
            }
        } catch (error) {
            return error.message;
        }
    }

    head(args) {
        let lines = 10;
        let filePath = null;

        for (let i = 0; i < args.length; i++) {
            if (args[i] === '-n' && i + 1 < args.length) {
                lines = parseInt(args[++i]) || 10;
            } else if (!args[i].startsWith('-')) {
                filePath = args[i];
            }
        }

        if (!filePath) {
            return 'head: missing file operand';
        }

        try {
            const content = this.vfs.readFile(filePath);
            return content.split('\n').slice(0, lines).join('\n');
        } catch (error) {
            return error.message;
        }
    }

    headFromInput(args, input) {
        let lines = 10;
        
        for (let i = 0; i < args.length; i++) {
            if (args[i] === '-n' && i + 1 < args.length) {
                lines = parseInt(args[++i]) || 10;
            }
        }

        return input.split('\n').slice(0, lines).join('\n');
    }

    tail(args) {
        let lines = 10;
        let follow = false;
        let filePath = null;

        for (let i = 0; i < args.length; i++) {
            if (args[i] === '-n' && i + 1 < args.length) {
                lines = parseInt(args[++i]) || 10;
            } else if (args[i] === '-f') {
                follow = true;
            } else if (!args[i].startsWith('-')) {
                filePath = args[i];
            }
        }

        if (!filePath) {
            return 'tail: missing file operand';
        }

        try {
            const content = this.vfs.readFile(filePath);
            const result = content.split('\n').slice(-lines).join('\n');
            
            if (follow) {
                return result + '\n\n[Following file - Press Ctrl+C to stop] (Simulated)';
            }
            
            return result;
        } catch (error) {
            return error.message;
        }
    }

    tailFromInput(args, input) {
        let lines = 10;
        
        for (let i = 0; i < args.length; i++) {
            if (args[i] === '-n' && i + 1 < args.length) {
                lines = parseInt(args[++i]) || 10;
            }
        }

        return input.split('\n').slice(-lines).join('\n');
    }

    grep(args) {
        if (args.length < 2) {
            return 'grep: missing pattern or file';
        }

        const pattern = args[0];
        const filePath = args[1];

        try {
            const content = this.vfs.readFile(filePath);
            return this.grepFromInput([pattern], content);
        } catch (error) {
            return error.message;
        }
    }

    grepFromInput(args, input) {
        if (args.length === 0) {
            return 'grep: missing pattern';
        }

        const pattern = args[0];
        const regex = new RegExp(pattern, 'i');
        
        return input.split('\n')
            .filter(line => regex.test(line))
            .join('\n');
    }

    wc(args) {
        let showLines = false;
        let showWords = false;
        let showChars = false;
        let filePath = null;

        if (args.length === 0) {
            showLines = showWords = showChars = true;
        }

        for (const arg of args) {
            if (arg === '-l') showLines = true;
            else if (arg === '-w') showWords = true;
            else if (arg === '-c') showChars = true;
            else if (!arg.startsWith('-')) filePath = arg;
        }

        if (!showLines && !showWords && !showChars) {
            showLines = showWords = showChars = true;
        }

        if (!filePath) {
            return 'wc: missing file operand';
        }

        try {
            const content = this.vfs.readFile(filePath);
            return this.wcFromInput(args, content);
        } catch (error) {
            return error.message;
        }
    }

    wcFromInput(args, input) {
        const lines = input.split('\n').length;
        const words = input.split(/\s+/).filter(word => word.length > 0).length;
        const chars = input.length;

        let result = [];
        let showAll = args.length === 0;

        if (showAll || args.includes('-l')) result.push(lines.toString());
        if (showAll || args.includes('-w')) result.push(words.toString());
        if (showAll || args.includes('-c')) result.push(chars.toString());

        return result.join(' ');
    }

    nano(args) {
        if (args.length === 0) {
            return 'nano: missing file operand';
        }

        const filePath = args[0];
        let content = '';

        try {
            if (this.vfs.exists(filePath)) {
                content = this.vfs.readFile(filePath);
            }
        } catch (error) {
            // File doesn't exist, start with empty content
        }

        // Open the text editor modal
        this.terminal.openEditor(filePath, content);
        return `Opening ${filePath} in nano editor...`;
    }

    vim(args) {
        return this.nano(args); // Use same editor for simplicity
    }

    cp(args) {
        if (args.length < 2) {
            return 'cp: missing file operand';
        }

        const source = args[0];
        const dest = args[1];

        try {
            this.vfs.copyItem(source, dest);
            return '';
        } catch (error) {
            return error.message;
        }
    }

    mv(args) {
        if (args.length < 2) {
            return 'mv: missing file operand';
        }

        const source = args[0];
        const dest = args[1];

        try {
            this.vfs.moveItem(source, dest);
            return '';
        } catch (error) {
            return error.message;
        }
    }

    rm(args) {
        if (args.length === 0) {
            return 'rm: missing operand';
        }

        let recursive = false;
        const files = [];

        for (const arg of args) {
            if (arg === '-r' || arg === '-rf') {
                recursive = true;
            } else if (!arg.startsWith('-')) {
                files.push(arg);
            }
        }

        for (const file of files) {
            try {
                if (this.vfs.isDirectory(file) && !recursive) {
                    return `rm: cannot remove '${file}': Is a directory`;
                }
                this.vfs.deleteItem(file);
            } catch (error) {
                return error.message;
            }
        }

        return '';
    }

    mkdir(args) {
        if (args.length === 0) {
            return 'mkdir: missing operand';
        }

        for (const dir of args) {
            try {
                this.vfs.createDirectory(dir);
            } catch (error) {
                return error.message;
            }
        }

        return '';
    }

    chmod(args) {
        if (args.length < 2) {
            return 'chmod: missing operand';
        }

        const permissions = args[0];
        const filePath = args[1];

        try {
            const item = this.vfs.getItem(filePath);
            if (!item) {
                throw new Error(`No such file or directory: ${filePath}`);
            }
            
            // Simple permission change simulation
            item.permissions = permissions;
            item.modified = new Date();
            return '';
        } catch (error) {
            return error.message;
        }
    }

    chown(args) {
        if (args.length < 2) {
            return 'chown: missing operand';
        }

        const ownership = args[0];
        const filePath = args[1];
        const [owner, group] = ownership.split(':');

        try {
            const item = this.vfs.getItem(filePath);
            if (!item) {
                throw new Error(`No such file or directory: ${filePath}`);
            }
            
            item.owner = owner;
            if (group) item.group = group;
            item.modified = new Date();
            return '';
        } catch (error) {
            return error.message;
        }
    }

    tar(args) {
        // Simplified tar implementation
        if (args.length < 2) {
            return 'tar: missing arguments';
        }

        let create = false, extract = false, verbose = false, filename = '';
        const files = [];

        for (let i = 0; i < args.length; i++) {
            const arg = args[i];
            if (arg.includes('c')) create = true;
            if (arg.includes('x')) extract = true;
            if (arg.includes('v')) verbose = true;
            if (arg.includes('f') && i + 1 < args.length) {
                filename = args[++i];
            } else if (!arg.startsWith('-')) {
                files.push(arg);
            }
        }

        if (create) {
            const content = `Archive created with files: ${files.join(', ')}`;
            try {
                this.vfs.createFile(filename, content);
                return verbose ? `Created archive ${filename}` : '';
            } catch (error) {
                return error.message;
            }
        } else if (extract) {
            return `Extracted archive ${filename} (simulated)`;
        }

        return 'tar: invalid operation';
    }

    zip(args) {
        if (args.length < 2) {
            return 'zip: missing arguments';
        }

        const archive = args[0];
        const files = args.slice(1);

        try {
            const content = `ZIP archive containing: ${files.join(', ')}`;
            this.vfs.createFile(archive, content);
            return `  adding: ${files.join(', ')} (stored)`;
        } catch (error) {
            return error.message;
        }
    }

    unzip(args) {
        if (args.length === 0) {
            return 'unzip: missing archive name';
        }

        const archive = args[0];
        
        if (!this.vfs.exists(archive)) {
            return `unzip: cannot find ${archive}`;
        }

        return `Archive: ${archive}\n  inflating: file1.txt\n  inflating: file2.txt\n(simulated extraction)`;
    }

    ps(args) {
        const processes = this.vfs.getProcesses();
        let showAll = args.includes('aux') || args.includes('a');

        let output = 'PID   PPID  CPU%  MEM%  STAT  CMD\n';
        
        for (const proc of processes) {
            if (!showAll && proc.name === 'kernel') continue;
            
            output += `${proc.pid.toString().padStart(5)} `;
            output += `${proc.ppid.toString().padStart(5)} `;
            output += `${proc.cpu.toFixed(1).padStart(5)} `;
            output += `${proc.mem.toFixed(1).padStart(5)} `;
            output += `${proc.status.padStart(5)} `;
            output += `${proc.name}\n`;
        }

        return output.trim();
    }

    top() {
        const sysInfo = this.vfs.getSystemInfo();
        const processes = this.vfs.getProcesses().slice(0, 10);

        let output = `top - ${new Date().toLocaleTimeString()} up ${sysInfo.uptime}, ${sysInfo.users} users, load average: ${sysInfo.loadAverage.join(', ')}\n`;
        output += `Tasks: ${this.vfs.getProcesses().length} total\n`;
        output += `%Cpu(s):  5.2 us,  2.1 sy,  0.0 ni, 92.7 id,  0.0 wa,  0.0 hi,  0.0 si,  0.0 st\n`;
        output += `MiB Mem : ${sysInfo.memory.total} total, ${sysInfo.memory.free} free, ${sysInfo.memory.used} used, ${sysInfo.memory.cached} buff/cache\n\n`;
        output += 'PID   USER      PR  NI    VIRT    RES    SHR S  %CPU %MEM     TIME+ COMMAND\n';

        for (const proc of processes) {
            output += `${proc.pid.toString().padStart(5)} `;
            output += `qa        20   0  `;
            output += `${Math.floor(Math.random() * 100000).toString().padStart(7)} `;
            output += `${Math.floor(Math.random() * 10000).toString().padStart(6)} `;
            output += `${Math.floor(Math.random() * 1000).toString().padStart(6)} `;
            output += `${proc.status} `;
            output += `${proc.cpu.toFixed(1).padStart(5)} `;
            output += `${proc.mem.toFixed(1).padStart(4)} `;
            output += `   0:00.${Math.floor(Math.random() * 100).toString().padStart(2, '0')} `;
            output += `${proc.name}\n`;
        }

        return output.trim() + '\n\n[Press q to quit] (Simulated)';
    }

    kill(args) {
        if (args.length === 0) {
            return 'kill: missing pid';
        }

        let signal = 'TERM';
        let pid = null;

        for (const arg of args) {
            if (arg === '-9') {
                signal = 'KILL';
            } else if (!arg.startsWith('-')) {
                pid = parseInt(arg);
            }
        }

        if (!pid) {
            return 'kill: missing pid';
        }

        if (this.vfs.removeProcess(pid)) {
            return '';
        } else {
            return `kill: (${pid}) - No such process`;
        }
    }

    df(args) {
        const sysInfo = this.vfs.getSystemInfo();
        const humanReadable = args.includes('-h');

        let output = 'Filesystem      Size  Used Avail Use% Mounted on\n';
        output += `${sysInfo.disk.filesystem.padEnd(15)} `;
        output += `${sysInfo.disk.size.padStart(5)} `;
        output += `${sysInfo.disk.used.padStart(5)} `;
        output += `${sysInfo.disk.available.padStart(5)} `;
        output += `${sysInfo.disk.usePercent.padStart(4)} `;
        output += `${sysInfo.disk.mountedOn}`;

        return output;
    }

    du(args) {
        let path = this.vfs.currentPath;
        let humanReadable = args.includes('-h');

        for (const arg of args) {
            if (!arg.startsWith('-')) {
                path = arg;
                break;
            }
        }

        // Simulated disk usage calculation
        const calculateSize = (itemPath) => {
            const item = this.vfs.getItem(itemPath);
            if (!item) return 0;
            
            if (item.type === 'file') {
                return item.size;
            } else if (item.type === 'directory') {
                let total = 4096; // Directory itself
                for (const child of Object.keys(item.contents)) {
                    total += calculateSize(this.vfs.joinPaths(itemPath, child));
                }
                return total;
            }
            return 0;
        };

        const size = calculateSize(path);
        const sizeStr = humanReadable ? this.vfs.formatSize(size) : Math.ceil(size / 1024).toString();
        
        return `${sizeStr}\t${path}`;
    }

    free(args) {
        const sysInfo = this.vfs.getSystemInfo();
        const humanReadable = args.includes('-h');

        let output = '               total        used        free      shared  buff/cache   available\n';
        output += `Mem:        ${sysInfo.memory.total.padStart(11)} `;
        output += `${sysInfo.memory.used.padStart(11)} `;
        output += `${sysInfo.memory.free.padStart(11)} `;
        output += `${sysInfo.memory.shared.padStart(11)} `;
        output += `${sysInfo.memory.cached.padStart(11)} `;
        output += `${(parseInt(sysInfo.memory.free) + parseInt(sysInfo.memory.cached)).toString().padStart(11)}M`;

        return output;
    }

    uptime() {
        const sysInfo = this.vfs.getSystemInfo();
        const now = new Date();
        return `${now.toLocaleTimeString()} up ${sysInfo.uptime}, ${sysInfo.users} users, load average: ${sysInfo.loadAverage.join(', ')}`;
    }

    ping(args) {
        if (args.length === 0) {
            return 'ping: missing host';
        }

        const host = args[0];
        let output = `PING ${host} (192.168.1.1) 56(84) bytes of data.\n`;
        
        for (let i = 1; i <= 4; i++) {
            const time = (Math.random() * 50 + 10).toFixed(3);
            output += `64 bytes from ${host} (192.168.1.1): icmp_seq=${i} ttl=64 time=${time} ms\n`;
        }
        
        output += `\n--- ${host} ping statistics ---\n`;
        output += `4 packets transmitted, 4 received, 0% packet loss, time 3003ms\n`;
        output += `rtt min/avg/max/mdev = 15.234/32.456/45.678/12.345 ms`;

        return output;
    }

    curl(args) {
        if (args.length === 0) {
            return 'curl: try \'curl --help\' for more information';
        }

        const url = args[0];
        return `<!DOCTYPE html>\n<html>\n<head><title>Example Response</title></head>\n<body>\n<h1>Simulated HTTP Response</h1>\n<p>URL: ${url}</p>\n<p>This is a simulated response from curl.</p>\n</body>\n</html>`;
    }

    wget(args) {
        if (args.length === 0) {
            return 'wget: missing URL';
        }

        const url = args[0];
        const filename = url.split('/').pop() || 'index.html';
        
        try {
            const content = `Downloaded content from ${url}`;
            this.vfs.createFile(filename, content);
            return `--${new Date().toISOString()}--  ${url}\nResolving example.com... 93.184.216.34\nConnecting to example.com|93.184.216.34|:80... connected.\nHTTP request sent, awaiting response... 200 OK\nLength: 1256 (1.2K) [text/html]\nSaving to: '${filename}'\n\n${filename}         100%[===================>]   1.23K  --.-KB/s    in 0s\n\n${new Date().toISOString()} (6.91 MB/s) - '${filename}' saved [1256/1256]`;
        } catch (error) {
            return error.message;
        }
    }

    netstat(args) {
        let output = 'Active Internet connections\n';
        output += 'Proto Recv-Q Send-Q Local Address           Foreign Address         State\n';
        
        const connections = [
            'tcp        0      0 0.0.0.0:22              0.0.0.0:*               LISTEN',
            'tcp        0      0 127.0.0.1:3306          0.0.0.0:*               LISTEN',
            'tcp        0      0 0.0.0.0:80              0.0.0.0:*               LISTEN',
            'tcp        0      0 192.168.1.100:80       192.168.1.1:45678       ESTABLISHED',
            'udp        0      0 0.0.0.0:53              0.0.0.0:*                        '
        ];

        return output + connections.join('\n');
    }

    ss(args) {
        let output = 'Netid  State      Recv-Q Send-Q Local Address:Port               Peer Address:Port\n';
        
        const sockets = [
            'tcp    LISTEN     0      128          *:22                       *:*',
            'tcp    LISTEN     0      80           127.0.0.1:3306            *:*',
            'tcp    LISTEN     0      128          *:80                       *:*',
            'tcp    ESTAB      0      0            192.168.1.100:80          192.168.1.1:45678',
            'udp    UNCONN     0      0            *:53                       *:*'
        ];

        return output + sockets.join('\n');
    }

    clear() {
        this.terminal.clearOutput();
        return '';
    }

    history() {
        return this.vfs.commandHistory
            .map((cmd, index) => `${(index + 1).toString().padStart(5)}  ${cmd}`)
            .join('\n');
    }

    echo(args) {
        return args.join(' ');
    }
}

// Make CommandSystem available globally
window.CommandSystem = CommandSystem;
