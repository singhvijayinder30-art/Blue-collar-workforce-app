const serviceProviders = [
    {
        name: "John Doe",
        job: "Plumber",
        wage: "$40/hr",
        contact: "+1 234-567-890",
        bio: "Expert in leak repairs and bathroom fittings."
    },
    {
        name: "Sarah Smith",
        job: "Electrician",
        wage: "$55/hr",
        contact: "+1 345-678-901",
        bio: "Specialist in smart home wiring and circuit repairs."
    },
    {
        name: "Mike Ross",
        job: "Painter",
        wage: "$30/hr",
        contact: "+1 456-789-012",
        bio: "Interior and exterior professional wall finishing."
    },
    {
        name: "Alex Wong",
        job: "Carpenter",
        wage: "$45/hr",
        contact: "+1 567-890-123",
        bio: "Custom furniture and cabinet installations."
    }
];

const grid = document.getElementById('servicesGrid');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('contactModal');
const modalInfo = document.getElementById('modalInfo');
const closeBtn = document.querySelector('.close-btn');

// Function to display cards
function displayServices(data) {
    grid.innerHTML = "";
    data.forEach(person => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <span class="category-tag">${person.job}</span>
            <h3>${person.name}</h3>
            <p style="color: #64748b; font-size: 0.9rem; margin-bottom: 1rem;">${person.bio}</p>
            <div class="wage">${person.wage}</div>
            <button class="hire-btn" onclick="showContact('${person.name}', '${person.contact}')">Hire Now</button>
        `;
        grid.appendChild(card);
    });
}

// Show Modal
function showContact(name, contact) {
    modalInfo.innerHTML = `You are hiring <strong>${name}</strong>.<br><br> Phone: ${contact}`;
    modal.style.display = "block";
}

// Close Modal
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; }

// Search Filter logic
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = serviceProviders.filter(p => 
        p.job.toLowerCase().includes(term) || p.name.toLowerCase().includes(term)
    );
    displayServices(filtered);
});

// Initial Load
displayServices(serviceProviders);