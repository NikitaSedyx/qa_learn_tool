// Virtual File System for Linux QA Playground
class VirtualFileSystem {
    constructor() {
        this.currentPath = '/home/qa';
        this.commandHistory = [];
        this.processes = new Map();
        this.nextPid = 1000;
        this.reset();
    }

    reset() {
        this.fileSystem = {
            '/': {
                type: 'directory',
                permissions: 'drwxr-xr-x',
                owner: 'root',
                group: 'root',
                size: 4096,
                modified: new Date('2024-01-01'),
                contents: {
                    'home': {
                        type: 'directory',
                        permissions: 'drwxr-xr-x',
                        owner: 'root',
                        group: 'root',
                        size: 4096,
                        modified: new Date('2024-01-01'),
                        contents: {
                            'qa': {
                                type: 'directory',
                                permissions: 'drwxr-xr-x',
                                owner: 'qa',
                                group: 'qa',
                                size: 4096,
                                modified: new Date(),
                                contents: {
                                    'documents': {
                                        type: 'directory',
                                        permissions: 'drwxr-xr-x',
                                        owner: 'qa',
                                        group: 'qa',
                                        size: 4096,
                                        modified: new Date(),
                                        contents: {
                                            'readme.txt': {
                                                type: 'file',
                                                permissions: '-rw-r--r--',
                                                owner: 'qa',
                                                group: 'qa',
                                                size: 125,
                                                modified: new Date('2024-01-15'),
                                                content: 'Welcome to the Linux QA Playground!\n\nThis is a safe environment to practice Linux commands.\nFeel free to explore and experiment!'
                                            },
                                            'projects': {
                                                type: 'directory',
                                                permissions: 'drwxr-xr-x',
                                                owner: 'qa',
                                                group: 'qa',
                                                size: 4096,
                                                modified: new Date(),
                                                contents: {}
                                            }
                                        }
                                    },
                                    'scripts': {
                                        type: 'directory',
                                        permissions: 'drwxr-xr-x',
                                        owner: 'qa',
                                        group: 'qa',
                                        size: 4096,
                                        modified: new Date(),
                                        contents: {
                                            'test.sh': {
                                                type: 'file',
                                                permissions: '-rwxr-xr-x',
                                                owner: 'qa',
                                                group: 'qa',
                                                size: 85,
                                                modified: new Date('2024-01-10'),
                                                content: '#!/bin/bash\necho "Hello from test script!"\necho "Current directory: $(pwd)"'
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    'var': {
                        type: 'directory',
                        permissions: 'drwxr-xr-x',
                        owner: 'root',
                        group: 'root',
                        size: 4096,
                        modified: new Date('2024-01-01'),
                        contents: {
                            'log': {
                                type: 'directory',
                                permissions: 'drwxr-xr-x',
                                owner: 'root',
                                group: 'root',
                                size: 4096,
                                modified: new Date(),
                                contents: {
                                    'system.log': {
                                        type: 'file',
                                        permissions: '-rw-r--r--',
                                        owner: 'root',
                                        group: 'root',
                                        size: 2048,
                                        modified: new Date(),
                                        content: 'Jan 01 12:00:01 system: System started\nJan 01 12:01:15 system: Network interface up\nJan 01 12:05:30 system: All services running\nJan 01 12:10:45 apache: Apache started successfully\nJan 01 12:15:22 system: Cron job completed'
                                    },
                                    'app.log': {
                                        type: 'file',
                                        permissions: '-rw-r--r--',
                                        owner: 'www-data',
                                        group: 'www-data',
                                        size: 1024,
                                        modified: new Date(),
                                        content: '[INFO] Application started\n[DEBUG] Loading configuration\n[ERROR] Database connection failed\n[WARN] Retry attempt 1\n[INFO] Database connection restored\n[ERROR] User authentication failed for user: test@example.com\n[INFO] Request processed successfully'
                                    }
                                }
                            },
                            'www': {
                                type: 'directory',
                                permissions: 'drwxr-xr-x',
                                owner: 'www-data',
                                group: 'www-data',
                                size: 4096,
                                modified: new Date(),
                                contents: {
                                    'html': {
                                        type: 'directory',
                                        permissions: 'drwxr-xr-x',
                                        owner: 'www-data',
                                        group: 'www-data',
                                        size: 4096,
                                        modified: new Date(),
                                        contents: {
                                            'index.html': {
                                                type: 'file',
                                                permissions: '-rw-r--r--',
                                                owner: 'www-data',
                                                group: 'www-data',
                                                size: 512,
                                                modified: new Date(),
                                                content: '<!DOCTYPE html>\n<html>\n<head>\n    <title>Welcome</title>\n</head>\n<body>\n    <h1>Welcome to our website!</h1>\n    <p>This is a sample webpage.</p>\n</body>\n</html>'
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    'etc': {
                        type: 'directory',
                        permissions: 'drwxr-xr-x',
                        owner: 'root',
                        group: 'root',
                        size: 4096,
                        modified: new Date('2024-01-01'),
                        contents: {
                            'passwd': {
                                type: 'file',
                                permissions: '-rw-r--r--',
                                owner: 'root',
                                group: 'root',
                                size: 256,
                                modified: new Date('2024-01-01'),
                                content: 'root:x:0:0:root:/root:/bin/bash\nqa:x:1000:1000:QA User:/home/qa:/bin/bash\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin'
                            },
                            'hosts': {
                                type: 'file',
                                permissions: '-rw-r--r--',
                                owner: 'root',
                                group: 'root',
                                size: 158,
                                modified: new Date('2024-01-01'),
                                content: '127.0.0.1\tlocalhost\n127.0.1.1\tplayground\n\n# The following lines are desirable for IPv6 capable hosts\n::1     localhost ip6-localhost ip6-loopback'
                            }
                        }
                    },
                    'tmp': {
                        type: 'directory',
                        permissions: 'drwxrwxrwt',
                        owner: 'root',
                        group: 'root',
                        size: 4096,
                        modified: new Date(),
                        contents: {}
                    },
                    'bin': {
                        type: 'directory',
                        permissions: 'drwxr-xr-x',
                        owner: 'root',
                        group: 'root',
                        size: 4096,
                        modified: new Date('2024-01-01'),
                        contents: {
                            'bash': {
                                type: 'file',
                                permissions: '-rwxr-xr-x',
                                owner: 'root',
                                group: 'root',
                                size: 1113504,
                                modified: new Date('2024-01-01'),
                                content: '[binary file]'
                            },
                            'ls': {
                                type: 'file',
                                permissions: '-rwxr-xr-x',
                                owner: 'root',
                                group: 'root',
                                size: 142144,
                                modified: new Date('2024-01-01'),
                                content: '[binary file]'
                            }
                        }
                    }
                }
            }
        };

        this.currentPath = '/home/qa';
        this.commandHistory = [];
        this.initializeProcesses();
    }

    initializeProcesses() {
        this.processes.clear();
        this.nextPid = 1000;
        
        // Add some default system processes
        const systemProcesses = [
            { name: 'init', pid: 1, ppid: 0, cpu: 0.0, mem: 0.1, status: 'S' },
            { name: 'kernel', pid: 2, ppid: 0, cpu: 0.0, mem: 0.0, status: 'S' },
            { name: 'systemd', pid: 100, ppid: 1, cpu: 0.1, mem: 0.5, status: 'S' },
            { name: 'bash', pid: 1001, ppid: 100, cpu: 0.0, mem: 1.2, status: 'S' },
            { name: 'apache2', pid: 1234, ppid: 1, cpu: 2.1, mem: 5.8, status: 'S' },
            { name: 'mysql', pid: 1456, ppid: 1, cpu: 1.5, mem: 15.2, status: 'S' },
            { name: 'cron', pid: 789, ppid: 1, cpu: 0.0, mem: 0.3, status: 'S' }
        ];

        systemProcesses.forEach(proc => {
            this.processes.set(proc.pid, {
                ...proc,
                startTime: new Date(Date.now() - Math.random() * 3600000) // Random start time within last hour
            });
        });
    }

    // Path manipulation methods
    normalizePath(path) {
        if (!path.startsWith('/')) {
            path = this.joinPaths(this.currentPath, path);
        }
        
        const parts = path.split('/').filter(part => part !== '');
        const normalized = [];
        
        for (const part of parts) {
            if (part === '..') {
                if (normalized.length > 0) {
                    normalized.pop();
                }
            } else if (part !== '.') {
                normalized.push(part);
            }
        }
        
        return '/' + normalized.join('/');
    }

    joinPaths(...paths) {
        return paths
            .filter(path => path)
            .join('/')
            .replace(/\/+/g, '/')
            .replace(/\/$/, '') || '/';
    }

    getParentPath(path) {
        const parts = path.split('/').filter(part => part !== '');
        if (parts.length <= 1) return '/';
        parts.pop();
        return '/' + parts.join('/');
    }

    getBaseName(path) {
        const parts = path.split('/').filter(part => part !== '');
        return parts.length > 0 ? parts[parts.length - 1] : '';
    }

    // File system navigation and query methods
    getItem(path) {
        const normalizedPath = this.normalizePath(path);
        const parts = normalizedPath.split('/').filter(part => part !== '');
        
        let current = this.fileSystem['/'];
        
        for (const part of parts) {
            if (!current.contents || !current.contents[part]) {
                return null;
            }
            current = current.contents[part];
        }
        
        return current;
    }

    exists(path) {
        return this.getItem(path) !== null;
    }

    isDirectory(path) {
        const item = this.getItem(path);
        return item && item.type === 'directory';
    }

    isFile(path) {
        const item = this.getItem(path);
        return item && item.type === 'file';
    }

    // File operations
    createFile(path, content = '', permissions = '-rw-r--r--') {
        const normalizedPath = this.normalizePath(path);
        const parentPath = this.getParentPath(normalizedPath);
        const fileName = this.getBaseName(normalizedPath);
        
        if (!this.isDirectory(parentPath)) {
            throw new Error(`Cannot create file: No such directory: ${parentPath}`);
        }
        
        const parent = this.getItem(parentPath);
        parent.contents[fileName] = {
            type: 'file',
            permissions: permissions,
            owner: 'qa',
            group: 'qa',
            size: content.length,
            modified: new Date(),
            content: content
        };
        
        parent.modified = new Date();
        return true;
    }

    createDirectory(path, permissions = 'drwxr-xr-x') {
        const normalizedPath = this.normalizePath(path);
        const parentPath = this.getParentPath(normalizedPath);
        const dirName = this.getBaseName(normalizedPath);
        
        if (!this.isDirectory(parentPath)) {
            throw new Error(`Cannot create directory: No such directory: ${parentPath}`);
        }
        
        const parent = this.getItem(parentPath);
        if (parent.contents[dirName]) {
            throw new Error(`Cannot create directory: File exists: ${normalizedPath}`);
        }
        
        parent.contents[dirName] = {
            type: 'directory',
            permissions: permissions,
            owner: 'qa',
            group: 'qa',
            size: 4096,
            modified: new Date(),
            contents: {}
        };
        
        parent.modified = new Date();
        return true;
    }

    deleteItem(path) {
        const normalizedPath = this.normalizePath(path);
        const parentPath = this.getParentPath(normalizedPath);
        const itemName = this.getBaseName(normalizedPath);
        
        if (!this.exists(normalizedPath)) {
            throw new Error(`Cannot remove: No such file or directory: ${normalizedPath}`);
        }
        
        const parent = this.getItem(parentPath);
        delete parent.contents[itemName];
        parent.modified = new Date();
        return true;
    }

    copyItem(sourcePath, destPath) {
        const source = this.getItem(sourcePath);
        if (!source) {
            throw new Error(`Cannot copy: No such file or directory: ${sourcePath}`);
        }
        
        const normalizedDestPath = this.normalizePath(destPath);
        
        // If destination is a directory, copy into it with same name
        if (this.isDirectory(normalizedDestPath)) {
            const sourceName = this.getBaseName(sourcePath);
            return this.copyItem(sourcePath, this.joinPaths(normalizedDestPath, sourceName));
        }
        
        const parentPath = this.getParentPath(normalizedDestPath);
        const destName = this.getBaseName(normalizedDestPath);
        
        if (!this.isDirectory(parentPath)) {
            throw new Error(`Cannot copy: No such directory: ${parentPath}`);
        }
        
        const parent = this.getItem(parentPath);
        parent.contents[destName] = JSON.parse(JSON.stringify(source)); // Deep copy
        parent.contents[destName].modified = new Date();
        parent.modified = new Date();
        
        return true;
    }

    moveItem(sourcePath, destPath) {
        this.copyItem(sourcePath, destPath);
        this.deleteItem(sourcePath);
        return true;
    }

    // Directory listing
    listDirectory(path = this.currentPath, options = {}) {
        const item = this.getItem(path);
        if (!item) {
            throw new Error(`ls: cannot access '${path}': No such file or directory`);
        }
        
        if (item.type !== 'directory') {
            return [{ name: this.getBaseName(path), ...item }];
        }
        
        let entries = Object.entries(item.contents).map(([name, data]) => ({
            name,
            ...data
        }));
        
        // Apply options
        if (!options.all) {
            entries = entries.filter(entry => !entry.name.startsWith('.'));
        }
        
        if (options.long) {
            // Sort by name for consistent output
            entries.sort((a, b) => a.name.localeCompare(b.name));
        }
        
        return entries;
    }

    // Content operations
    readFile(path) {
        const item = this.getItem(path);
        if (!item) {
            throw new Error(`cat: ${path}: No such file or directory`);
        }
        
        if (item.type !== 'file') {
            throw new Error(`cat: ${path}: Is a directory`);
        }
        
        return item.content;
    }

    writeFile(path, content, append = false) {
        const item = this.getItem(path);
        
        if (item && item.type === 'directory') {
            throw new Error(`Cannot write to directory: ${path}`);
        }
        
        if (item) {
            // File exists, modify it
            if (append) {
                item.content += content;
            } else {
                item.content = content;
            }
            item.size = item.content.length;
            item.modified = new Date();
        } else {
            // Create new file
            this.createFile(path, content);
        }
        
        return true;
    }

    // Search operations
    findFiles(startPath, name = '', type = '') {
        const results = [];
        
        const searchRecursive = (path) => {
            const item = this.getItem(path);
            if (!item || item.type !== 'directory') return;
            
            for (const [itemName, itemData] of Object.entries(item.contents)) {
                const itemPath = this.joinPaths(path, itemName);
                
                // Check if item matches search criteria
                let matches = true;
                if (name && !itemName.includes(name)) matches = false;
                if (type === 'f' && itemData.type !== 'file') matches = false;
                if (type === 'd' && itemData.type !== 'directory') matches = false;
                
                if (matches) {
                    results.push(itemPath);
                }
                
                // Recurse into directories
                if (itemData.type === 'directory') {
                    searchRecursive(itemPath);
                }
            }
        };
        
        searchRecursive(startPath);
        return results;
    }

    // Process management
    addProcess(name, pid = null) {
        if (pid === null) {
            pid = this.nextPid++;
        }
        
        const process = {
            name,
            pid,
            ppid: 1001, // Parent is bash
            cpu: Math.random() * 10,
            mem: Math.random() * 20,
            status: 'R',
            startTime: new Date()
        };
        
        this.processes.set(pid, process);
        return process;
    }

    removeProcess(pid) {
        return this.processes.delete(pid);
    }

    getProcesses() {
        return Array.from(this.processes.values());
    }

    // System information
    getSystemInfo() {
        return {
            uptime: '2 days, 14:32',
            users: 3,
            loadAverage: [0.25, 0.18, 0.12],
            memory: {
                total: '8192M',
                used: '3456M',
                free: '2890M',
                shared: '128M',
                buffers: '256M',
                cached: '1462M'
            },
            disk: {
                filesystem: '/dev/sda1',
                size: '50G',
                used: '23G',
                available: '25G',
                usePercent: '48%',
                mountedOn: '/'
            }
        };
    }

    // Utility methods
    formatPermissions(perms) {
        return perms;
    }

    formatSize(size) {
        if (size < 1024) return size.toString();
        if (size < 1024 * 1024) return Math.round(size / 1024) + 'K';
        return Math.round(size / (1024 * 1024)) + 'M';
    }

    formatDate(date) {
        const now = new Date();
        const diffMs = now - date;
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) {
            return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        } else if (diffDays < 365) {
            return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
        } else {
            return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' });
        }
    }
}

// Global file system instance
window.vfs = new VirtualFileSystem();
