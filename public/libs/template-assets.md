# Template Assets & Libraries

This folder contains organized template assets and libraries for easy access and integration.

## Available Libraries & CDN Links

### CSS Frameworks
- **Bootstrap 5**: `https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css`
- **Tailwind CSS**: `https://cdn.tailwindcss.com`

### Icon Libraries
- **Boxicons**: `https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css`
- **Font Awesome**: `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css`
- **Feather Icons**: `https://unpkg.com/feather-icons@4.29.0/dist/feather.min.css`
- **Tabler Icons**: `https://cdn.jsdelivr.net/npm/@tabler/icons@latest/icons-sprite.svg`

### JavaScript Libraries
- **Bootstrap JS**: `https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js`
- **Chart.js**: `https://cdn.jsdelivr.net/npm/chart.js`
- **ApexCharts**: `https://cdn.jsdelivr.net/npm/apexcharts`
- **DataTables**: `https://cdn.datatables.net/1.13.6/js/jquery.dataTables.min.js`
- **jQuery**: `https://code.jquery.com/jquery-3.7.1.min.js`

### Fonts
- **Inter**: `https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap`
- **Roboto**: `https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap`
- **Poppins**: `https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap`

### UI Components
- **Perfect Scrollbar**: `https://unpkg.com/perfect-scrollbar@1.5.5/css/perfect-scrollbar.css`
- **Animate.css**: `https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css`
- **AOS (Animate On Scroll)**: `https://unpkg.com/aos@2.3.1/dist/aos.css`

## Usage in EJS Templates

### In Header Partial
```html
<!-- Add to views/partials/header.ejs -->

<!-- Additional Icon Libraries -->
<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">

<!-- Additional Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">

<!-- Animation Libraries -->
<link href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" rel="stylesheet">
```

### In Footer Partial
```html
<!-- Add to views/partials/footer.ejs -->

<!-- Chart Libraries -->
<script src="https://cdn.jsdelivr.net/npm/apexcharts"></script>

<!-- DataTables -->
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script src="https://cdn.datatables.net/1.13.6/js/jquery.dataTables.min.js"></script>

<!-- Animation Libraries -->
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
```

## Icon Usage Examples

### Boxicons (Currently Used)
```html
<i class="bx bx-home"></i>
<i class="bx bx-user"></i>
<i class="bx bx-settings"></i>
```

### Font Awesome
```html
<i class="fas fa-home"></i>
<i class="fas fa-user"></i>
<i class="fas fa-cog"></i>
```

### Feather Icons
```html
<i data-feather="home"></i>
<i data-feather="user"></i>
<i data-feather="settings"></i>
```

## Chart Integration Examples

### Chart.js (Currently Used)
```javascript
const ctx = document.getElementById('myChart').getContext('2d');
const chart = new Chart(ctx, {
    type: 'line',
    data: { /* data */ },
    options: { /* options */ }
});
```

### ApexCharts
```javascript
const options = {
    chart: { type: 'line' },
    series: [{ data: [1, 2, 3, 4, 5] }]
};
const chart = new ApexCharts(document.querySelector("#chart"), options);
chart.render();
```

## Animation Classes

### Animate.css
```html
<div class="animate__animated animate__fadeIn">Content</div>
<div class="animate__animated animate__slideInUp">Content</div>
```

### AOS (Animate On Scroll)
```html
<div data-aos="fade-up">Content</div>
<div data-aos="slide-left">Content</div>
```

## DataTables Integration
```javascript
$('#myTable').DataTable({
    responsive: true,
    pageLength: 10,
    order: [[0, 'desc']]
});
```

## Perfect Scrollbar
```javascript
const ps = new PerfectScrollbar('.scroll-container');
```

