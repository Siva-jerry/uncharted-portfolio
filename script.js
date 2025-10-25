// Add a simple click event to display character name
document.querySelectorAll('.character-card').forEach(card => {
  card.addEventListener('click', function() {
    let name = card.querySelector('h3').textContent;
    alert('Character: ' + name);
  });
});