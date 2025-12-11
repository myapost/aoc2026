from z3 import *

def solve_minimum(button_effects, goals):
    opt = Optimize()
    buttons = [Int(f'b{i}') for i in range(len(button_effects))]
    
    for b in buttons:
        opt.add(b >= 0)
    
    for c, goal in enumerate(goals):
        affecting_buttons = []
        for b in range(len(button_effects)):
            if c in button_effects[b]:
                affecting_buttons.append(buttons[b])
        
        if len(affecting_buttons) == 0:
            opt.add(0 == goal)
        else:
            opt.add(Sum(affecting_buttons) == goal)
    
    opt.minimize(Sum(buttons))
    
    if opt.check() == sat:
        model = opt.model()
        total = sum(model.eval(buttons[i]).as_long() for i in range(len(button_effects)))
        return total
    else:
        return None

if __name__ == "__main__":
    import sys
    import json
    
    data = json.loads(sys.stdin.read())
    result = solve_minimum(data['button_effects'], data['goals'])
    print(result if result is not None else -1)