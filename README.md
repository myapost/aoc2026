# Advent of Code 2025

My solutions for AoC 2025 using TypeScript and Python.

## Setup

First install Bun:

```bash
# Windows (PowerShell)
powershell -c "irm bun.sh/install.ps1 | iex"

# Windows (npm alternative)
npm install -g bun

# Windows (Chocolatey)
choco install bun

# macOS/Linux
curl -fsSL https://bun.sh/install | bash
```

Then install dependencies:

```bash
bun install

# For Day 10 only:
python -m venv venv
venv\Scripts\activate     # Windows
pip install z3-solver
```

## Running

```bash
# All days
bun ./index.ts

# Individual day
bun run day1/puzzle1.ts
```

## Progress

Days 1-11: ✅ Complete  
Day 12: ⚠️ Part 1 only  
Day 10 uses Python Z3 solver.

## Notes

- Day 10 needs Python setup (see above)
- Some days are slower (Day 9: ~5s, Day 10: ~29s)
- Cross-platform compatible (Windows/Mac/Linux)
