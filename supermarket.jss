ss
/* Basi Reset & Global Styles */
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: Arial, sans-serif;
    line-height: 1.6;
    color: #333;
    background-color: #f8f8f8;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

a {
    color: #007bff;
    text-decoration: none;
}

a:hover {
    text-decoration: underline;
}

.btn {
    display: inline-block;
    background-color: #007bff;
    color: #fff;
    padding: 10px 20px;
    border-radius: 5px;
    text-decoration: none;
    transition: background-color 0.3s ease;
    border: none; /* For button elements */
    cursor: pointer; /* For button elements */
}

.btn:hover {
    background-color: #0056b3;
    text-decoration: none;
}

/* Header */
.site-header {
    background-color: #fff;
    color: #333;
    padding: 15px 0;
    border-bottom: 1px solid #eee;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo a {
    font-size: 1.8em;
    font-weight: bold;
    color: #007bff;
    text-decoration: none;
}

.main-nav ul {
    list-style: none;
    display: flex; /* For horizontal navigation */
    align-items: center;
}

.main-nav li {
    margin-left: 25px;
}

.main-nav a {
    color: #555;
    font-weight: bold;
    transition: color 0.3s ease;
}

.main-nav a:hover {
    color: #007bff;
    text-decoration: none;
}

.cart-icon {
    position: relative;
}

.cart-badge {
    position: absolute;
    top: -10px;
    right: -15px;
    background-color: #dc3545; /* Red */
    color: #fff;
    border-radius: 50%;
    padding: 2px 7px;
    font-size: 0.8em;
}

/* Hero Section */
.hero-section {
    background: url('../images/hero-banner.jpg') no-repeat center center/cover; /* Placeholder, replace with your image */
    color: #fff;
    text-align: center;
    padding: 100px 20px;
    min-height: 400px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    z-index: 1; /* Ensure text is above overlay if any */
}

/* Optional: Add a subtle overlay to make text more readable */
.hero-section::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4); /* Dark overlay */
    z-index: -1; /* Place behind content */
}

.hero-content h1 {
    font-size: 3em;
    margin-bottom: 20px;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
}

.hero-content p {
    font-size: 1.2em;
    margin-bottom: 30px;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
}

/* Products Section */
.products-section, .about-section, .contact-section, .cart-summary {
    padding: 60px 0;
    text-align: center;
}

.products-section h2, .about-section h2, .contact-section h2, .cart-summary h2 {
    font-size: 2.5em;
    margin-bottom: 40px;
    color: #007bff;
}

.product-grid {
    display: grid;
    /* Responsive grid: auto-fit creates as many columns as fit, minmax ensures min width 280px, max 1fr */
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 30px;
}

.product-card {
    background-color: #fff;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 20px;
    text-align: center;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    transition: transform 0.2s ease-in-out;
}

.product-card:hover {
    transform: translateY(-5px);
}

.product-card img {
    max-width: 100%;
    height: 180px; /* Fixed height for consistency */
    object-fit: cover; /* Ensures image covers area without distortion */
    border-radius: 4px;
    margin-bottom: 15px;
}

.product-card h3 {
    font-size: 1.5em;
    margin-bottom: 10px;
    color: #333;
}

.product-card .price {
    font-size: 1.2em;
    font-weight: bold;
    color: #28a745; /* Green for price */
    margin-bottom: 15px;
}

.add-to-cart-btn {
    background-color: #28a745; /* Green */
    color: #fff;
    padding: 10px 15px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1em;
    transition: background-color 0.3s ease;
}

.add-to-cart-btn:hover {
    background-color: #218838;
}

/* Cart Summary Section */
.cart-summary {
    background-color: #e9f7ef; /* Light green background */
    border-top: 2px solid #28a745;
    margin-top: 40px;
}

#cart-items {
    list-style: none;
    padding: 0;
    margin-bottom: 20px;
    max-height: 300px; /* Limit height for scroll if many items */
    overflow-y: auto;
    border: 1px solid #c3e6cb;
    border-radius: 5px;
    background-color: #fff;
}

#cart-items li {
    padding: 10px 15px;
    border-bottom: 1px dashed #eee;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

#cart-items li:last-child {
    border-bottom: none;
}

.cart-item-remove {
    background: none;
    border: none;
    color: #dc3545;
    cursor: pointer;
    font-size: 1.2em;
}

.cart-total {
    font-size: 1.5em;
    font-weight: bold;
    margin-top: 20px;
    color: #333;
}

.checkout-btn {
    background-color: #007bff;
    margin-top: 20px;
}

.checkout-btn:hover {
    background-color: #0056b3;
}

/* About & Contact Sections */
.about-section p, .contact-section p {
    font-size: 1.1em;
    max-width: 800px;
    margin: 0 auto 20px auto;
}

/* Footer */
.site-footer {
    background-color: #333;
    color: #fff;
    text-align: center;
    padding: 30px 0;
    margin-top: 40px;
}

/* Responsive Design */
@media (max-width: 768px) {
    .header-content {
        flex-direction: column;
        text-align: center;
    }

    .main-nav ul {
        flex-direction: column;
        margin-top: 15px;
    }

    .main-nav li {
        margin: 10px 0;
    }

    .hero-content h1 {
        font-size: 2.2em;
    }

    .hero-content p {
        font-size: 1em;
    }

    .products-section h2, .about-section h2, .contact-section h2, .cart-summary h2 {
        font-size: 2em;
    }

    .product-grid {
        grid-template-columns: 1fr; /* Single column on small screens */
    }
}

@media (max-width: 480px) {
    .site-header {
        padding: 10px 0;
    }
    .logo a {
        font-size: 1.5em;
    }
    .main-nav li {
        margin: 5px 0;
    }
    .hero-section {
        padding: 60px 15px;
    }
    .hero-content h1 {
        font-size: 1.8em;
    }
    .hero-content p {
        font-size: 0.9em;
    }
    .products-section, .about-section, .contact-section, .cart-summary {
        padding: 30px 0;
    }
}
