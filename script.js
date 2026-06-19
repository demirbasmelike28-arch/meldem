
const roomDetails = {
    'premium-suite': {
        name: 'Premium Suite',
        badge: 'Deniz',
        image: 'deniz1.jpg',
        gallery: ['deniz1.jpg', 'deniz11.png', 'deniz12.png', 'deniz13.png'],
        description: 'Premium Suite, geniş oturma alanı,  deniz manzarasıyla tasarlandı. Lüks detaylar ve zarif dokunuşlarla rahat bir konaklama sunar.',
        features: ['⭐⭐⭐⭐⭐ <br>📍 Antalya / Kaş <br>🛏️ 55m²<br>👥 2 yetişkin<br>💰 15.500₺ / gece']
    },
        'presidential-duo': {
        name: 'Presidential Duo',
        badge: 'Deniz',
        image: 'deniz3.jpg',
        gallery: ['deniz3.jpg', 'deniz31.png', 'deniz32.png', 'deniz33.png'],
        description: 'Presidential Duo, Maviliklere açılan bir pencere: Modern konforun eşsiz gün batımıyla birleştiği unutulmaz bir konaklama deneyimi.',
       features: ['⭐⭐⭐⭐⭐ <br>📍 Antalya / Kaş <br>🛏️ 60m²<br>👥 2 yetişkin<br>💰 18.500₺ / gece']
    },
    'deluxe-city': {
        name: 'Deluxe City View',
        badge: 'Kara',
        image: 'kara1.jpg',
        gallery: ['kara1.jpg', 'kara11.png', 'kara12.png', 'kara13.png'],
        description: 'Deluxe City View, "Modern tasarımın sıcak ahşap detaylarla buluştuğu bu geniş odamızda, konforu ve estetiği bir arada yaşayın.".',
        features: ['⭐⭐⭐⭐⭐ <br>📍 Antalya / Kaş <br>🛏️ 40m²<br>👥 2 yetişkin<br>💰 10.500₺ / gece']
    },
    'king-presidential': {
        name: 'King Presidential',
        badge: 'Deniz',
        image: 'deniz2.webp',
        gallery: ['deniz2.webp', 'deniz21.png', 'deniz22.png', 'denz23.png'],
        description: 'King Presidential, en üst düzeyde lüks ve genişlik sunar. Deniz kıyısındaki konumu ve özel hizmetleriyle gerçek bir kraliyet deneyimi yaşayın.',
        features: ['⭐⭐⭐⭐⭐ <br>📍 Antalya / Kaş <br>🛏️ 55m²<br>👥 2 yetişkin<br>💰 19.500₺ / gece']
    },
    'family-suite': {
        name: 'Family Suite',
        badge: 'Orman',
        image: 'orman1.jpg',
        gallery: ['orman1.jpg', 'orman12.png', 'orman13.png', 'orman14.png'],
        description: 'Güne yemyeşil bir vadi manzarasıyla uyanıp, doğanın dinginliğini lüks bir konforla hissetmek isteyenler için tasarlandı.',
        features: ['⭐⭐⭐⭐⭐ <br>📍 Antalya / Kaş <br>🛏️ 50m²<br>👥 2 yetişkin<br>💰 24.00₺ / gece']
    },
    'ocean-panorama': {
        name: 'Ocean Panorama',
        badge: 'Deniz',
        image: 'deniz5.jpg',
        gallery: ['deniz5.jpg', 'deniz51.png', 'deniz52.png', 'deniz53.png'],
        description: 'Ocean Panorama, deniz boyunca açılan pencereleri ve aydınlık atmosferiyle sizi karşılar. Sabahın ilk ışıklarıyla uyanmak için mükemmel.',
        features: ['⭐⭐⭐⭐⭐ <br>📍 Antalya / Kaş <br>🛏️ 65m²<br>👥 2 yetişkin<br>💰 20.500₺ / gece']
    },
    'executive-room': {
        name: 'Executive Room',
        badge: 'Kara',
        image: 'oda3.webp',
        gallery: ['oda3.webp', 'oda31.png', 'oda32.png', 'oda33.png'],
        description: 'Executive Room, iş seyahatleri ve özel konaklamalar için tasarlandı. Geniş çalışma alanı ve modern atmosferiyle verimli bir konaklama sağlar.',
        features: ['⭐⭐⭐⭐⭐ <br>📍 Antalya / Kaş <br>🛏️ 40m²<br>👥 2 yetişkin <br>💰 10.500₺ / gece']
    },
    'terrace-junior': {
        name: 'Terrace Junior',
        badge: 'Deniz',
        image: 'deniz4.jpg',
        gallery: ['deniz4.jpg', 'deniz41.png', 'deniz42.png', 'deniz43.png'],
        description: 'Terrace Junior, özel terasıyla öne çıkar. Deniz esintisi ve teras rahatlığıyla tatilinizi bir üst seviyeye çıkarır.',
        features:  ['⭐⭐⭐⭐⭐ <br>📍 Antalya / Kaş <br>🛏️ 50m²<br>👥 2 yetişkin<br>💰 22.500₺ / gece']
    },
    'superior-deluxe': {
        name: 'Superior Deluxe',
        badge: 'Kara',
        image: 'oda4.jpg',
        gallery: ['oda4.jpg', 'oda41.png', 'oda42.png', 'oda43.png'],
        description: 'Superior Deluxe, zarif dekorasyon ve huzurlu bir konaklama için ideal. Yumuşak renk paleti ve sessiz ortam konfor sağlar.',
        features: ['⭐⭐⭐⭐⭐ <br>📍 Antalya / Kaş <br>🛏️ 55m²<br>👥 2 yetişkin<br>💰 13.500₺ / gece']
    },
    'presidential-duo': {
        name: 'Presidential Duo',
        badge: 'Deniz',
        image: 'deniz3.jpg',
        gallery: ['deniz3.jpg', 'deniz31.png', 'deniz32.png', 'deniz33.png'],
        description: 'Presidential Duo, özel çift kişilik konaklama ve geniş alan sunar. Lüks detaylarıyla çiftler için romantik bir atmosfer yaratır.',
       features: ['⭐⭐⭐⭐⭐ <br>📍 Antalya / Kaş <br>🛏️ 60m²<br>👥 2 yetişkin<br>💰 18.500₺ / gece']
    },
    'city-classic': {
        name: 'City Classic',
        badge: 'Kara',
        image: 'oda5.jpg',
        gallery: ['oda5.jpg', 'oda51.png', 'oda52.png', 'oda53.png'],
        description: 'City Classic, şehrin merkezinde, klasik ve sıcak bir atmosfer sunar. Konforlu mobilyalarıyla tüm ihtiyacınızı karşılar.',
        features: ['⭐⭐⭐⭐⭐ <br>📍 Antalya / Kaş <br>🛏️ 40m²<br>👥 2 yetişkin<br>💰 12.500₺ / gece']
    },
    'garden-retreat': {
        name: 'Garden Retreat',
        badge: 'Orman',
        image: 'oda2.jpg',
        gallery: ['oda2.jpg', 'oda21.png', 'oda22.png', 'oda23.png'],
        description: 'Garden Retreat, doğanın içinde saklı huzuru sunar. Yeşil bahçeler ve sakin peyzajı ile taze hava dolu bir konaklama sağlar.',
        features: ['⭐⭐⭐⭐⭐ <br>📍 Antalya / Kaş <br>🛏️ 60m²<br>👥 2 yetişkin<br>💰 18.500₺ / gece']
    },
    'royal-family': {
        name: 'Royal Family',
        badge: 'Deniz',
        image: 'deniz6.jpg',
        gallery: ['deniz6.jpg', 'deniz61.png', 'deniz62.png', 'deniz63..png'],
        description: 'Royal Family, geniş aileler için özel sunduğumuz bir süit. Zarif detaylar, geniş yaşam alanı ve deniz manzarasıyla tatilinizi taçlandırır.',
        features:  ['⭐⭐⭐⭐⭐ <br>📍 Antalya / Kaş <br>🛏️ 60m²<br>👥 2 yetişkin<br>💰 23.500₺ / gece']
    }
};


const filterButtons = document.querySelectorAll('.filter-btn');
const roomCards = document.querySelectorAll('.room-card');

const detailOverlay = document.querySelector('.room-detail');
const detailTitle = document.querySelector('.detail-title'); 
const detailBadge = document.querySelector('.detail-badge'); 
const detailDescription = document.querySelector('.detail-description');  
const detailFeatures = document.querySelector('.detail-features'); 
const detailClose = document.querySelector('.detail-close');
const detailGallery = document.querySelector('.detail-gallery'); 
const heroGallery = document.querySelector('.hero-gallery'); 
const heroGalleryClose = document.querySelector('.hero-gallery-close');  



filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        
        document.querySelector('.filter-btn.active').classList.remove('active');
        
        button.classList.add('active');

        
        const filterValue = button.getAttribute('data-filter');

        
        roomCards.forEach(card => {
            if (filterValue === 'all') {
                
                card.classList.remove('hidden');
            } else {
                
                if (card.classList.contains(filterValue)) {
                    card.classList.remove('hidden');
                } else {
                    
                    card.classList.add('hidden');
                }
            }
        });
    });
});

roomCards.forEach(card => {
    card.addEventListener('click', () => {
        const roomKey = card.dataset.room;
        const room = roomDetails[roomKey];
        if (!room) return;

        detailTitle.textContent = room.name;
        detailBadge.textContent = room.badge;
        detailDescription.textContent = room.description;
        detailFeatures.innerHTML = room.features.map(feature => `<li>${feature}</li>`).join('');
        
        
        const galleryHTML = room.gallery.map((img, index) => 
            `<button data-index="${index}" ${index === 0 ? 'class="active"' : ''}><img src="${img}" alt=""></button>`
        ).join('');
        detailGallery.innerHTML = galleryHTML;
        
        detailOverlay.classList.remove('hidden');
    });
});

detailClose.addEventListener('click', () => {
    detailOverlay.classList.add('hidden');
});

detailOverlay.addEventListener('click', event => {
    if (event.target === detailOverlay) {
        detailOverlay.classList.add('hidden');
    }
});