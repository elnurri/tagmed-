function buscar() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const cards = document.querySelectorAll("#listaRestaurantes .restaurant-card");

  cards.forEach(card => {
    const nombre = card.querySelector(".nombre-restaurante").textContent.toLowerCase();
    if (nombre.includes(input)) {
      card.style.display = "flex"; 
    } else {
      card.style.display = "none"; 
    }
  });
}
