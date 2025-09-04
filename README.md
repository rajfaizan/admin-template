# Bootstrap Admin Panel - Sneat Inspired

A modern, responsive Bootstrap admin panel template built with Node.js and EJS, inspired by the Sneat template design. Perfect for integrating into your Node.js projects.

## Features

- **Modern Design**: Clean, professional interface inspired by Sneat template
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Bootstrap 5**: Latest Bootstrap framework for consistent styling
- **EJS Templates**: Server-side rendering with EJS template engine
- **Multiple Pages**: Login, Dashboard, Forms, and Change Password pages
- **Form Validation**: Client-side and server-side validation ready
- **Interactive Elements**: Charts, statistics cards, and form components
- **Security Features**: Password strength indicator and validation
- **Mobile-First**: Responsive sidebar and navigation

## Pages Included

### 1. Login Page (`/login`)
- Modern authentication form
- Password visibility toggle
- Social login buttons
- Form validation
- Responsive design

### 2. Dashboard (`/`)
- Statistics cards with icons
- Interactive revenue chart (Chart.js)
- Order statistics
- Recent transactions table
- Responsive layout

### 3. Change Password (`/change-password`)
- Current password verification
- Password strength indicator
- Real-time validation
- Security requirements display
- Security tips section

### 4. Forms Page (`/forms`)
- Basic input fields
- Input groups with icons
- Select dropdowns and multi-select
- Checkboxes and radio buttons
- Date and time inputs
- Color picker
- File upload
- Form validation examples
- Floating labels

## Installation

1. **Clone or download** this admin panel to your project directory

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

## Project Structure

```
admin-panel-ejs/
├── app.js                 # Main application file
├── package.json           # Dependencies and scripts
├── README.md             # This file
├── public/               # Static assets
│   ├── css/
│   │   └── style.css     # Custom styles
│   ├── js/
│   │   └── main.js       # Custom JavaScript
│   └── img/              # Images directory
└── views/                # EJS templates
    ├── partials/
    │   ├── header.ejs    # Header partial
    │   └── footer.ejs    # Footer partial
    ├── dashboard.ejs     # Dashboard page
    ├── login.ejs         # Login page
    ├── change-password.ejs # Change password page
    └── forms.ejs         # Forms page
```

## Integration with Your Node.js Project

### Method 1: Copy Files
1. Copy the `views` folder to your project
2. Copy the `public` folder to your project
3. Copy the routes from `app.js` to your existing Express app
4. Install the required dependencies: `express` and `ejs`

### Method 2: Use as Base
1. Use this project as a starting point
2. Add your own routes and functionality
3. Modify the templates as needed
4. Add your database integration

## Customization

### Colors and Styling
Edit `public/css/style.css` to customize:
- Primary colors (CSS variables at the top)
- Layout dimensions
- Component styling
- Responsive breakpoints

### Adding New Pages
1. Create a new EJS file in the `views` folder
2. Use the header and footer partials:
   ```ejs
   <%- include('partials/header', { title: 'Page Title', showSidebar: true, showNavbar: true }) %>
   <!-- Your content here -->
   <%- include('partials/footer') %>
   ```
3. Add the route in `app.js`
4. Add navigation link in `views/partials/header.ejs`

### Form Handling
The forms are set up for client-side validation. To add server-side handling:

1. Add body parser middleware:
   ```javascript
   app.use(express.urlencoded({ extended: true }));
   app.use(express.json());
   ```

2. Create POST routes:
   ```javascript
   app.post('/login', (req, res) => {
       // Handle login logic
   });
   ```

## Dependencies

- **Express**: Web framework for Node.js
- **EJS**: Embedded JavaScript templating
- **Bootstrap 5**: CSS framework
- **Chart.js**: For dashboard charts
- **Boxicons**: Icon library

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Features in Detail

### Responsive Design
- Mobile-first approach
- Collapsible sidebar on mobile
- Touch-friendly interface
- Responsive tables and forms

### Form Validation
- HTML5 validation
- Custom validation messages
- Real-time feedback
- Password strength checking

### Security Features
- Password visibility toggles
- Password strength indicators
- Form validation
- CSRF protection ready

### Interactive Elements
- Animated charts
- Hover effects
- Smooth transitions
- Loading states

## License

MIT License - feel free to use in your projects.

## Credits

- Inspired by [Sneat Bootstrap Admin Template](https://github.com/themeselection/sneat-bootstrap-html-admin-template-free)
- Built with [Bootstrap 5](https://getbootstrap.com/)
- Icons by [Boxicons](https://boxicons.com/)
- Charts by [Chart.js](https://www.chartjs.org/)

## Support

For issues or questions, please check the code comments and documentation. The template is designed to be self-explanatory and easy to customize.

---

**Ready to use in your Node.js EJS projects!** 🚀

