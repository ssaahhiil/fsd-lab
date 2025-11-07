// Select the button element
const button = document.getElementById('myButton');

// Add a click event listener to the button
button.addEventListener('click', function() {
    alert('Button was clicked!');
});

// You can also add event listeners to other elements
const title = document.getElementById('main-title');
title.addEventListener('mouseover', function() {
    title.style.color = 'red';
});
title.addEventListener('mouseout', function() {
    title.style.color = '';
});