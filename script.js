// Terminal typing sequence — the single animated element on the page.
document.addEventListener('DOMContentLoaded', () => {
    const commandEl = document.getElementById('typed-command');
    const outputEl = document.getElementById('terminal-output');
    const cursorEl = document.getElementById('cursor');

    const command = 'razercode run --task "migrate auth service to v2"';

    const outputLines = [
        { text: 'Loading repository index (1,284 files) — 0.4s', cls: 'dim', delay: 500 },
        { text: 'Retrieving context: auth service, 12 call sites', cls: 'dim', delay: 700 },
        { text: 'Applying security policy: strict', cls: 'dim', delay: 700 },
        { text: '✓ 14 files changed, 42 tests passing', cls: 'ok', delay: 900 },
        { text: '✓ Pull request ready for review — 3m 12s', cls: 'ok', delay: 600 }
    ];

    let i = 0;

    function typeCommand() {
        if (i < command.length) {
            commandEl.textContent += command[i];
            i++;
            setTimeout(typeCommand, 28 + Math.random() * 40);
        } else {
            setTimeout(printOutput, 600);
        }
    }

    function printOutput(lineIndex = 0) {
        if (lineIndex >= outputLines.length) {
            cursorEl.style.display = 'none';
            return;
        }
        const line = outputLines[lineIndex];
        const el = document.createElement('div');
        el.className = line.cls;
        el.textContent = line.text;
        outputEl.appendChild(el);
        setTimeout(() => printOutput(lineIndex + 1), line.delay);
    }

    setTimeout(typeCommand, 700);
});
