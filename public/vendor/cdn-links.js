/**
 * CDN Links for Template Assets
 * Easy access to commonly used libraries and frameworks
 */

const CDN_LINKS = {
    // CSS Frameworks
    css: {
        bootstrap5: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css',
        tailwind: 'https://cdn.tailwindcss.com',
        bulma: 'https://cdn.jsdelivr.net/npm/bulma@0.9.4/css/bulma.min.css'
    },
    
    // Icon Libraries
    icons: {
        boxicons: 'https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css',
        fontawesome: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
        feather: 'https://unpkg.com/feather-icons@4.29.0/dist/feather.min.css',
        tabler: 'https://cdn.jsdelivr.net/npm/@tabler/icons@latest/icons-sprite.svg',
        heroicons: 'https://cdn.jsdelivr.net/npm/heroicons@2.0.18/24/outline/index.js'
    },
    
    // JavaScript Libraries
    js: {
        bootstrap5: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js',
        jquery: 'https://code.jquery.com/jquery-3.7.1.min.js',
        chartjs: 'https://cdn.jsdelivr.net/npm/chart.js',
        apexcharts: 'https://cdn.jsdelivr.net/npm/apexcharts',
        datatables: 'https://cdn.datatables.net/1.13.6/js/jquery.dataTables.min.js',
        sweetalert2: 'https://cdn.jsdelivr.net/npm/sweetalert2@11',
        aos: 'https://unpkg.com/aos@2.3.1/dist/aos.js',
        perfectScrollbar: 'https://unpkg.com/perfect-scrollbar@1.5.5/dist/perfect-scrollbar.min.js'
    },
    
    // Fonts
    fonts: {
        inter: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
        roboto: 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap',
        poppins: 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap',
        nunito: 'https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;500;600;700&display=swap'
    },
    
    // Animation Libraries
    animations: {
        animatecss: 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css',
        aos: 'https://unpkg.com/aos@2.3.1/dist/aos.css',
        lottie: 'https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js'
    },
    
    // UI Components
    components: {
        perfectScrollbar: 'https://unpkg.com/perfect-scrollbar@1.5.5/css/perfect-scrollbar.css',
        swiper: 'https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.css',
        swiperJs: 'https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.js',
        prism: 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism.min.css',
        prismJs: 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/prism.min.js'
    }
};

/**
 * Helper function to dynamically load CSS
 * @param {string} url - CDN URL
 * @param {string} id - Optional ID for the link element
 */
function loadCSS(url, id = null) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    if (id) link.id = id;
    document.head.appendChild(link);
}

/**
 * Helper function to dynamically load JavaScript
 * @param {string} url - CDN URL
 * @param {string} id - Optional ID for the script element
 * @param {function} callback - Optional callback function
 */
function loadJS(url, id = null, callback = null) {
    const script = document.createElement('script');
    script.src = url;
    if (id) script.id = id;
    if (callback) script.onload = callback;
    document.head.appendChild(script);
}

/**
 * Load multiple assets at once
 * @param {Array} assets - Array of {type: 'css'|'js', url: string, id?: string}
 */
function loadAssets(assets) {
    assets.forEach(asset => {
        if (asset.type === 'css') {
            loadCSS(asset.url, asset.id);
        } else if (asset.type === 'js') {
            loadJS(asset.url, asset.id, asset.callback);
        }
    });
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CDN_LINKS, loadCSS, loadJS, loadAssets };
}

// Example usage:
/*
// Load Font Awesome icons
loadCSS(CDN_LINKS.icons.fontawesome, 'fontawesome-css');

// Load Chart.js
loadJS(CDN_LINKS.js.chartjs, 'chartjs', () => {
    console.log('Chart.js loaded!');
});

// Load multiple assets
loadAssets([
    { type: 'css', url: CDN_LINKS.animations.animatecss, id: 'animate-css' },
    { type: 'js', url: CDN_LINKS.js.sweetalert2, id: 'sweetalert2' }
]);
*/

