//Getting button details and heading from html file
const button = document.getElementById('clickMe');
const heading = document.querySelector('h3');

//listen for a click element
button.addEventListener('click', () => {
    //changing the text back after click
    heading.textContent = 'yuhuuu';
    button.style.backgroundColor = "aqua";
    button.style.color = "purple";
});