
document.addEventListener('DOMContentLoaded', () => {

    
    function setNavActiveClass() {
       
        const path = window.location.pathname;
        const page = path.split('/').pop();

       
        if (page) {
         
            const linkId = page.replace('.html', '-link');
            const activeLink = document.getElementById(linkId);

            
            if (activeLink) {
                activeLink.classList.add('active');
            }
        } else {
            
            const homeLink = document.getElementById('home-link');
            if (homeLink) {
                homeLink.classList.add('active');
            }
        }
    }

   
    function loadNewsArticles() {
        const newsContainer = document.getElementById('news-container');
       
        if (!newsContainer) return;

        
        const newsData = [
            {
                image: 'cod2.jpg',
                alt: 'New Season Launch',
                title: 'Season 7: New Maps & Weapons',
                description: 'The latest season is here with brand new multiplayer maps, game modes, and a collection of powerful new weapons to master.'
            },
            {
                image: 'cod3.jpg',
                alt: 'Warzone Update',
                title: 'Warzone Resurgence Returns',
                description: 'The popular Resurgence mode is back in a new location, bringing back fast-paced action and a high-stakes combat experience.'
            },
            {
                image: 'cod5.jpeg',
                alt: 'Esports Finals',
                title: 'CDL Championship Finals Recap',
                description: 'Relive the epic moments from the Call of Duty League finals as the top teams battled it out for the championship title.'
            }
        ];

        
        newsData.forEach(newsItem => {
            const articleHtml = `
                <div class="image-gallery-item">
                    <img src="${newsItem.image}" alt="${newsItem.alt}">
                    <h3>${newsItem.title}</h3>
                    <p>${newsItem.description}</p>
                </div>
            `;
            newsContainer.innerHTML += articleHtml;
        });
    }

   
    function handleContactForm() {
        const contactForm = document.getElementById('contactForm');
       
        if (!contactForm) return;

        const formMessage = document.getElementById('formMessage');

        contactForm.addEventListener('submit', (event) => {
           
            event.preventDefault();

           
            contactForm.reset();

           
            formMessage.style.display = 'block';

            
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        });
    }

    
    function updateCopyrightYear() {
        const yearSpan = document.getElementById('current-year');
        if (yearSpan) {
            const currentYear = new Date().getFullYear();
            yearSpan.textContent = currentYear;
        }
    }

    
    setNavActiveClass();
    loadNewsArticles();
    handleContactForm();
    updateCopyrightYear();
});
