const projectButton = document.querySelector('#project-button');
const projectDetails = document.querySelector('#project-details');

projectButton.addEventListener('click', () => {
    projectDetails.hidden = !projectDetails.hidden;

    const isOpen = !projectDetails.hidden;
    projectButton.setAttribute('aria-expanded', String(isOpen));
    projectButton.textContent = isOpen ? 'Скрыть описание' : 'Подробнее';
});