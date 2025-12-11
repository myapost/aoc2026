import sys
import re
import os

# Add the current directory to Python path
sys.path.insert(0, os.path.dirname(__file__))

from z3_solver import solve_minimum

def solve_puzzle2(input_file):
    """Solve Day 10 Puzzle 2"""
    # Make input file path absolute if it's relative
    if not os.path.isabs(input_file):
        input_file = os.path.abspath(input_file)
    
    with open(input_file, 'r') as f:
        lines = f.read().strip().split('\n')
    
    total_presses = 0
    
    for line in lines:
        if not line.strip():
            continue
        
        # Parse button effects and goals
        button_matches = re.findall(r'\(([0-9,\s]*)\)', line)
        goals_match = re.search(r'\{([0-9,\s]+)\}', line)
        
        if not button_matches or not goals_match:
            continue
        
        # Extract button effects
        button_effects = []
        for match in button_matches:
            values = [int(x.strip()) for x in match.split(',') if x.strip()]
            button_effects.append(values)
        
        # Extract goals
        goals = [int(x.strip()) for x in goals_match.group(1).split(',')]
        
        # Solve
        result = solve_minimum(button_effects, goals)
        
        if result is not None:
            total_presses += result
    
    return total_presses

if __name__ == "__main__":
    input_file = sys.argv[1] if len(sys.argv) > 1 else "2025/day10/inputSample.txt"
    answer = solve_puzzle2(input_file)
    print(answer)