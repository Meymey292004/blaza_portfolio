// Function to generate a random hex color
function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Function to change the wrapper's background color
function changeBackgroundColor() {
  const newColor = getRandomColor();
  document.querySelector('.wrapper').style.backgroundColor = newColor;
}

// Event listeners for the buttons
document.getElementById('color1').addEventListener('click', changeBackgroundColor);
document.getElementById('color2').addEventListener('click', changeBackgroundColor);
document.getElementById('color3').addEventListener('click', changeBackgroundColor);
