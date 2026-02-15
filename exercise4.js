// Exercise 4: Arrow Function Bug
// Click the box to add .active class (green outline)

// Bug: Arrow functions inherit 'this' from lexical scope, not the element
// 'this' is undefined in the arrow function, so it throws an error

// Fix: Use event.currentTarget instead of 'this'
// event.currentTarget always refers to the element the listener is attached to

const box = document.querySelector('.box');

box.addEventListener('click', (event) => {
    event.currentTarget.classList.add('active');
});