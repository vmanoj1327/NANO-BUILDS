// Builders Contact & News Data
const buildersData = [
    // CHENNAI
    {
        name: "JRM Construction",
        company: "JRM Construction | Best Construction",
        district: "Chennai",
        phone: "+91 72000 94121",
        location: "Sholinganallur, ECR, Chennai",
        website: "https://jrmconstruction.in",
        services: "House construction, architecture, interior",
        rating: "5.0",
        type: "builder"
    },
    {
        name: "Anu Builders India Pvt Ltd",
        company: "Anu Builders India Pvt Ltd",
        district: "Chennai",
        phone: "+91 87544 45715",
        location: "Medavakkam, Chennai",
        website: "http://www.anubuilders.in",
        services: "Residential & commercial construction",
        rating: "4.4",
        type: "builder"
    },
    {
        name: "LUXURY HOUSE BUILDER",
        company: "LUXURY HOUSE BUILDER",
        district: "Chennai",
        phone: "+91 90435 55715",
        location: "Mangadu, Chennai",
        website: "",
        services: "Premium villas & luxury homes",
        rating: "4.9",
        type: "architect"
    },
    {
        name: "Baashyaam Constructions",
        company: "Baashyaam Constructions",
        district: "Chennai",
        phone: "+91 44 4352 2222",
        location: "Chennai",
        website: "https://baashyaam.com",
        email: "info@baashyaam.com",
        services: "Premium Residential Projects",
        rating: "4.8",
        type: "builder"
    },
    {
        name: "Casagrand Builder",
        company: "Casagrand Builder Private Limited",
        district: "Chennai",
        phone: "WhatsApp Available",
        location: "Chennai & major cities",
        website: "https://www.casagrand.co.in",
        email: "marketing@casagrand.co.in",
        services: "Luxury apartments & villas",
        rating: "4.7",
        type: "builder"
    },
    {
        name: "Appaswamy Real Estates",
        company: "Appaswamy Real Estates",
        district: "Chennai",
        phone: "044-24346333",
        location: "T.Nagar, Chennai",
        website: "https://www.appaswamy.com",
        email: "info@appaswamy.com",
        services: "Residential & Hospitality",
        rating: "4.9",
        type: "builder"
    },
    {
        name: "TVS Emerald",
        company: "TVS Emerald Projects",
        district: "Chennai",
        phone: "044-42242222",
        location: "Chennai",
        website: "https://www.tvsemerald.com",
        services: "Eco-friendly homes",
        rating: "4.6",
        type: "builder"
    },
    // MADURAI
    {
        name: "Yogalakshme Builders",
        company: "Yogalakshme Builders & Promoters",
        district: "Madurai",
        phone: "+91 75388 13214",
        location: "Madurai",
        website: "",
        services: "Residential construction",
        rating: "4.9",
        type: "builder"
    },
    {
        name: "AnnaiBharath Housing (P) Ltd",
        company: "AnnaiBharath Housing",
        district: "Madurai",
        phone: "+91 95222 42225",
        location: "KK Nagar, Madurai",
        website: "http://annaibharathhousing.com",
        services: "Housing projects, plots, construction",
        rating: "4.6",
        type: "builder"
    },
    {
        name: "GPR Associates",
        company: "GPR Associates",
        district: "Madurai",
        phone: "+91 98421 96000",
        location: "Madurai",
        website: "https://www.gprassociates.com",
        services: "Trusted builders in TN",
        rating: "4.8",
        type: "builder"
    },
    {
        name: "Om Vinayaga Construction",
        company: "Om Vinayaga Construction",
        district: "Madurai",
        phone: "+91 7708090145",
        location: "Madurai",
        website: "https://omvconstructions.in",
        services: "General Construction",
        rating: "4.7",
        type: "builder"
    },
    // COIMBATORE
    {
        name: "Indian Builders",
        company: "Indian Builders (Head Office)",
        district: "Tiruppur",
        phone: "+91 95972 45305",
        location: "Tiruppur / Coimbatore",
        website: "https://indianbuilders.net",
        services: "25+ years experience, 350+ buildings",
        rating: "4.9",
        type: "builder"
    },
    {
        name: "Greenfield Housing",
        company: "Greenfield Housing India",
        district: "Coimbatore",
        phone: "0422-2434343",
        location: "Coimbatore",
        website: "https://www.greenfieldhousingindia.com",
        email: "info@greenfieldhousingindia.com",
        services: "Modern gated communities",
        rating: "4.7",
        type: "builder"
    },
    {
        name: "RR Housing",
        company: "RR Housing India",
        district: "Coimbatore",
        phone: "0422-4222222",
        location: "Coimbatore",
        website: "https://www.rrhousingindia.com",
        email: "sales@rrhousingindia.com",
        services: "Residential construction",
        rating: "4.5",
        type: "builder"
    },
    // SALEM
    {
        name: "R&M Property Developers",
        company: "R&M Property Developers",
        district: "Salem",
        phone: "+91 97368 99000",
        location: "Salem",
        website: "https://www.rmpdsalem.com",
        services: "Property development & construction",
        rating: "4.8",
        type: "builder"
    },
    {
        name: "JS Promoters",
        company: "JS Promoters",
        district: "Salem",
        phone: "0427-1234567",
        location: "Salem",
        website: "https://jspromoterssalem.com",
        email: "info@jspromoterssalem.com",
        services: "Promoters & Builders",
        rating: "4.6",
        type: "builder"
    },
    // TRICHY
    {
        name: "Rajan Builders",
        company: "Rajan Builders",
        district: "Tiruchirappalli",
        phone: "+91 9488159680",
        location: "Trichy",
        website: "https://rajanbuilders.com",
        services: "Residential Builders",
        rating: "4.7",
        type: "builder"
    },
    {
        name: "Vignesh Builders",
        company: "Vignesh Builders",
        district: "Tiruchirappalli",
        phone: "0431-2401661",
        location: "Trichy",
        website: "https://vigneshbuilders.com",
        services: "Quality construction at affordable price",
        rating: "4.5",
        type: "builder"
    },
    // TIRUNELVELI
    {
        name: "GK Construction",
        company: "GK Construction Tirunelveli Pvt Ltd",
        district: "Tirunelveli",
        phone: "+91 9952743531",
        location: "Tirunelveli",
        website: "https://gkconstructiontirunelvelipvtltd.hrmslyzoo.in/",
        email: "karthikeyan43531@gmail.com",
        services: "Turnkey Projects",
        rating: "4.9",
        type: "builder"
    },
    {
        name: "Arun Builders",
        company: "Arun Builders",
        district: "Tirunelveli",
        phone: "0462-2500500",
        location: "Tirunelveli",
        website: "https://arunbuilders.in",
        services: "Residential Construction",
        rating: "4.6",
        type: "builder"
    },
    // VELLORE
    {
        name: "Vellore Builders",
        company: "Vellore Builders & Promoters",
        district: "Vellore",
        phone: "0416-2223333",
        location: "Vellore",
        website: "https://vellorebuilders.com",
        services: "Leading Builders in Vellore",
        rating: "4.7",
        type: "builder"
    },
    // OTHER DISTRICTS
    {
        name: "Kanna Construction",
        company: "Kanna Construction",
        district: "Dindigul",
        phone: "+91 83443 84170",
        location: "Dindigul",
        website: "",
        services: "House construction, renovation",
        rating: "5.0",
        type: "builder"
    },
    {
        name: "Smart Home Builders",
        company: "Smart Home Builders & Solutions",
        district: "Namakkal",
        phone: "+91 96006 08080",
        location: "Namakkal",
        website: "",
        services: "Home building solutions",
        rating: "5.0",
        type: "builder"
    },
    {
        name: "SELLIAMMAN CONSTRUCTIONS",
        company: "SELLIAMMAN CONSTRUCTIONS PRIVATE LIMITED",
        district: "Erode",
        phone: "+91 97504 41777",
        location: "Erode region",
        website: "",
        services: "Residential building",
        rating: "4.3",
        type: "builder"
    },
    {
        name: "Queen Constructions",
        company: "Queen Constructions Tirupattur",
        district: "Tirupattur",
        phone: "+91 97383 27274",
        location: "Tirupattur",
        website: "",
        services: "Construction & building contracts",
        rating: "4.9",
        type: "builder"
    },
    {
        name: "Blue Hills Builders",
        company: "Blue Hills Builders",
        district: "Nilgiris",
        phone: "0423-2444555",
        location: "Ooty",
        website: "https://bluehillsbuilders.com",
        services: "Hill station construction specialists",
        rating: "4.8",
        type: "builder"
    },
    {
        name: "Kalloviyam Builders",
        company: "Kalloviyam Sustainable Builders",
        district: "Erode",
        phone: "+91 7010100073",
        location: "Erode",
        website: "",
        services: "Sustainable eco-friendly construction",
        rating: "4.9",
        type: "builder"
    }
];

const newsData = [
    {
        title: "Construction material prices expected to rise by 15% in 2026",
        date: "April 10, 2026",
        summary: "Market analysis indicates a sharp increase in cement and steel prices due to global supply chain adjustments.",
        category: "Market Trends"
    },
    {
        title: "New Sustainable Building Norms in Tamil Nadu",
        date: "April 05, 2026",
        summary: "Tamil Nadu government announces incentives for builders implementing green-building technologies.",
        category: "Policy"
    },
    {
        title: "NANO-BUILDS AI Integration for Local Contractors",
        date: "March 28, 2026",
        summary: "Over 500 local builders have started using NANO-BUILDS for faster blueprint generation.",
        category: "Technology"
    }
];

// Builders Connect Script
document.addEventListener('DOMContentLoaded', function() {
    renderBuilders();
    renderNews();
    populateDistrictFilter();

    const builderForm = document.getElementById('builderForm');
    const sendDesignForm = document.getElementById('sendDesignForm');
    
    if (builderForm) {
        builderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert("Registration successful! Our team will verify your details soon.");
            builderForm.reset();
        });
    }
    
    if (sendDesignForm) {
        sendDesignForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const builder = document.getElementById('selectedBuilder').value;
            alert(`Design successfully sent to ${builder}!`);
            sendDesignForm.reset();
            document.getElementById('sendDesignCard').style.display = 'none';
        });
    }
});

function populateDistrictFilter() {
    const filter = document.getElementById('filterDistrict');
    if (!filter) return;
    
    const districts = [...new Set(buildersData.map(b => b.district))].sort();
    districts.forEach(district => {
        const option = document.createElement('option');
        option.value = district;
        option.textContent = district;
        filter.appendChild(option);
    });
}

function renderBuilders() {
    const buildersList = document.getElementById('buildersList');
    if (!buildersList) return;

    const searchTerm = document.getElementById('searchLocation')?.value.toLowerCase() || "";
    const districtFilter = document.getElementById('filterDistrict')?.value || "all";
    const typeFilter = document.getElementById('filterType')?.value || "all";

    const filteredBuilders = buildersData.filter(builder => {
        const matchesSearch = builder.company.toLowerCase().includes(searchTerm) || 
                              builder.location.toLowerCase().includes(searchTerm);
        const matchesDistrict = districtFilter === "all" || builder.district === districtFilter;
        const matchesType = typeFilter === "all" || builder.type === typeFilter;
        return matchesSearch && matchesDistrict && matchesType;
    });

    buildersList.innerHTML = '';

    if (filteredBuilders.length === 0) {
        buildersList.innerHTML = '<div class="no-results">No builders found matching your criteria.</div>';
        return;
    }

    filteredBuilders.forEach(builder => {
        const card = document.createElement('div');
        card.className = 'card builder-card';
        card.innerHTML = `
            <div class="card-header">
                <i class="fas ${builder.type === 'architect' ? 'fa-drafting-compass' : 'fa-building'}"></i>
                <h2>${builder.name}</h2>
            </div>
            <div class="builder-content">
                <p><i class="fas fa-map-marker-alt"></i> <strong>District:</strong> ${builder.district}</p>
                <p><i class="fas fa-location-arrow"></i> <strong>Location:</strong> ${builder.location}</p>
                <p><i class="fas fa-phone"></i> <strong>Phone:</strong> ${builder.phone}</p>
                ${builder.email ? `<p><i class="fas fa-envelope"></i> <strong>Email:</strong> ${builder.email}</p>` : ''}
                <p><i class="fas fa-tools"></i> <strong>Services:</strong> ${builder.services}</p>
                <div class="builder-rating">
                    <i class="fas fa-star" style="color: #f59e0b;"></i> <span>${builder.rating}/5.0</span>
                </div>
            </div>
            <div class="builder-actions">
                ${builder.website ? `<a href="${builder.website}" target="_blank" class="btn btn-secondary-outline"><i class="fas fa-globe"></i> Website</a>` : ''}
                <button class="btn btn-primary" onclick="contactBuilder('${builder.name}')">
                    <i class="fas fa-paper-plane"></i> Contact
                </button>
            </div>
        `;
        buildersList.appendChild(card);
    });
}

function renderNews() {
    const newsContainer = document.getElementById('newsList');
    if (!newsContainer) return;

    newsContainer.innerHTML = '';
    newsData.forEach(news => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-item';
        newsCard.innerHTML = `
            <div class="news-tag">${news.category}</div>
            <h3>${news.title}</h3>
            <p class="news-date">${news.date}</p>
            <p>${news.summary}</p>
        `;
        newsContainer.appendChild(newsCard);
    });
}

function searchBuilders() {
    renderBuilders();
}

function contactBuilder(builderName) {
    const sendDesignCard = document.getElementById('sendDesignCard');
    const select = document.getElementById('selectedBuilder');
    
    if (select) {
        // Clear existing options except first
        while (select.options.length > 1) {
            select.remove(1);
        }
        
        // Add all builders as options or just the selected one
        buildersData.forEach(b => {
            const opt = document.createElement('option');
            opt.value = b.name;
            opt.textContent = b.name;
            select.appendChild(opt);
        });
        
        select.value = builderName;
    }
    
    if (sendDesignCard) {
        sendDesignCard.style.display = 'block';
        sendDesignCard.scrollIntoView({ behavior: 'smooth' });
    }
}

