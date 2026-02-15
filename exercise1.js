// Exercise 1: The Multi-Button Highlight
// Click any button to turn its background yellow

const buttons = document.querySelectorAll('.color-btn');

function changeColor() {
    // 'this' refers to the clicked button element
    this.style.backgroundColor = 'yellow';
}

buttons.forEach(function(button) {
    button.addEventListener('click', changeColor);
});