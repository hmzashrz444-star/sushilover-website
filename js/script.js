// import images as relative image path won't work with vite/vercel.
import check from '../assets/check.svg'
import star from '../assets/star.svg'
import sushi12 from '../assets/sushi-12.png'
import sushi11 from '../assets/sushi-11.png'
import sushi10 from '../assets/sushi-10.png'

import AOS from "aos";
import "aos/dist/aos.css";

// init AOS animation
AOS.init({
    duration: 1000,
    offset: 100,
});

const trendingSushis = [
    'Make Sushi',
    'Nigiri Sushi',
    'Oshizushi',
    'Temaki Sushi',
    'Uramaki Sushi',
    'Inari Sushi'
];

const trendingDrinks = [
    "Oruncha",
    "Ofukucha",
    "Sakura Tea",
    "Kombu-cha",
    "Aojiru",
    "Mugicha",
]

const cards = [
    {
        imgSrc: sushi12,
        alt: "sushi-12",
        title: "Chezu Sushi",
        rating: "4.8",
        price: "$21.00"
    },
    {
        imgSrc: sushi11,
        alt: "sushi-11",
        title: "Originale Sushi",
        rating: "4.8",
        price: "$21.00",
        active: true
    },
    {
        imgSrc: sushi10,
        alt: "sushi-10",
        title: "Ramen Legendo",
        rating: "4.8",
        price: "$21.00"
    }
];

document.addEventListener("DOMContentLoaded", () => {
  const searchBtn = document.getElementById("search-btn");
  const searchBox = document.getElementById("search-box");
  const searchInput = document.getElementById("search-input");
  const searchSubmit = document.getElementById("search-submit");

  // Toggle search box when clicking the icon
  if (searchBtn && searchBox && searchInput) {
    searchBtn.addEventListener("click", () => {
      searchBox.style.display =
        searchBox.style.display === "none" ? "inline-block" : "none";
      searchInput.focus();
    });
  }

  // Handle search
  if (searchSubmit && searchInput) {
    searchSubmit.addEventListener("click", () => {
      const query = searchInput.value.trim().toLowerCase();
      if (query) {
        // For now just show results in console
        console.log("Searching for:", query);

        // Example: filter trending sushis and drinks
        const results = [
          ...trendingSushis.filter(item => item.toLowerCase().includes(query)),
          ...trendingDrinks.filter(item => item.toLowerCase().includes(query)),
          ...cards.filter(card => card.title.toLowerCase().includes(query)).map(card => card.title)
        ];

        if (results.length > 0) {
          alert("Found: " + results.join(", "));
        } else {
          alert("No results found for: " + query);
        }
      }
    });
  }
});