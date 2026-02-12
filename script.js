let currentPosition = 0;

function moveSlide(direction) {
    const slider = document.getElementById('mainSlider');
    const cards = document.querySelectorAll('.project-card');
    if (cards.length === 0) return;
    
    const cardWidth = cards[0].offsetWidth + 25; 
    const visibleCards = window.innerWidth > 968 ? 3 : 1;
    const maxScroll = -(cardWidth * (cards.length - visibleCards));

    currentPosition += direction * -cardWidth;

    if (currentPosition > 0) currentPosition = 0;
    if (currentPosition < maxScroll) currentPosition = maxScroll;

    slider.style.transform = `translateX(${currentPosition}px)`;
}

function openModal(title, text) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDescription').innerText = text;
    document.getElementById('projectModal').style.display = "block";
}

function closeModal() {
    document.getElementById('projectModal').style.display = "none";
}

window.onclick = function(event) {
    let modal = document.getElementById('projectModal');
    if (event.target == modal) closeModal();
}
// Filtrage Portfolio
function filterProjects(category) {
    const projects = document.querySelectorAll('.project-box');
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    projects.forEach(project => {
        if (category === 'all' || project.classList.contains(category)) {
            project.style.display = 'block';
        } else {
            project.style.display = 'none';
        }
    });
}

// Modale
function openModal(title, text) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDescription').innerText = text;
    document.getElementById('projectModal').style.display = "block";
}

function closeModal() {
    document.getElementById('projectModal').style.display = "none";
}