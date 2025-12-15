// GET ELEMENTS
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const specInput = document.getElementById('specializationInput');
const typeInput = document.getElementById('typeInput');

const therapistCards = document.querySelectorAll('.therapist-card');

// SEARCH FUNCTION
searchBtn.addEventListener('click', () => {
    const cityVal = cityInput.value.toLowerCase();
    const specVal = specInput.value.toLowerCase();
    const typeVal = typeInput.value.toLowerCase();

    therapistCards.forEach(card => {
        const cardCity = card.dataset.city.toLowerCase();
        const cardSpec = card.dataset.spec.toLowerCase();
        const cardType = card.dataset.type.toLowerCase();

        const matchCity = cityVal === "" || cardCity.includes(cityVal);
        const matchSpec = specVal === "" || cardSpec.includes(specVal);
        const matchType = typeVal === "" || cardType.includes(typeVal);

        if (matchCity && matchSpec && matchType) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
