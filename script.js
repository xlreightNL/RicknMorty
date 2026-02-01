const charactersContainer = document.getElementById("characters-container");
const modal = document.getElementById("character-modal");
const modalDetails = document.getElementById("modal-details");
const closeButton = document.querySelector(".close-button");

fetch("https://rickandmortyapi.com/api/character")
	.then(response => response.json())
	.then(data => {
		data.results.forEach(character => {
			const card = document.createElement("div");
			card.className = "card";
			
		card.innerHTML = `
			<img src="${character.image}" alt="${character.name}" class="character-image">
			<p class="character-detail"><span class="attribute">Name:</span> ${character.name}</p>
			<p class="character-detail"><span class="attribute">Status:</span> ${character.status}</p>
			<p class="character-detail"><span class="attribute">Species:</span> ${character.species}</p>`;
			
		card.addEventListener("click", () => {
			openModal(character);
		});
		
		charactersContainer.appendChild(card);
		})
	});
	
function openModal(character) {
	modalDetails.innerHTML = `
	<img src="${character.image}" style="width:100%; border-radius:10px;">
	<h2>${character.name}</h2>
	<p><strong>Status:</strong> ${character.status}</p>
	<p><strong>Species:</strong> ${character.species}</p>
	<p><strong>Gender:</strong> ${character.gender}</p>
	<p><strong>Origin:</strong> ${character.origin.name}</p>
	<p><strong>Last known location:</strong> ${character.location.name}</p>
	`;
modal.style.display = "block";
}

closeButton.onclick = () => modal.style.display = "none";
window.onclick = (event) => {
	if (event.target == modal) modal.style.display = "none"
};