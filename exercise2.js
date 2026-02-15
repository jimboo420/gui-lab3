// Exercise 2: The Data Attribute Reader
// Click a swatch to apply its data-color as background

const swatches = document.querySelectorAll('.swatch');

function applyColor() {
    // Read data-color attribute and apply as background
    this.style.backgroundColor = this.dataset.color;
}

swatches.forEach(function(swatch) {
    swatch.addEventListener('click', applyColor);
});