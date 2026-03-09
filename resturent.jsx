import "./HeroSection.css";
import "./resturent.css";
import React, { useState } from "react";

import 'bootstrap/dist/css/bootstrap.min.css';
import heroImg from "../assets/rr1.jpg";

const menuData = {
  Starters: [
    {
      name: "Mozzarella Dippers",
      price: "27$",
      desc: "Fried mozzarella sticks, marinara sauce",
    },
    {
      name: "Onion Rings",
      price: "32$",
      desc: "Fried onion rings, smoked aioli",
    },
    {
      name: "Fried Jalapeno",
      price: "52$",
      desc: "Fried jalapeno pickles, cheddar sauce",
    },
     {
      name: "Chilli Con Carne",
      price: "32$",
      desc: "Spicy ground beef, bacon, kidney beans",
    },
     {
      name: "Potato Skins",
      price: "42$",
      desc: "Crispy potato skins; bacon & cheddar or vegetables",
    },
    {
      name: "Buffalo Wings",
      price: "37$",
      desc: "Spicy chicken wings, blue cheese sauce, carrot, celery",
    },
  ],
  Mains: [
    {
      name: "Rusty’s Burger",
      price: "27$",
      desc: "Smoked pulled beef ribs, bbq sauce, cheddar, crispy onion",
    },
    {
      name: "Cajun Fish Steak",
      price: "32$",
      desc: "Cajun spicied seabass, deep fried baby potatoes, side salad",
    },
    {
      name: "Southern Fried Chicken",
      price: "52$",
      desc: "Cajun coated chicken breast, fries and honey mustard",
    },
     {
      name: "Crab Cake",
      price: "37$",
      desc: "Breaded crab cakes, tartar sauce, apple and fennel salad",
    },
     {
      name: "Baby Back Ribs",
      price: "32$",
      desc: "Bbq glazed baby pork ribs, coleslaw, fries",
    },
     {
      name: "Smokehouse Combo",
      price: "42$",
      desc: "Smoked beef brisket, rib and sausage, coleslaw, cornbread",
    },
  ],
  Salads: [
    {
      name: "Ceaser Salad",
      price: "47$",
      desc: "Romaine lettuce, croutons, parmigiano, Ceaser dressing.",
    },
    {
      name: "Waldorf Salad",
      price: "52$",
      desc: "Lettuce, celery, apple, grape, walnut, waldorf sauce",
    },
    {
      name: "Quinoa & Avocado Salad",
      price: "52$",
      desc: "Quinoa, avocado, mixed greens. Nuts, dried and fresh fruits",
    },
     {
      name: "Grilled Salmon Salad",
      price: "37$",
      desc: "Grilled salmon, mixed greens, capers, orange slices",
    },
     {
      name: "Chicken Cobb Salad",
      price: "32$",
      desc: "Iceberg lettuce, cherry tomatoes, blue cheese, avocado, bacon",
    },
     {
      name: "Salad Chicken",
      price: "42$",
      desc: "Ceaser dressing. Optional grilled chicken breast",
    },
  ],
  Wine: [
    {
      name: "Château d'Yquem 2011",
      price: "400$",
      desc: "Dessert Wine, Bordeaux, Graves, Sauternes.",
    },
    {
      name: "Alvear Cream NV",
      price: "30$",
      desc: "Dessert, Fortified Wine, Andalucia",
    },
    {
      name: "Chateau D'yquem 1990",
      price: "900$",
      desc: "Dessert Wine, Bordeaux, Graves, Sauternes",
    },
     {
      name: "La Grande Année 2007",
      price: "400$",
      desc: "Rosé, Champagne",
    },
     {
      name: "Sine Qua Non 2012",
      price: "520$",
      desc: "Syrah, Shiraz & Blends, California",
    },
     {
      name: "W.S. Keyes Winery 2006",
      price: "240$",
      desc: "Merlot, California, Napa, Howell Mountain",
    },
    
  ],
  
  Breakfast: [
    {
      name: "Egg Benedict",
      price: "60$",
      desc: "English muffin, beef, hollandaise sauce, poached egg.",
    },
    {
      name: "Texas Benedict",
      price: "30$",
      desc: "English muffin, short ribs, bbq sauce, poached egg.",
    },
    {
      name: "Rusty’s Omlette",
      price: "22$",
      desc: "Mozzarella, cheddar, caramelized onion, black beans.",
    },
     {
      name: "Salmon Bagel",
      price: "30$",
      desc: "Smoked salmon, cream cheese, dill, rocket, red onion.",
    },
     {
      name: "Breakfast Bagel",
      price: "33$",
      desc: "Chocolate, marshmallow, biscuit bar",
    },
     {
      name: "Rusty’s Pancake",
      price: "40$",
      desc: "Strawberry, white chocolate, dark chocolate, crispearls",
    },
  ],

  Dessert: [
    {
      name: "Bourbon Pecan Pie",
      price: "67$",
      desc: "Bourbon pecan stuffed pie, vanilla ice-cream",
    },
    {
      name: "New York Cheesecake",
      price: "50$",
      desc: "Cheesecake, strawberry & lime salad",
    },
    {
      name: "Rusty’s ice-cream",
      price: "32$",
      desc: "Vanilla, bourbon, cookie, chocolate ice-cream",
    },
     {
      name: "S’mores",
      price: "40$",
      desc: "Chocolate chip cookies, marshmallow, chocolate",
    },
     {
      name: "Rocky Road",
      price: "42$",
      desc: "Chocolate, marshmallow, biscuit bar",
    },
     {
      name: "Apple & Pear Crumble",
      price: "42$",
      desc: "Caramelized pear and apple, oat crumble, vanilla ice-cream",
    },
  ],
};

function HeroSection() {
   const [activeTab, setActiveTab] = useState("Starters");
  return (
    <>

      <div
        className="hero-section d-flex align-items-center justify-content-center text-center text-white"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
      </div>


       
    <section className="restaurant-section">
      <div className="restaurant-container">

        <div className="restaurant-rating animate__animated animate__fadeInUpBig">
          ★ ★ ★ ★ ★
        </div>

        <p className="restaurant-subtitle">
          AN EXPERIENCE FOR THE SENSES
        </p>

        <h1 className="restaurant-title">
          The Restaurant
        </h1>

        <p className="restaurant-desc">
          Led by Chef de Micheal Martin, The Restaurant is celebrated for its
          excellent cuisine and unique ambience. The gorgeous dining room
          features three open studio kitchens, allowing you to enjoy the
          sights and sounds of the culinary artistry on display. The menu
          showcases both Asian and European influences, with a tempting
          selection of classic favorites and creative dishes for you to
          sample. Cheese connoisseurs will be drawn to the Wine and Cheese
          Cellar, housed in five-meter-high glass walls, where our
          knowledgeable staff can introduce you to some of New York's
          greatest culinary treasures.
        </p>

        <div className="restaurant-info">

          <div className="info-block">
            <h3>Hours</h3>
            <ul>
              <li>Breakfast: 7.00 am – 11.00 am (daily)</li>
              <li>Lunch: 12.00 noon – 2.00 pm (daily)</li>
              <li>Dinner: open from 6.30 pm, last order at 10.00 pm (daily)</li>
            </ul>
          </div>

          <div className="info-block">
            <h3>Dress Code</h3>
            <p>Smart casual (no shorts, hats, or sandals permitted)</p>
          </div>

          <div className="info-block">
            <h3>Terrace</h3>
            <p>Open for drinks only</p>
          </div>

        </div>

      </div>
    </section>

    
      <section className="menu-section">
      <p className="menu-subtitle">LUXURY HOTEL</p>
      <h1 className="menu-title">Restaurant Menu</h1>

      {/* Tabs */}
      <div className="menu-tabs">
        {Object.keys(menuData).map((tab) => (
          <button
            key={tab}
            className={`menu-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Menu Items */}
      <div className="menu-items">
        {menuData[activeTab].map((item, index) => (
          <div className="menu-item" key={index}>
            <div className="menu-header">
              <h3>{item.name}</h3>
              <span>{item.price}</span>
            </div>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>

    </>
  );
}

export default HeroSection;
