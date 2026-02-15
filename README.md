# Lab 3 – The this Keyword

This lab demonstrates understanding of the JavaScript `this` keyword in various contexts.

## Exercises

### Exercise 1: The Multi-Button Highlight
Goal: Practice using `this` to write one function that works for many elements.
- Creates a `changeColor` function that changes the clicked button's background to yellow
- Attaches the handler to all `.color-btn` buttons using forEach

### Exercise 2: The Data Attribute Reader
Goal: Combine `this` with data-* attributes to build dynamic behaviour.
- Reads the `data-color` attribute from clicked elements
- Applies the color as the element's background

### Exercise 3: The Object Context Challenge
Goal: Understand how to keep `this` pointed at a data object while inside an event handler.
- Creates a CounterApp object with increment/decrement methods
- Uses `.bind()` to maintain the correct `this` context

### Exercise 4: Identifying the Bug
Goal: Debug an arrow function's lexical scoping and learn the `event.currentTarget` escape hatch.
- Explains why arrow functions fail with `this` in event handlers
- Uses `event.currentTarget` to fix the bug without converting to a regular function

## How to Run

1. Open `index.html` in a web browser
2. Each exercise has corresponding JavaScript files (exercise1.js - exercise4.js)
3. All scripts are loaded at once for convenience

## Git Workflow

- Each exercise is on its own branch (exercise-1 through exercise-4)
- All branches are merged into main after completion