# NANO-BUILDS - AI Construction & 3D Design Systems

A comprehensive web application for AI-powered building construction and 3D home design, created by **V.MANOJ** at **TAKSHASHILA UNIVERSITY**.

## Features

### 🔐 Authentication System
- Username: `manoj`
- Password: `manoj123`
- Secure login with session management

### 🏗️ Core Features

1. **AI Design Generation**
   - Convert natural language prompts into complete architectural designs
   - Generate 3D structures, room layouts, exterior elevation, and interior design
   - Download generated images

2. **Land & Area Input**
   - Enter land length, breadth, and total area
   - Support for rectangular, irregular, and corner plots
   - Road-facing direction selection
   - Auto-calculate built-up area and open space

3. **Image Transformation**
   - Upload existing house images
   - Transform native village houses into modern designs
   - Complete half-built houses
   - Preserve original structure while modernizing

4. **Interior Design & Object Insertion**
   - Design interior spaces with furniture and decor
   - Add objects manually (sofa, chairs, tables, windows, doors, etc.)
   - Resize, rotate, and change materials
   - Multiple room types support

5. **Real-Time 3D Visualization**
   - Interactive 3D model viewer
   - Rotate, zoom, and walkthrough modes
   - Day/Night lighting options
   - Material and color switching
   - Roof open/close view

6. **Material Calculation & Cost Estimation**
   - Calculate bricks, cement, sand, steel, tiles, paint, wood
   - Indian pricing standards (Low-cost, Standard, Premium)
   - Labor cost calculation
   - Waste and contingency included
   - Per sq.ft cost calculation

7. **Floor Plan & Technical Drawings**
   - Auto-generate 2D floor plans
   - Electrical layout
   - Plumbing layout
   - Structural column plan
   - Downloadable PDF and JPG formats

8. **Builder & Architect Connect**
   - Register as builder/architect
   - Search and find builders by location
   - Send designs for quotations
   - Direct communication option

### 🎨 Design Features
- Modern, responsive UI with smooth animations
- Unique color schemes for each page
- Font Awesome icons throughout
- Gradient backgrounds
- Professional styling

## File Structure

```
├── index.html              # Login page
├── dashboard.html          # Main dashboard
├── ai-design.html          # AI Design Generation
├── land-input.html         # Land & Area Input
├── image-transform.html    # Image Transformation
├── interior-design.html    # Interior Design
├── 3d-visualization.html   # 3D Visualization
├── materials.html          # Material Calculation
├── floor-plan.html         # Floor Plans
├── builders.html           # Builder Connect
├── css/
│   └── style.css          # Main stylesheet
└── js/
    ├── auth.js            # Authentication
    ├── common.js          # Common functions
    ├── ai-design.js       # AI Design logic
    ├── land-input.js      # Land calculations
    ├── image-transform.js # Image transformation
    ├── interior-design.js # Interior design
    ├── 3d-visualization.js # 3D viewer
    ├── materials.js       # Material calculations
    ├── floor-plan.js      # Floor plan generation
    └── builders.js        # Builder connect
```

## Usage

1. Open `index.html` in a web browser
2. Login with credentials:
   - Username: `manoj`
   - Password: `manoj123`
3. Navigate through different features using the navigation bar
4. Use each feature to design and plan your building construction

## Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- JavaScript (Vanilla JS)
- Font Awesome Icons
- LocalStorage for session management

## Browser Support

- Chrome (recommended)
- Firefox
- Edge
- Safari

## Notes

- This is a frontend-only application
- For production use, integrate with backend APIs for actual AI processing
- 3D models would require Three.js or similar library for full implementation
- Image generation would require AI/ML backend services

## Mail Service (Resend + Node.js)

A lightweight Node mail service has been added for safe email delivery with Resend.

- Service file: `server/mailService.js`
- API server: `server/index.js`
- Environment template: `.env.example`

### Setup

1. Copy `.env.example` to `.env`
2. Set `RESEND_API_KEY`, `MAIL_FROM`, and `MAIL_TO`
3. Install packages: `npm install`
4. Start server: `npm run start`

### Endpoints

- `GET /api/mail/health` - health check
- `POST /api/mail/test` - send test email

Example request body:

```json
{
  "to": "your-email@example.com",
  "subject": "Hello World",
  "html": "<p>Congrats on sending your <strong>first email</strong>!</p>"
}
```

## Developer

**V. MANOJ**  
B.Tech (CSE) Student  
Takshashila University  
Ongur, Tindivanam, Villupuram District  
Tamil Nadu, India

---

*Created by V.MANOJ AT TAKSHASHILA UNIVERSITY*
