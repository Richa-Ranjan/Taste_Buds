// Site interactions: routing, page templates, menus, gallery, chatbot and forms.
export default function initSite() {
    (function () {
      // Hero Slideshow
      const slides = document.querySelectorAll('.hero-slide');
      const dots = document.querySelectorAll('.slide-dot');
      let currentSlide = 0;
      function showSlide(idx) {
        currentSlide = idx;
        slides.forEach((s, i) => {
          s.style.opacity = i === idx ? '1' : '0';
        });
        dots.forEach((d, i) => {
          d.classList.toggle('bg-champagne-gold', i === idx);
          d.classList.toggle('bg-light-on-primary/50', i !== idx);
        });
      }
      dots.forEach((d) => d.addEventListener('click', () => showSlide(Number(d.dataset.slide))));
      setInterval(() => showSlide((currentSlide + 1) % slides.length), 5500);

      // Mobile Menu
      const mobileBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
          mobileMenu.hidden = !mobileMenu.hidden;
          mobileBtn.setAttribute('aria-expanded', String(!mobileMenu.hidden));
        });
      }

      // Shared canonical menu catalogue is available to the chatbot on every page.
      window.tasteBudsMenuSource = [{"menu": "ice", "section": "Ice Creams", "name": "Triple Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Shahi Tukda"}, {"menu": "ice", "section": "Ice Creams", "name": "Cassata Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Arabian Delight"}, {"menu": "ice", "section": "Ice Creams", "name": "Kulfi Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Gulkand Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Mango Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Paan Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Chikoo (Sapota) Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Cardamom Pistachio Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Saffron Almond Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Rose Petal Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Masala Chai Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Coconut Cardamom Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Jaggery Vanilla Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Guava Swirl Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Coconut Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Blueberry Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Honey Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Irish Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Fruit Salad with Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Caramel Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Chocolate Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Vanilla Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Strawberry Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Butter Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Pista Ice Cream"}, {"menu": "ice", "section": "Ice Creams", "name": "Hot Chocolate"}, {"menu": "bengali", "section": "Bengali Veg Starters", "name": "Mini Mochar Chop"}, {"menu": "bengali", "section": "Bengali Veg Starters", "name": "Postor Bora"}, {"menu": "bengali", "section": "Bengali Veg Starters", "name": "Cocktail Paneer Pasanda"}, {"menu": "bengali", "section": "Bengali Veg Starters", "name": "Chhana Motorshutir Chop"}, {"menu": "bengali", "section": "Bengali Non-Veg Starters", "name": "Gandhoraj Fried Chicken"}, {"menu": "bengali", "section": "Bengali Non-Veg Starters", "name": "Lote Machher Bora"}, {"menu": "bengali", "section": "Bengali Non-Veg Starters", "name": "Mourola Machher Fry"}, {"menu": "bengali", "section": "Bengali Non-Veg Starters", "name": "Bagda Chingri Cutlet"}, {"menu": "bengali", "section": "Bengali Non-Veg Starters", "name": "Cocktail Fish Finger"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Green Peas Kachori"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Radhaballavi"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Luchi"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Bhaja Masala Aloo Dum"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Lomba Begun Bhaja"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Cholar Dal Narkel Diye"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Fish Paturi"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Fish Fry"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Fish Roll"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Kancha Lonka Dhonepata Murgi"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Bengali Chicken Kosha"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Chicken Dak Bungalow"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Golda Chingrir Malaikari"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Chital Macher Muitha"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Golbarir Kosha Mangsho"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Basanti Pulao"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Kaju Kismis Pulao"}, {"menu": "bengali", "section": "Main Course Non-Veg", "name": "Steamed Basmati"}, {"menu": "bengali", "section": "Main Course Veg", "name": "Mochar Paturi"}, {"menu": "bengali", "section": "Main Course Veg", "name": "Vegetable Cutlet"}, {"menu": "bengali", "section": "Main Course Veg", "name": "Fulkopir Roast"}, {"menu": "bengali", "section": "Main Course Veg", "name": "Aloo Rosha"}, {"menu": "bengali", "section": "Main Course Veg", "name": "Borir Jhal"}, {"menu": "bengali", "section": "Main Course Veg", "name": "Chhanar Kalia"}, {"menu": "bengali", "section": "Main Course Veg", "name": "Dhokar Dalna"}, {"menu": "bengali", "section": "Main Course Veg", "name": "Chanar Kofta"}, {"menu": "bengali", "section": "Bengali Fish Dishes", "name": "Shorshe Ilish (Hilsa in Mustard)"}, {"menu": "bengali", "section": "Bengali Fish Dishes", "name": "Macher Jhol"}, {"menu": "bengali", "section": "Bengali Fish Dishes", "name": "Doi Maach"}, {"menu": "bengali", "section": "Bengali Fish Dishes", "name": "Chingri Malai Curry"}, {"menu": "bengali", "section": "Bengali Fish Dishes", "name": "Ilish Bhapa"}, {"menu": "bengali", "section": "Bengali Fish Dishes", "name": "Rui Kalia"}, {"menu": "bengali", "section": "Bengali Fish Dishes", "name": "Pabda Jhal"}, {"menu": "bengali", "section": "Bengali Fish Dishes", "name": "Chingri Posto"}, {"menu": "bengali", "section": "Bengali Fish Dishes", "name": "Tel Koi"}, {"menu": "bengali", "section": "Sweet Endings", "name": "Kolkatar Rosogolla"}, {"menu": "bengali", "section": "Sweet Endings", "name": "Pantua"}, {"menu": "bengali", "section": "Sweet Endings", "name": "Rajbhog"}, {"menu": "bengali", "section": "Sweet Endings", "name": "Makha Sandesh"}, {"menu": "bengali", "section": "Sweet Endings", "name": "Sandesh Paturi"}, {"menu": "bengali", "section": "Sweet Endings", "name": "Hot Malpua"}, {"menu": "bengali", "section": "Sweet Endings", "name": "Mishti Doi"}, {"menu": "bengali", "section": "Live Chaat & Soup", "name": "Fuchka – Khatta"}, {"menu": "bengali", "section": "Live Chaat & Soup", "name": "Fuchka – Meetha"}, {"menu": "bengali", "section": "Live Chaat & Soup", "name": "Fuchka – Dahi"}, {"menu": "bengali", "section": "Live Chaat & Soup", "name": "Churmur"}, {"menu": "bengali", "section": "Live Chaat & Soup", "name": "Papri Chaat"}, {"menu": "bengali", "section": "Live Chaat & Soup", "name": "Dahi Vada"}, {"menu": "bengali", "section": "Live Chaat & Soup", "name": "Chicken Shorba"}, {"menu": "bengali", "section": "Live Chaat & Soup", "name": "Tomato Basil Shorba"}, {"menu": "bengali", "section": "Salads", "name": "Fresh Garden Greens"}, {"menu": "bengali", "section": "Salads", "name": "Russian Salad"}, {"menu": "bengali", "section": "Salads", "name": "Bean Sprout Salad"}, {"menu": "bengali", "section": "Salads", "name": "Waldorf Salad"}, {"menu": "classic", "section": "Breads & Rice", "name": "Naan"}, {"menu": "classic", "section": "Breads & Rice", "name": "Masala Kulcha"}, {"menu": "classic", "section": "Breads & Rice", "name": "Tandoori Roti"}, {"menu": "classic", "section": "Breads & Rice", "name": "Lachha Paratha"}, {"menu": "classic", "section": "Breads & Rice", "name": "Roomali Roti"}, {"menu": "classic", "section": "Breads & Rice", "name": "Hing Kachori"}, {"menu": "classic", "section": "Breads & Rice", "name": "Matar Kachori"}, {"menu": "classic", "section": "Breads & Rice", "name": "Shahi Jeera Pulao"}, {"menu": "classic", "section": "Breads & Rice", "name": "Zafrani Pulao"}, {"menu": "classic", "section": "Breads & Rice", "name": "Basanti Pulao"}, {"menu": "classic", "section": "Breads & Rice", "name": "Steamed Basmati"}, {"menu": "classic", "section": "Breads & Rice", "name": "Veg Biryani"}, {"menu": "classic", "section": "Dessert", "name": "Gulab Jamun"}, {"menu": "classic", "section": "Dessert", "name": "Malpua"}, {"menu": "classic", "section": "Dessert", "name": "Baked Gulab Jamun"}, {"menu": "classic", "section": "Dessert", "name": "Baked Rasgulla"}, {"menu": "classic", "section": "Dessert", "name": "Baked Mihidana"}, {"menu": "classic", "section": "Dessert", "name": "Rasmalai"}, {"menu": "classic", "section": "Dessert", "name": "Gajar Ka Halwa"}, {"menu": "classic", "section": "Dessert", "name": "Moong Dal Halwa"}, {"menu": "classic", "section": "Dessert", "name": "Kesaria Jalebi"}, {"menu": "classic", "section": "Dessert", "name": "Rabri"}, {"menu": "classic", "section": "Dessert", "name": "Ice Cream (choose 2 flavours)"}, {"menu": "classic", "section": "Soup & Salad", "name": "Chicken Clear Soup"}, {"menu": "classic", "section": "Soup & Salad", "name": "Chicken Sweet Corn Soup"}, {"menu": "classic", "section": "Soup & Salad", "name": "Cream of Chicken Soup"}, {"menu": "classic", "section": "Soup & Salad", "name": "Tomato Basil Shorba"}, {"menu": "classic", "section": "Soup & Salad", "name": "Lemon Coriander Soup"}, {"menu": "classic", "section": "Soup & Salad", "name": "Manchow Soup"}, {"menu": "classic", "section": "Soup & Salad", "name": "Hot & Sour Soup"}, {"menu": "classic", "section": "Soup & Salad", "name": "Fresh Green Salad"}, {"menu": "classic", "section": "Soup & Salad", "name": "Kachumber"}, {"menu": "classic", "section": "Soup & Salad", "name": "Lachha Salad"}, {"menu": "classic", "section": "Soup & Salad", "name": "Beans Sprout Salad"}, {"menu": "classic", "section": "Soup & Salad", "name": "Russian Salad"}, {"menu": "classic", "section": "Soup & Salad", "name": "Charred Grilled Veg"}, {"menu": "classic", "section": "Soup & Salad", "name": "Chicken Caesar Salad"}, {"menu": "classic", "section": "Veg Main Course", "name": "Dal Makhani"}, {"menu": "classic", "section": "Veg Main Course", "name": "Dal Panchmel"}, {"menu": "classic", "section": "Veg Main Course", "name": "Yellow Dal Tadka"}, {"menu": "classic", "section": "Veg Main Course", "name": "Paneer Makhanwala"}, {"menu": "classic", "section": "Veg Main Course", "name": "Paneer Tikka Lababdar"}, {"menu": "classic", "section": "Veg Main Course", "name": "Shahi Paneer"}, {"menu": "classic", "section": "Veg Main Course", "name": "Malai Kofta"}, {"menu": "classic", "section": "Veg Main Course", "name": "Navratan Korma"}, {"menu": "classic", "section": "Veg Main Course", "name": "Tawa Tamanchi"}, {"menu": "classic", "section": "Veg Main Course", "name": "Mix Veg Jalfrezi"}, {"menu": "classic", "section": "Veg Main Course", "name": "Kadhai Vegetables"}, {"menu": "classic", "section": "Veg Main Course", "name": "Kashmiri Aloo Dum"}, {"menu": "classic", "section": "Non-Veg Appetizers", "name": "Murgh Reshmi Kebab"}, {"menu": "classic", "section": "Non-Veg Appetizers", "name": "Murgh Hariyali Kebab"}, {"menu": "classic", "section": "Non-Veg Appetizers", "name": "Murgh Badami Kebab"}, {"menu": "classic", "section": "Non-Veg Appetizers", "name": "Murgh Tikka"}, {"menu": "classic", "section": "Non-Veg Appetizers", "name": "Gandhoraj Fried Chicken"}, {"menu": "classic", "section": "Non-Veg Appetizers", "name": "Chicken Lollipop"}, {"menu": "classic", "section": "Non-Veg Appetizers", "name": "Chicken Shashlik"}, {"menu": "classic", "section": "Non-Veg Appetizers", "name": "Fish Tikka – Gandharaj"}, {"menu": "classic", "section": "Non-Veg Appetizers", "name": "Fish Tikka – Ajwaini"}, {"menu": "classic", "section": "Non-Veg Appetizers", "name": "Fish Tikka – Malai"}, {"menu": "classic", "section": "Non-Veg Appetizers", "name": "Cocktail Fish Finger"}, {"menu": "classic", "section": "Non-Veg Appetizers", "name": "Fish Orly"}, {"menu": "classic", "section": "Non-Veg Main Course", "name": "Fish Amritsari"}, {"menu": "classic", "section": "Non-Veg Main Course", "name": "Diamond Fish Fry"}, {"menu": "classic", "section": "Non-Veg Main Course", "name": "Grilled Fish with Lemon Butter"}, {"menu": "classic", "section": "Non-Veg Main Course", "name": "Kadhai Murgh"}, {"menu": "classic", "section": "Non-Veg Main Course", "name": "Murgh Makhanwala"}, {"menu": "classic", "section": "Non-Veg Main Course", "name": "Murgh Tikka Lababdar"}, {"menu": "classic", "section": "Non-Veg Main Course", "name": "Murgh Rezala"}, {"menu": "classic", "section": "Non-Veg Main Course", "name": "Chicken Chaap"}, {"menu": "classic", "section": "Non-Veg Main Course", "name": "Chicken Biryani"}, {"menu": "classic", "section": "Non-Veg Main Course", "name": "Mutton Kosha"}, {"menu": "classic", "section": "Non-Veg Main Course", "name": "Mutton Bhuna"}, {"menu": "classic", "section": "Non-Veg Main Course", "name": "Mutton Rogan Josh"}, {"menu": "classic", "section": "Non-Veg Main Course", "name": "Mutton Biryani"}, {"menu": "classic", "section": "Veg Appetizers", "name": "Paneer Tikka – Ajwaini"}, {"menu": "classic", "section": "Veg Appetizers", "name": "Paneer Tikka – Achari"}, {"menu": "classic", "section": "Veg Appetizers", "name": "Paneer Tikka – Kasturi"}, {"menu": "classic", "section": "Veg Appetizers", "name": "Paneer Shashlik"}, {"menu": "classic", "section": "Veg Appetizers", "name": "Tandoori Aloo"}, {"menu": "classic", "section": "Veg Appetizers", "name": "Hara Bhara Kebab"}, {"menu": "classic", "section": "Veg Appetizers", "name": "Dahi Kebab"}, {"menu": "classic", "section": "Veg Appetizers", "name": "Cheese & Corn Croquette"}, {"menu": "classic", "section": "Veg Appetizers", "name": "Crispy Chilli Baby Corn"}, {"menu": "classic", "section": "Chaat Counter", "name": "Fuchka – Khatta"}, {"menu": "classic", "section": "Chaat Counter", "name": "Fuchka – Meetha"}, {"menu": "classic", "section": "Chaat Counter", "name": "Fuchka – Dahi"}, {"menu": "classic", "section": "Chaat Counter", "name": "Papri Chaat"}, {"menu": "classic", "section": "Chaat Counter", "name": "Aloo Tikki Chhole"}, {"menu": "classic", "section": "Chaat Counter", "name": "Dahi Vada"}, {"menu": "classic", "section": "Chaat Counter", "name": "Raj Kachori"}, {"menu": "classic", "section": "Chaat Counter", "name": "Bhature Chhole"}, {"menu": "classic", "section": "Chaat Counter", "name": "Pav Bhaji"}, {"menu": "classic", "section": "Chaat Counter", "name": "Kulcha Chhole"}, {"menu": "classic", "section": "Chaat Counter", "name": "Chilla"}, {"menu": "classic", "section": "Chaat Counter", "name": "Samosa Ragda Chaat"}, {"menu": "fusion", "section": "Global Corners", "name": "Amritsari Counter – Reshmi Roomali"}, {"menu": "fusion", "section": "Global Corners", "name": "Amritsari Kulcha"}, {"menu": "fusion", "section": "Global Corners", "name": "Chholey Amritsari"}, {"menu": "fusion", "section": "Global Corners", "name": "Dal Makhni"}, {"menu": "fusion", "section": "Global Corners", "name": "Soya Chaap"}, {"menu": "fusion", "section": "Global Corners", "name": "Keema Chholey"}, {"menu": "fusion", "section": "Global Corners", "name": "Lucknowi Corner – Mutton Galouti Kebab"}, {"menu": "fusion", "section": "Global Corners", "name": "Vegetable Galouti Kebab"}, {"menu": "fusion", "section": "Global Corners", "name": "Ulta Tawa Paratha"}, {"menu": "fusion", "section": "Global Corners", "name": "Khowsuey Counter"}, {"menu": "fusion", "section": "Global Corners", "name": "Mutton Haleem Counter"}, {"menu": "fusion", "section": "Fresh & Crisp", "name": "Fresh Garden Greens"}, {"menu": "fusion", "section": "Fresh & Crisp", "name": "Russian Salad"}, {"menu": "fusion", "section": "Fresh & Crisp", "name": "Pasta Salad"}, {"menu": "fusion", "section": "Fresh & Crisp", "name": "Caesar Salad"}, {"menu": "fusion", "section": "Fresh & Crisp", "name": "Hawaiian Salad"}, {"menu": "fusion", "section": "Fresh & Crisp", "name": "Bean Sprout Salad"}, {"menu": "fusion", "section": "Fresh & Crisp", "name": "Chinese Bhel"}, {"menu": "fusion", "section": "Non-Veg Small Plates", "name": "Crispy Chilli Chicken"}, {"menu": "fusion", "section": "Non-Veg Small Plates", "name": "Hot Basil Chicken"}, {"menu": "fusion", "section": "Non-Veg Small Plates", "name": "Chicken Thai Wanton"}, {"menu": "fusion", "section": "Non-Veg Small Plates", "name": "Pan-Fried Fish"}, {"menu": "fusion", "section": "Non-Veg Small Plates", "name": "Fish Orly"}, {"menu": "fusion", "section": "Non-Veg Small Plates", "name": "Prawn Tempura"}, {"menu": "fusion", "section": "Non-Veg Small Plates", "name": "Chicken Kebab – Reshmi"}, {"menu": "fusion", "section": "Non-Veg Small Plates", "name": "Chicken Kebab – Malai"}, {"menu": "fusion", "section": "Non-Veg Small Plates", "name": "Chicken Kebab – Hariyali"}, {"menu": "fusion", "section": "Charcoal Grill", "name": "Chicken Pyare Kebab"}, {"menu": "fusion", "section": "Charcoal Grill", "name": "Chicken Tikka – Malai"}, {"menu": "fusion", "section": "Charcoal Grill", "name": "Chicken Tikka – Hariyali"}, {"menu": "fusion", "section": "Charcoal Grill", "name": "Chicken Tikka – Reshmi"}, {"menu": "fusion", "section": "Charcoal Grill", "name": "Chicken Tikka – Tangdi"}, {"menu": "fusion", "section": "Charcoal Grill", "name": "Paneer Tikka – Malai"}, {"menu": "fusion", "section": "Charcoal Grill", "name": "Paneer Tikka – Kasuri Methi"}, {"menu": "fusion", "section": "Charcoal Grill", "name": "Paneer Tikka – Ajwaini"}, {"menu": "fusion", "section": "Charcoal Grill", "name": "Paneer Tikka – Achari"}, {"menu": "fusion", "section": "Charcoal Grill", "name": "Vegetable Seekh Kebab"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Green Peas Kachori"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Naan"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Masala Kulcha"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Roomali Roti"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Kashmiri Aloo Dum"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Dal Maharani"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Paneer Pasanda"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Paneer Tikka Lababdar"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Kadai Paneer"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Tawa Tamanchi"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Navratan Korma"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Kadai Vegetable"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Corn Palak"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Methi Mutter Malai"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Malai Kofta"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Vegetable Biryani"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Zafrani Pulao"}, {"menu": "fusion", "section": "Main Course – Veg", "name": "Steamed Basmati"}, {"menu": "fusion", "section": "Veg Small Plates", "name": "Honey Chilli Baby Corn"}, {"menu": "fusion", "section": "Veg Small Plates", "name": "Cheese Corn Balls"}, {"menu": "fusion", "section": "Veg Small Plates", "name": "Paneer Shashlik"}, {"menu": "fusion", "section": "Veg Small Plates", "name": "Jalapeño Cheese Poppers"}, {"menu": "fusion", "section": "Veg Small Plates", "name": "Hara Bhara Kebab"}, {"menu": "fusion", "section": "Veg Small Plates", "name": "Dahi Ke Kebab"}, {"menu": "fusion", "section": "Veg Small Plates", "name": "Cocktail Samosa"}, {"menu": "fusion", "section": "Veg Small Plates", "name": "Cheese Corn Roll"}, {"menu": "fusion", "section": "Main Course – Non-Veg", "name": "Diamond Fish Fry"}, {"menu": "fusion", "section": "Main Course – Non-Veg", "name": "Fish Cordon Bleu"}, {"menu": "fusion", "section": "Main Course – Non-Veg", "name": "Prawn Malaikari"}, {"menu": "fusion", "section": "Main Course – Non-Veg", "name": "Chicken Chaap"}, {"menu": "fusion", "section": "Main Course – Non-Veg", "name": "Chicken Tikka Lababdar"}, {"menu": "fusion", "section": "Main Course – Non-Veg", "name": "Chicken Korma"}, {"menu": "fusion", "section": "Main Course – Non-Veg", "name": "Mutton Rogan Josh"}, {"menu": "fusion", "section": "Main Course – Non-Veg", "name": "Mutton Rahra"}, {"menu": "fusion", "section": "Main Course – Non-Veg", "name": "Mutton Korma"}, {"menu": "fusion", "section": "Main Course – Non-Veg", "name": "Mutton Dum Biryani"}, {"menu": "fusion", "section": "Main Course – Non-Veg", "name": "Awadhi Chicken Biryani"}, {"menu": "fusion", "section": "Desserts", "name": "Daulat Ki Chaat"}, {"menu": "fusion", "section": "Desserts", "name": "Kesaria Jalebi with Rabri"}, {"menu": "fusion", "section": "Desserts", "name": "Malpua with Rabri"}, {"menu": "fusion", "section": "Desserts", "name": "Sandesh Paturi"}, {"menu": "fusion", "section": "Desserts", "name": "Kesaria Rajbhog"}, {"menu": "fusion", "section": "Desserts", "name": "Baked Chum Chum"}, {"menu": "fusion", "section": "Desserts", "name": "Hot Brownie"}, {"menu": "fusion", "section": "Desserts", "name": "Tiramisu"}, {"menu": "fusion", "section": "Desserts", "name": "Assorted Mousse"}, {"menu": "fusion", "section": "Desserts", "name": "Ice Cream – Nolen Gur"}, {"menu": "fusion", "section": "Desserts", "name": "Ice Cream – Daab Malai"}, {"menu": "fusion", "section": "Desserts", "name": "Ice Cream – Chocolate"}, {"menu": "fusion", "section": "Desserts", "name": "Ice Cream – Mango"}, {"menu": "fusion", "section": "Desserts", "name": "Ice Cream – Strawberry"}, {"menu": "fusion", "section": "Live Experiences", "name": "Fuchka"}, {"menu": "fusion", "section": "Live Experiences", "name": "Papri Chaat"}, {"menu": "fusion", "section": "Live Experiences", "name": "Dahi Vada"}, {"menu": "fusion", "section": "Live Experiences", "name": "Ragda Samosa Chaat"}, {"menu": "fusion", "section": "Live Experiences", "name": "Mini Raj Kachori"}, {"menu": "fusion", "section": "Live Experiences", "name": "Chicken Hot & Sour Soup"}, {"menu": "fusion", "section": "Live Experiences", "name": "Cream of Mushroom Soup"}, {"menu": "fusion", "section": "Live Experiences", "name": "Chicken & Cheese Momo"}, {"menu": "fusion", "section": "Live Experiences", "name": "Gandhoraj Momo"}, {"menu": "fusion", "section": "Live Experiences", "name": "Classic Veg Momo"}, {"menu": "fusion", "section": "Live Experiences", "name": "Corn & Mushroom Momo"}, {"menu": "fusion", "section": "Live Experiences", "name": "Live Mini Pizza – Chicken"}, {"menu": "fusion", "section": "Live Experiences", "name": "Live Mini Pizza – Veg"}, {"menu": "speciality", "section": "Gourmet Veg Appetizers", "name": "Honey Chilli Baby Corn"}, {"menu": "speciality", "section": "Gourmet Veg Appetizers", "name": "Cheese Corn Ball"}, {"menu": "speciality", "section": "Gourmet Veg Appetizers", "name": "Paneer Shashlik"}, {"menu": "speciality", "section": "Gourmet Veg Appetizers", "name": "Jalapeño Cheese Poppers"}, {"menu": "speciality", "section": "Gourmet Veg Appetizers", "name": "Hara Bhara Kebab"}, {"menu": "speciality", "section": "Gourmet Veg Appetizers", "name": "Dahi Ke Kebab"}, {"menu": "speciality", "section": "Gourmet Veg Appetizers", "name": "Cocktail Samosa"}, {"menu": "speciality", "section": "Charcoal Grill", "name": "Chicken Pyare Kebab"}, {"menu": "speciality", "section": "Charcoal Grill", "name": "Chicken Tikka – Malai"}, {"menu": "speciality", "section": "Charcoal Grill", "name": "Chicken Tikka – Hariyali"}, {"menu": "speciality", "section": "Charcoal Grill", "name": "Chicken Tikka – Kasuri Methi"}, {"menu": "speciality", "section": "Charcoal Grill", "name": "Chicken Tikka – Reshmi"}, {"menu": "speciality", "section": "Charcoal Grill", "name": "Chicken Tikka – Tangdi"}, {"menu": "speciality", "section": "Charcoal Grill", "name": "Paneer Tikka – Malai"}, {"menu": "speciality", "section": "Charcoal Grill", "name": "Paneer Tikka – Kasuri Methi"}, {"menu": "speciality", "section": "Charcoal Grill", "name": "Paneer Tikka – Ajwaini"}, {"menu": "speciality", "section": "Charcoal Grill", "name": "Paneer Tikka – Achari"}, {"menu": "speciality", "section": "Charcoal Grill", "name": "Vegetable Seekh Kebab"}, {"menu": "speciality", "section": "Signature Live Experiences", "name": "Amritsari Counter – Reshmi Roomali"}, {"menu": "speciality", "section": "Signature Live Experiences", "name": "Amritsari Kulcha"}, {"menu": "speciality", "section": "Signature Live Experiences", "name": "Chholey Amritsari"}, {"menu": "speciality", "section": "Signature Live Experiences", "name": "Dal Makhni"}, {"menu": "speciality", "section": "Signature Live Experiences", "name": "Soya Chaap"}, {"menu": "speciality", "section": "Signature Live Experiences", "name": "Keema Chholey"}, {"menu": "speciality", "section": "Signature Live Experiences", "name": "Mutton Haleem Counter"}, {"menu": "speciality", "section": "Signature Live Experiences", "name": "Khowsuey Counter"}, {"menu": "speciality", "section": "Signature Live Experiences", "name": "Lucknowi Corner – Mutton Galouti"}, {"menu": "speciality", "section": "Signature Live Experiences", "name": "Vegetable Galouti"}, {"menu": "speciality", "section": "Signature Live Experiences", "name": "Ulta Tawa Paratha"}, {"menu": "speciality", "section": "Gourmet Non-Veg Appetizers", "name": "Crispy Chilli Chicken"}, {"menu": "speciality", "section": "Gourmet Non-Veg Appetizers", "name": "Hot Basil Chicken"}, {"menu": "speciality", "section": "Gourmet Non-Veg Appetizers", "name": "Chicken Thai Wanton"}, {"menu": "speciality", "section": "Gourmet Non-Veg Appetizers", "name": "Pan-Fried Fish"}, {"menu": "speciality", "section": "Gourmet Non-Veg Appetizers", "name": "Fish Orly"}, {"menu": "speciality", "section": "Gourmet Non-Veg Appetizers", "name": "Prawn Tempura"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Diamond Fish Fry"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Fish Cordon Bleu"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Prawn Malaikari"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Chicken Chaap"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Chicken Tikka Lababdar"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Chicken Korma"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Chicken Do Pyaza"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Mutton Rogan Josh"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Mutton Rahra"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Mutton Korma"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Mutton Do Pyaza"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Mutton Dum Biryani"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Awadhi Chicken Biryani"}, {"menu": "speciality", "section": "Main Course Non-Veg", "name": "Zafrani Pulao"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Daulat Ki Chaat"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Kesaria Jalebi with Rabri"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Malpua with Rabri"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Sandesh Paturi"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Kesaria Rajbhog"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Baked Chum Chum"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Gajar Halwa"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Moong Dal Halwa"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Hot Brownie"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Baked Alaska"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Tiramisu"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Assorted Mousse"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Ice Cream – Tutti Frutti"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Ice Cream – Monte Carlo"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Stone Ice Cream"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Nolen Gur Kulfi"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Daab Malai Kulfi"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Pista Kulfi"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Sitafal Kulfi"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Mango Kulfi"}, {"menu": "speciality", "section": "Dessert Theatre", "name": "Kiwi Kulfi"}, {"menu": "speciality", "section": "Salads", "name": "Fresh Garden Greens"}, {"menu": "speciality", "section": "Salads", "name": "Russian Salad"}, {"menu": "speciality", "section": "Salads", "name": "Pasta Salad"}, {"menu": "speciality", "section": "Salads", "name": "Caesar Salad"}, {"menu": "speciality", "section": "Salads", "name": "Hawaiian Salad"}, {"menu": "speciality", "section": "Salads", "name": "Bean Sprout Salad"}, {"menu": "speciality", "section": "Salads", "name": "Chinese Bhel"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Green Peas Kachori"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Thin Crust Naan"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Masala Kulcha"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Roomali Roti"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Kashmiri Aloo Dum"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Dal Maharani"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Vegetable Cutlet"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Paneer Pasanda"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Paneer Tikka Lababdar"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Kadai Paneer"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Paneer Makhani"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Tawa Tamanchi"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Navratan Korma"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Kadai Vegetable"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Corn Palak"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Methi Mutter Malai"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Malai Kofta"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Vegetable Biryani"}, {"menu": "speciality", "section": "Main Course Veg", "name": "Steamed Basmati"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Fuchka"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Papri Chaat"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Dahi Vada"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Ragda Samosa Chaat"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Chilla"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Chicken Hot & Sour Soup"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Cream of Mushroom Soup"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Chicken & Cheese Momo"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Gandhoraj Momo"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Water Chestnut Momo"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Classic Veg Momo"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Corn & Mushroom Momo"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Zucchini-Carrot-Beetroot Momo"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Mini Pizza – Chicken"}, {"menu": "speciality", "section": "Live Counter Collection", "name": "Mini Pizza – Veg"}, {"menu": "biryani", "section": "Non-Veg Main Course", "name": "Chicken Biryani"}];
      // Diet is assigned only where the source section explicitly identifies it.
      // Everything else remains unconfirmed until the client verifies it.
      window.tasteBudsMenuSource = window.tasteBudsMenuSource.map(dish => {
        const section = String(dish.section || '').toLowerCase();
        let diet = 'unconfirmed';
        if (/\begg\b/.test(section)) diet = 'egg';
        else if (/\bnon[ -]?veg(?:etarian)?\b/.test(section)) diet = 'non-veg';
        else if (/\bveg(?:etarian)?\b/.test(section)) diet = 'veg';
        return { ...dish, diet };
      });

      // Quick Help Chatbot — menu-aware, typo-tolerant, concise and duplicate-free.
      const helpPanel = document.getElementById('quick-help-panel');
      const toggleHelp = document.getElementById('toggle-help-btn');
      const closeHelp = document.getElementById('close-help-btn');
      const helpMessages = document.getElementById('help-messages');
      const chatbotForm = document.getElementById('chatbot-form');
      const chatbotInput = document.getElementById('chatbot-input');
      if (toggleHelp && helpPanel) toggleHelp.addEventListener('click', () => { helpPanel.hidden = !helpPanel.hidden; });
      if (closeHelp && helpPanel) closeHelp.addEventListener('click', () => { helpPanel.hidden = true; });

      const normalizeFoodText = (value) => String(value || '').toLowerCase()
        .normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
      const editDistance = (a, b) => {
        if (a === b) return 0;
        if (!a) return b.length; if (!b) return a.length;
        let prev = Array.from({length: b.length + 1}, (_, i) => i);
        for (let i = 1; i <= a.length; i++) {
          const cur = [i];
          for (let j = 1; j <= b.length; j++) cur[j] = Math.min(cur[j-1] + 1, prev[j] + 1, prev[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
          prev = cur;
        }
        return prev[b.length];
      };
      const getMenuData = () => Array.isArray(window.tasteBudsMenuSource) ? window.tasteBudsMenuSource : [];
      const menuLabelMap = {ice:'Ice Creams',bengali:'Bengali Heritage',classic:'Classic Celebration',fusion:'Grand Fusion',speciality:'Taste Buds Speciality',biryani:'Classic Celebration'};
      const uniqueDishes = (items) => {
        const seen = new Set();
        return items.filter(item => { const key = normalizeFoodText(item.name); if (!key || seen.has(key)) return false; seen.add(key); return true; });
      };
      const findMenuMatches = (query) => {
        const data = uniqueDishes(getMenuData());
        const q = normalizeFoodText(query);
        if (!q) return [];
        const tokens = q.split(' ').filter(Boolean);
        const aliases = {biryani:['briyani','bryani','biriyani','beryani'],paneer:['panir','panner'],chowmein:['chowmin','chomin'],momo:['momos'],dal:['daal','dahl']};
        const expanded = new Set([q]);
        Object.entries(aliases).forEach(([canonical, variants]) => { if (canonical === q || variants.includes(q)) { expanded.add(canonical); variants.forEach(v => expanded.add(v)); } });
        const scored = data.map(d => {
          const name = normalizeFoodText(d.name), section = normalizeFoodText(d.section), hay = `${name} ${section}`;
          let score = 0;
          expanded.forEach(term => { if (name === term) score = Math.max(score, 100); else if (name.includes(term)) score = Math.max(score, 85); else if (section.includes(term)) score = Math.max(score, 45); });
          if (!score && tokens.length) {
            const nameWords = name.split(' ');
            const best = Math.min(...tokens.flatMap(t => nameWords.map(w => editDistance(t,w))));
            if (tokens.every(t => t.length >= 5) && best <= 1) score = 65 - best * 10;
            else if (tokens.every(t => hay.includes(t))) score = 55;
          }
          return {dish:d, score};
        }).filter(x => x.score > 0).sort((a,b) => b.score-a.score || a.dish.name.localeCompare(b.dish.name));
        return scored.map(x => x.dish);
      };
      const addChatText = (text, fromUser=false) => {
        const node = document.createElement('div');
        node.className = fromUser
          ? 'self-end max-w-[90%] bg-light-primary text-light-on-primary rounded-md px-3 py-2 font-body text-body-sm'
          : 'max-w-[95%] bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-2.5 font-body text-body-sm text-light-on-surface';
        node.textContent = text;
        helpMessages.appendChild(node);
        helpMessages.scrollTop = helpMessages.scrollHeight;
        return node;
      };
      const addChatLink = (parent, label, href) => {
        const a = document.createElement('a'); a.href = href; a.textContent = label;
        a.className = 'inline-flex mt-2 mr-2 px-3 py-1.5 rounded border border-light-primary text-light-primary font-label text-label-sm hover:bg-light-primary hover:text-light-on-primary';
        parent.appendChild(a);
      };
      const addChatOptions = (parent, options) => {
        // Keep chatbot suggestions readable: one suggestion per bullet, never run together in a paragraph.
        const list = document.createElement('ul');
        list.className = 'list-disc pl-5 mt-2 space-y-1.5';
        options.forEach(option => {
          const item = document.createElement('li');
          const button = document.createElement('button');
          button.type = 'button';
          button.textContent = option.label;
          button.className = 'text-left underline underline-offset-2 text-light-primary hover:text-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded';
          button.addEventListener('click', () => {
            if (chatbotInput) chatbotInput.value = option.query;
            chatbotForm?.requestSubmit();
          });
          item.appendChild(button);
          list.appendChild(item);
        });
        parent.appendChild(list);
      };
      const menuExploreUrl = (query='') => `#/menus${query ? `?search=${encodeURIComponent(query)}` : ''}`;
      const answerChat = (question) => {
        const q = normalizeFoodText(question);
        const data = uniqueDishes(getMenuData());
        const reply = addChatText('');
        if (/^(hi|hello|hey|good morning|good evening)$/.test(q)) {
          reply.textContent = 'Hello! What would you like to explore today?';
          addChatOptions(reply, [{label:'Food & dishes',query:'food options'},{label:'Packages',query:'packages'},{label:'Event catering',query:'events'}]);
          return;
        }
        if (/package|silver|premium|platinum|price|cost|budget/.test(q)) {
          reply.textContent = 'We offer Silver, Premium and Platinum catering packages. Pricing is customised by event and guest count. Contact our team for a quotation.';
          addChatLink(reply,'Explore packages','#/packages'); return;
        }
        if (/wedding|birthday|corporate|event|party|guest|booking|book|venue/.test(q)) {
          reply.textContent = 'We cater weddings, social celebrations and corporate events. Share your date, venue and guest count to plan your event.';
          addChatLink(reply,'Book your event','#/book-your-event'); return;
        }
        if (/contact|phone|call|whatsapp|email|talk/.test(q)) {
          reply.textContent = 'Call +91 98300 78211 or +91 98319 93523, or email enquiry.tastebuds@gmail.com.';
          return;
        }
        if (/food|dish|menu|what can i eat|food options|something to eat/.test(q) && !/vegetarian|non[ -]?veg|bengali|starter|appetizer|main course|dessert|sweet|dal|biryani|paneer|chicken|fish|mutton|prawn|momo|rice|ice cream/.test(q)) {
          reply.textContent = 'What type of dishes would you like to explore?';
          addChatOptions(reply, [{label:'Vegetarian',query:'vegetarian dishes'},{label:'Non-vegetarian',query:'non vegetarian dishes'},{label:'Bengali',query:'Bengali dishes'},{label:'Starters',query:'starters'},{label:'Main course',query:'main course'},{label:'Desserts',query:'desserts'}]);
          return;
        }
        let matches = findMenuMatches(q);
        if (/non[ -]?vegetarian|non[ -]?veg/.test(q)) matches = data.filter(d => d.diet === 'non-veg');
        else if (/\bvegetarian\b|\bveg\b/.test(q)) matches = data.filter(d => d.diet === 'veg');
        else if (/bengali/.test(q)) matches = data.filter(d => d.menu === 'bengali');
        else if (/starter|appetizer/.test(q)) matches = data.filter(d => /starter|appetizer|charcoal grill/i.test(d.section));
        else if (/main course/.test(q)) matches = data.filter(d => /main course/i.test(d.section));
        else if (/dessert|sweet/.test(q)) matches = data.filter(d => /dessert|sweet ending|ice cream/i.test(d.section));
        matches = uniqueDishes(matches);
        if (matches.length) {
          const exact = matches.filter(d => normalizeFoodText(d.name) === q);
          const shown = (exact.length ? exact : matches).slice(0, 6);
          reply.textContent = exact.length ? 'Yes, we have that dish in our menu.' : 'Here are matching dishes from our menu:';
          const list = document.createElement('ul');
          list.className = 'list-disc pl-5 mt-2 space-y-1';
          shown.forEach(d => {
            const item = document.createElement('li');
            item.textContent = `${d.name} — ${d.section} (${menuLabelMap[d.menu] || d.menu})`;
            list.appendChild(item);
          });
          reply.appendChild(list);
          if (matches.length > shown.length) {
            const more = document.createElement('p');
            more.className = 'mt-2';
            more.textContent = `And ${matches.length - shown.length} more options are available.`;
            reply.appendChild(more);
          }
          const searchTerm = exact.length ? exact[0].name : q;
          addChatLink(reply,'Explore these menu options',menuExploreUrl(searchTerm));
          return;
        }
        reply.textContent = data.length
          ? 'Sorry, this dish is not mentioned in our current menu. It may still be possible to arrange it for your event. Please contact our catering team to enquire.'
          : 'I can’t access the dish list right now. Please contact our catering team for menu assistance.';
        addChatLink(reply, 'Enquire with our team', '#/book-your-event');
        addChatLink(reply, 'WhatsApp us', 'https://wa.me/919830078211');
        addChatLink(reply, 'Browse full menu', menuExploreUrl());
      };
      document.querySelectorAll('.help-q').forEach(btn => btn.addEventListener('click', () => {
        addChatText(btn.textContent, true);
        const label = normalizeFoodText(btn.textContent);
        if (label.includes('package')) answerChat('packages');
        else if (label.includes('food options')) answerChat('food options');
        else answerChat('contact catering team');
      }));
      if (chatbotForm && chatbotInput && helpMessages) chatbotForm.addEventListener('submit', (event) => {
        event.preventDefault(); const question = chatbotInput.value.trim(); if (!question) return;
        addChatText(question, true); chatbotInput.value = ''; answerChat(question);
      });

      // Lightbox
      const lbModal = document.getElementById('lightbox-modal');
      const lbImg = document.getElementById('lightbox-img');
      const lbCap = document.getElementById('lightbox-caption');
      const lbClose = document.getElementById('lightbox-close');
      document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-lightbox]');
        if (trigger) {
          lbImg.src = trigger.currentSrc || trigger.src;
          lbImg.alt = trigger.alt;
          lbCap.textContent = trigger.dataset.lightboxCaption || '';
          lbModal.hidden = false;
        }
      });
      lbClose.addEventListener('click', () => { lbModal.hidden = true; });
      lbModal.addEventListener('click', (e) => { if (e.target === lbModal) lbModal.hidden = true; });
      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        lbModal.hidden = true;
        document.getElementById('jd-close')?.click();
      });

      // Client-side Router for all 17 pages
      const homeView = document.querySelector('[data-page="/"]');
      const subContainer = document.getElementById('subpage-container');

      function pageShell(eyebrow, title, subtitle, bodyHtml, compact = false) {
        return `
          <section class="bg-light-surface-container-low border-b border-light-outline-variant ${compact ? "py-8 md:py-12" : "py-14 md:py-20"}">
            <div class="max-w-7xl mx-auto px-6">
              <span class="font-label text-label-md uppercase text-light-secondary">${eyebrow}</span>
              <h1 class="font-display text-display-md-mobile md:text-display-md text-light-on-surface mt-2">${title}</h1>
              <p class="font-body text-body-lg text-light-on-surface-variant max-w-2xl mt-3">${subtitle}</p>
            </div>
          </section>
          <section class="${compact ? "py-8 md:py-12" : "py-14 md:py-20"} bg-light-surface">
            <div class="max-w-7xl mx-auto px-6">${bodyHtml}</div>
          </section>
        `;
      }

      const routes = {
        '/about-us': () => pageShell(
          'Our Heritage',
          'About Taste Buds — Catering by Design',
          'Thoughtfully planned catering, memorable menus, and seamless hospitality for every kind of gathering.',
          `<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <img loading="lazy" decoding="async" src="/images/image_3.webp" alt="Taste Buds culinary presentation" class="w-full rounded-md object-cover aspect-[4/3]">
            <div class="flex flex-col gap-5">
              <h2 class="font-headline text-headline-md text-light-on-surface">Passion for Flavor, Attention to Detail</h2>
              <p class="font-body text-body-md text-light-on-surface-variant">From family celebrations and weddings to corporate gatherings and private events, Taste Buds makes hosting easier with carefully planned menus, freshly prepared food, polished presentation, and attentive service.</p>
              <div class="flex flex-col gap-3">
                <p class="font-body text-body-md text-light-on-surface-variant">Catering is more than preparing food for a gathering. It is the complete experience of planning a menu, preparing and presenting dishes, arranging service, and making guests feel welcome. Our team brings these details together so hosts can spend less time coordinating food and more time enjoying their occasion.</p>
                <p class="font-body text-body-md text-light-on-surface-variant">Whether you need a thoughtfully balanced vegetarian spread, a selection of non-vegetarian favourites, regional specialities, or a varied multi-cuisine menu, we help shape the food experience around your event, guest count, preferences, and budget.</p>
                <p class="font-body text-body-md text-light-on-surface-variant">From menu consultation and preparation to buffet planning, live food counters, presentation, and attentive on-site service, our aim is simple: delicious food, smooth coordination, and a celebration your guests remember.</p>
              </div>
              <a href="/book-your-event" data-route="/book-your-event" class="self-start px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg">Plan Your Event</a>
            </div>
          </div>`
        ),
        '/services': () => pageShell(
          'What We Do',
          'Catering Services',
          'Bespoke hospitality tailored to weddings, social celebrations, and corporate events across Kolkata.',
          `<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <a href="/wedding-catering" data-route="/wedding-catering" class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 hover:border-champagne-gold transition-colors">
              <h3 class="font-headline text-headline-sm text-light-primary">Wedding Catering</h3>
              <p class="font-body text-body-md text-light-on-surface-variant mt-2">Bespoke marriage banquets, sangeet spreads, and reception hospitality.</p>
            </a>
            <a href="/social-events" data-route="/social-events" class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 hover:border-champagne-gold transition-colors">
              <h3 class="font-headline text-headline-sm text-light-primary">Social Events</h3>
              <p class="font-body text-body-md text-light-on-surface-variant mt-2">Birthdays, anniversaries, and cozy house parties with effortless service.</p>
            </a>
            <a href="/corporate-catering" data-route="/corporate-catering" class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 hover:border-champagne-gold transition-colors">
              <h3 class="font-headline text-headline-sm text-light-primary">Corporate Catering</h3>
              <p class="font-body text-body-md text-light-on-surface-variant mt-2">Executive meetings, conferences, and formal gala dinners.</p>
            </a>
          </div>`
        ),
        '/wedding-catering': () => pageShell(
          'Services • Weddings',
          'Wedding Catering',
          'Impeccable marriage catering in Kolkata with royal spreads, live stations, and seamless guest hospitality.',
          `<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <img loading="lazy" decoding="async" src="/images/image_1.webp" alt="Wedding reception catering" class="w-full rounded-md aspect-[4/3] object-cover">
            <div class="flex flex-col gap-4">
              <h2 class="font-headline text-headline-md text-light-on-surface">From Mehendi to Grand Reception</h2>
              <p class="font-body text-body-md text-light-on-surface-variant">We design custom wedding menus honoring Bengali, North Indian, Mughlai, and global culinary traditions.</p>
              <a href="/book-your-event" data-route="/book-your-event" class="self-start px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg">Request Wedding Quote</a>
            </div>
          </div>`
        ),
        '/social-events': () => pageShell(
          'Services • Celebrations',
          'Social Events &amp; House Parties',
          'Thoughtfully curated menus for birthdays, anniversaries, baby showers, and family milestones.',
          `<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <img loading="lazy" decoding="async" src="/images/image_4.webp" alt="Social celebration catering" class="w-full rounded-md aspect-[4/3] object-cover">
            <div class="flex flex-col gap-4">
              <h2 class="font-headline text-headline-md text-light-on-surface">Warm, Effortless Hosting</h2>
              <p class="font-body text-body-md text-light-on-surface-variant">Enjoy your celebration while our team handles menu styling, live counters, and attentive table service.</p>
              <a href="/book-your-event" data-route="/book-your-event" class="self-start px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg">Enquire for Social Event</a>
            </div>
          </div>`
        ),
        '/corporate-catering': () => pageShell(
          'Services • Executive',
          'Corporate Catering',
          'Punctual, polished culinary service for conferences, boardrooms, and annual galas.',
          `<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <img loading="lazy" decoding="async" src="/images/image_5.webp" alt="Corporate gala catering" class="w-full rounded-md aspect-[4/3] object-cover">
            <div class="flex flex-col gap-4">
              <h2 class="font-headline text-headline-md text-light-on-surface">Precision &amp; Presentation</h2>
              <p class="font-body text-body-md text-light-on-surface-variant">Structured buffet setups, plated executive lunches, and artisanal coffee-break hospitality.</p>
              <a href="/book-your-event" data-route="/book-your-event" class="self-start px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg">Request Corporate Proposal</a>
            </div>
          </div>`
        ),
        '/packages': () => pageShell(
          'Our Packages',
          'Silver, Premium &amp; Platinum Packages',
          'Three distinct catering tiers curated from Taste Buds\' official menu documents, tailored to your guest count and celebration.',
          `<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-light-surface-container-lowest border border-silver-mist rounded-md overflow-hidden flex flex-col justify-between">
              <div>
                <img loading="lazy" decoding="async" src="/images/image_6.webp" alt="Silver Package" class="w-full aspect-[16/10] object-cover">
                <div class="p-7">
                  <span class="font-label text-label-md uppercase text-silver-slate">Ivory &amp; Silver &bull; Preliminary</span>
                  <h2 class="font-headline text-headline-md mt-1">Silver Package</h2>
                  <p class="font-body text-body-sm text-light-on-surface-variant mt-3">Mocktails, Tangra Chilli Chicken, Paneer Shashlik, Live Fuchka &amp; Papri Chaat, Golbarir Kosha Mangsho, Fish Paturi, Zafrani Pulao &amp; Baked Mihidana Tart.</p>
                </div>
              </div>
              <div class="px-7 pb-7">
                <a href="/silver-package" data-route="/silver-package" class="block text-center px-5 py-2.5 rounded border border-silver-slate font-label text-label-lg">View Silver Details</a>
              </div>
            </div>
            <div class="bg-light-secondary-container/45 border border-champagne-gold rounded-md overflow-hidden flex flex-col justify-between">
              <div>
                <img loading="lazy" decoding="async" src="/images/image_7.webp" alt="Premium Package" class="w-full aspect-[16/10] object-cover">
                <div class="p-7">
                  <span class="font-label text-label-md uppercase text-light-secondary">Champagne &amp; Gold &bull; Second Place</span>
                  <h2 class="font-headline text-headline-md mt-1">Premium Package</h2>
                  <p class="font-body text-body-sm text-light-on-surface-variant mt-3">Expanded mocktails, Panko Fried Fish, Golden Fried Prawns, 6-item Chaat, Live Momo Station, Mutton Galouti, Prawn Malaikari, Mutton Dum Biryani &amp; Kesaria Jalebi.</p>
                </div>
              </div>
              <div class="px-7 pb-7">
                <a href="/premium-package" data-route="/premium-package" class="block text-center px-5 py-2.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg">View Premium Details</a>
              </div>
            </div>
            <div class="bg-light-primary text-light-on-primary rounded-md overflow-hidden flex flex-col justify-between border border-champagne-gold">
              <div>
                <img loading="lazy" decoding="async" src="/images/image_8.webp" alt="Platinum Package" class="w-full aspect-[16/10] object-cover">
                <div class="p-7">
                  <span class="font-label text-label-md uppercase text-champagne-gold">Burgundy Luxury &bull; Speciality</span>
                  <h2 class="font-headline text-headline-md mt-1">Platinum Package</h2>
                  <p class="font-body text-body-sm text-light-on-primary-container mt-3">Fresh Fruit Juice bar, Charcoal Grill kebabs, 9+ Live Theatres (Lucknowi, Haleem, Khow Suey, Mini Pizza, Momo), Awadhi Biryani, Stone Ice Cream &amp; Daulat Ka Chhat.</p>
                </div>
              </div>
              <div class="px-7 pb-7">
                <a href="/platinum-package" data-route="/platinum-package" class="block text-center px-5 py-2.5 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg">View Platinum Details</a>
              </div>
            </div>
          </div>`
        ),
        '/silver-package': () => `
          <div class="bg-light-surface-container-lowest text-light-on-surface">
            <!-- A. Hero -->
            <section class="border-b border-silver-mist bg-light-surface-container-low py-14 md:py-20">
              <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div class="lg:col-span-6 flex flex-col gap-4">
                  <span class="font-label text-label-md uppercase text-silver-slate">Minimal Ivory &amp; Silver &bull; Preliminary Package</span>
                  <h1 class="font-display text-display-md-mobile md:text-display-md text-light-on-surface">Silver Package</h1>
                  <p class="font-body text-body-lg text-light-on-surface-variant">Elegance in every detail — an effortlessly graceful catering experience for intimate gatherings, pre-wedding rituals, and daytime celebrations.</p>
                  <div class="flex flex-wrap gap-3 pt-2">
                    <a href="/book-your-event?package=Silver+Package" data-route="/book-your-event?package=Silver+Package" class="px-6 py-3 rounded bg-silver-slate text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity">Enquire for Silver Package</a>
                    <a href="/packages" data-route="/packages" class="px-6 py-3 rounded border border-silver-slate text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-lowest transition-colors">All Packages</a>
                  </div>
                </div>
                <div class="lg:col-span-6">
                  <img loading="lazy" decoding="async" src="/images/image_6.webp" alt="Silver Package daytime celebration buffet in ivory and silver" class="w-full aspect-[16/10] object-cover rounded-md border border-silver-mist shadow-sm">
                </div>
              </div>
            </section>
            <!-- B. What This Package Offers & C. Why Choose -->
            <section class="py-14 border-b border-silver-mist">
              <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div class="lg:col-span-7 flex flex-col gap-4">
                  <span class="font-label text-label-sm uppercase text-silver-slate">What This Package Offers</span>
                  <h2 class="font-headline text-headline-md text-light-on-surface">Refined Classics, Thoughtfully Presented</h2>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                    <div class="p-5 rounded-md bg-light-surface-container-low border border-silver-mist">
                      <h3 class="font-label text-label-md uppercase text-silver-slate mb-1.5">Mocktail &amp; Tea Bar</h3>
                      <p class="font-body text-body-sm text-light-on-surface-variant">Virgin, Ginger Mint, Kiwi &amp; Watermelon Mojitos, Soda Shikanji, Masala Thumbs Up, Blue Lagoon, Pineapple Blossom, Tea &amp; Coffee.</p>
                    </div>
                    <div class="p-5 rounded-md bg-light-surface-container-low border border-silver-mist">
                      <h3 class="font-label text-label-md uppercase text-silver-slate mb-1.5">Live Chaat &amp; Soup</h3>
                      <p class="font-body text-body-sm text-light-on-surface-variant">Live Fuchka (Khatta/Meetha/Dahi), Papri Chaat, Sweet Corn Chicken &amp; Veg Lemon Coriander Soup, plus fresh Salad Parlour.</p>
                    </div>
                  </div>
                </div>
                <div class="lg:col-span-5 bg-light-surface-container-low border border-silver-mist rounded-md p-6 flex flex-col justify-between gap-4">
                  <div>
                    <span class="font-label text-label-sm uppercase text-silver-slate">Why Choose Silver</span>
                    <h3 class="font-headline text-headline-sm text-light-on-surface mt-1">Understated Grace</h3>
                    <ul class="mt-3 flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant list-disc pl-5">
                      <li>Ideal for haldi, mehendi, daytime lunches, and intimate family milestones.</li>
                      <li>Balanced vegetarian and non-vegetarian starters with authentic Bengali &amp; North Indian mains.</li>
                      <li>Optional live Mongolian or Pasta stations available on request.</li>
                    </ul>
                  </div>
                  <p class="font-body text-body-sm text-light-on-surface border-t border-silver-mist pt-3">Custom quotations are prepared based on your event date, venue, and guest count.</p>
                </div>
              </div>
            </section>
            <!-- D. Menu Highlights -->
            <section class="py-14 bg-light-surface-container-low border-b border-silver-mist">
              <div class="max-w-7xl mx-auto px-6">
                <span class="font-label text-label-sm uppercase text-silver-slate">Menu Highlights</span>
                <h2 class="font-headline text-headline-md text-light-on-surface mt-1 mb-6">Signature Silver Selections</h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div class="bg-light-surface-container-lowest border border-silver-mist rounded-md p-6">
                    <h3 class="font-label text-label-md uppercase text-silver-slate mb-2">Starters</h3>
                    <p class="font-body text-body-sm text-light-on-surface-variant leading-relaxed">Tangra Chilli Chicken, Reshmi / Malai / Hariyali Kebab, Cocktail Fish Finger, Paneer Shashlik, Cheese Corn Roll, Vegetable Chop Mini.</p>
                  </div>
                  <div class="bg-light-surface-container-lowest border border-silver-mist rounded-md p-6">
                    <h3 class="font-label text-label-md uppercase text-silver-slate mb-2">Mains &amp; Breads</h3>
                    <p class="font-body text-body-sm text-light-on-surface-variant leading-relaxed">Green Peas Kachori, Thin Crust Naan, Fish Paturi / Diamond Fish Fry, Chicken Dak Bunglow, Golbarir Kosha Mangsho, Zafrani Pulao, Dal Makhani, Paneer Pasanda Dry, Malai Kofta, Tawa Tamanchi.</p>
                  </div>
                  <div class="bg-light-surface-container-lowest border border-silver-mist rounded-md p-6">
                    <h3 class="font-label text-label-md uppercase text-silver-slate mb-2">Desserts &amp; Accompaniments</h3>
                    <p class="font-body text-body-sm text-light-on-surface-variant leading-relaxed">Baked Mihidana Tart, Hot Gulab Jamun, Ice Cream (2 varieties), Banarasi Paan, 200ml Water.</p>
                  </div>
                </div>
              </div>
            </section>
            <!-- E. Visual Experience -->
            <section class="py-14 border-b border-silver-mist">
              <div class="max-w-7xl mx-auto px-6">
                <span class="font-label text-label-sm uppercase text-silver-slate">Visual Experience</span>
                <h2 class="font-headline text-headline-md text-light-on-surface mt-1 mb-6">Ivory, Pearl &amp; Warm Minimalism</h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <img loading="lazy" decoding="async" src="/images/image_12.webp" alt="Refined vegetarian starters presentation" class="w-full aspect-[4/3] object-cover rounded-md border border-silver-mist">
                  <img loading="lazy" decoding="async" src="/images/image_5.webp" alt="Minimalist plated dining service" class="w-full aspect-[4/3] object-cover rounded-md border border-silver-mist">
                  <img loading="lazy" decoding="async" src="/images/image_10.webp" alt="Fresh live soup and salad parlour" class="w-full aspect-[4/3] object-cover rounded-md border border-silver-mist">
                </div>
              </div>
            </section>
            <!-- F. Enquiry CTA -->
            <section class="py-14 bg-light-surface-container-low">
              <div class="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-4">
                <h2 class="font-display text-display-sm text-light-on-surface">Plan Your Silver Celebration</h2>
                <p class="font-body text-body-md text-light-on-surface-variant max-w-xl">Share your date, venue, and guest count for a tailored Silver Package proposal.</p>
                <div class="flex flex-wrap justify-center gap-4 pt-2">
                  <a href="/book-your-event?package=Silver+Package" data-route="/book-your-event?package=Silver+Package" class="px-6 py-3 rounded bg-silver-slate text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity">Request Silver Quote</a>
                  <a href="/menus" data-route="/menus" class="px-6 py-3 rounded border border-silver-slate text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-lowest transition-colors">Explore Full Menu</a>
                </div>
              </div>
            </section>
          </div>`,
        '/premium-package': () => `
          <div class="bg-light-secondary-container/25 text-light-on-surface">
            <!-- A. Hero -->
            <section class="border-b border-champagne-gold bg-light-secondary-container/40 py-14 md:py-20">
              <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div class="lg:col-span-6 flex flex-col gap-4">
                  <span class="font-label text-label-md uppercase text-light-secondary">Warm Champagne &amp; Gold &bull; In The Second Place</span>
                  <h1 class="font-display text-display-md-mobile md:text-display-md text-light-on-surface">Premium Package</h1>
                  <p class="font-body text-body-lg text-light-on-surface-variant">A celebration of exceptional taste — elevated multi-cuisine dining with expanded live chaat, momo, and carving stations.</p>
                  <div class="flex flex-wrap gap-3 pt-2">
                    <a href="/book-your-event?package=Premium+Package" data-route="/book-your-event?package=Premium+Package" class="px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity">Enquire for Premium Package</a>
                    <a href="/packages" data-route="/packages" class="px-6 py-3 rounded border border-champagne-gold text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-lowest transition-colors">All Packages</a>
                  </div>
                </div>
                <div class="lg:col-span-6">
                  <img loading="lazy" decoding="async" src="/images/image_7.webp" alt="Warm champagne wedding reception buffet" class="w-full aspect-[16/10] object-cover rounded-md border border-champagne-gold shadow-sm">
                </div>
              </div>
            </section>
            <!-- B. What This Package Offers & C. Why Choose -->
            <section class="py-14 border-b border-champagne-gold/60">
              <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div class="lg:col-span-7 flex flex-col gap-4">
                  <span class="font-label text-label-sm uppercase text-light-secondary">What This Package Offers</span>
                  <h2 class="font-headline text-headline-md text-light-on-surface">Expanded Live Theatres &amp; Multi-Cuisine Depth</h2>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                    <div class="p-5 rounded-md bg-light-surface-container-lowest border border-champagne-gold/70">
                      <h3 class="font-label text-label-md uppercase text-light-secondary mb-1.5">Artisanal Mocktail Bar</h3>
                      <p class="font-body text-body-sm text-light-on-surface-variant">Strawberry Daiquiri, Black Currant Blossom, Litchi Gimlet, Mango Delight, Orange Sunrise &amp; artisanal hot beverages.</p>
                    </div>
                    <div class="p-5 rounded-md bg-light-surface-container-lowest border border-champagne-gold/70">
                      <h3 class="font-label text-label-md uppercase text-light-secondary mb-1.5">6-Item Chaat &amp; Live Momo</h3>
                      <p class="font-body text-body-sm text-light-on-surface-variant">Fuchka, Papri, Dahi Vada, Ragda Samosa, Chilla, Aloo Ghugni, plus Live Momo Station (Chicken &amp; Cheese, Classic Veg).</p>
                    </div>
                  </div>
                </div>
                <div class="lg:col-span-5 bg-light-surface-container-lowest border border-champagne-gold rounded-md p-6 flex flex-col justify-between gap-4">
                  <div>
                    <span class="font-label text-label-sm uppercase text-light-secondary">Why Choose Premium</span>
                    <h3 class="font-headline text-headline-sm text-light-on-surface mt-1">Champagne Hospitality</h3>
                    <ul class="mt-3 flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant list-disc pl-5">
                      <li>Designed for sangeet evenings, wedding receptions, and milestone celebrations.</li>
                      <li>Pairs seafood and kebab starters with Ulta Tawa Paratha &amp; Mutton Dum Biryani.</li>
                      <li>Live Mongolian or Pasta stations available with egg, chicken, or shrimp options.</li>
                    </ul>
                  </div>
                  <p class="font-body text-body-sm text-light-on-surface border-t border-champagne-gold/50 pt-3">Custom quotations are prepared based on your event date, venue, and guest count.</p>
                </div>
              </div>
            </section>
            <!-- D. Menu Highlights -->
            <section class="py-14 bg-light-surface-container-lowest border-b border-champagne-gold/60">
              <div class="max-w-7xl mx-auto px-6">
                <span class="font-label text-label-sm uppercase text-light-secondary">Menu Highlights</span>
                <h2 class="font-headline text-headline-md text-light-on-surface mt-1 mb-6">Signature Premium Selections</h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div class="bg-light-secondary-container/20 border border-champagne-gold/70 rounded-md p-6">
                    <h3 class="font-label text-label-md uppercase text-light-secondary mb-2">Starters &amp; Kebabs</h3>
                    <p class="font-body text-body-sm text-light-on-surface-variant leading-relaxed">Chicken Lat Mei Kai, Panko Fried Fish, Golden Fried Prawns, Hariyali / Malai / Kali Mirch Kebab, Dahi Ke Kebab, Ajwaini / Achari / Kasuri Methi Paneer Kebab.</p>
                  </div>
                  <div class="bg-light-secondary-container/20 border border-champagne-gold/70 rounded-md p-6">
                    <h3 class="font-label text-label-md uppercase text-light-secondary mb-2">Grand Mains</h3>
                    <p class="font-body text-body-sm text-light-on-surface-variant leading-relaxed">Ulta Tawa Paratha, Mutton Galouti, Grilled Fish Lemon Butter, Prawn Malaikari, Mutton Rogan Josh, Mutton Dum Biryani, Navratan Korma, Corn Palak, Chicken Talumein Soup.</p>
                  </div>
                  <div class="bg-light-secondary-container/20 border border-champagne-gold/70 rounded-md p-6">
                    <h3 class="font-label text-label-md uppercase text-light-secondary mb-2">Mithai &amp; Desserts</h3>
                    <p class="font-body text-body-sm text-light-on-surface-variant leading-relaxed">Baked Gur Rasgulla, Kesaria Jalebi with Rabri, Sandesh Paturi, Ice Cream (2 varieties).</p>
                  </div>
                </div>
              </div>
            </section>
            <!-- E. Visual Experience -->
            <section class="py-14 border-b border-champagne-gold/60">
              <div class="max-w-7xl mx-auto px-6">
                <span class="font-label text-label-sm uppercase text-light-secondary">Visual Experience</span>
                <h2 class="font-headline text-headline-md text-light-on-surface mt-1 mb-6">Champagne Gold, Ivory &amp; Warm Glow</h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <img loading="lazy" decoding="async" src="/images/image_4.webp" alt="Expanded live chaat and momo counter" class="w-full aspect-[4/3] object-cover rounded-md border border-champagne-gold">
                  <img loading="lazy" decoding="async" src="/images/image_13.webp" alt="Artisanal Indian breads and saffron pulao" class="w-full aspect-[4/3] object-cover rounded-md border border-champagne-gold">
                  <img loading="lazy" decoding="async" src="/images/image_14.webp" alt="Signature mocktail bar and refreshments" class="w-full aspect-[4/3] object-cover rounded-md border border-champagne-gold">
                </div>
              </div>
            </section>
            <!-- F. Enquiry CTA -->
            <section class="py-14 bg-light-secondary-container/35">
              <div class="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-4">
                <h2 class="font-display text-display-sm text-light-on-surface">Reserve Your Premium Experience</h2>
                <p class="font-body text-body-md text-light-on-surface-variant max-w-xl">Let our culinary team tailor the Premium Package to your celebration and guest list.</p>
                <div class="flex flex-wrap justify-center gap-4 pt-2">
                  <a href="/book-your-event?package=Premium+Package" data-route="/book-your-event?package=Premium+Package" class="px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity">Request Premium Quote</a>
                  <a href="/menus" data-route="/menus" class="px-6 py-3 rounded border border-champagne-gold text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-lowest transition-colors">Explore Full Menu</a>
                </div>
              </div>
            </section>
          </div>`,
        '/platinum-package': () => `
          <div class="bg-light-primary text-light-on-primary">
            <!-- A. Hero -->
            <section class="relative border-b border-champagne-gold/40 py-14 md:py-20 overflow-hidden">
              <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div class="lg:col-span-6 flex flex-col gap-4">
                  <span class="font-label text-label-md uppercase text-champagne-gold">Signature Burgundy Luxury &bull; Taste Buds Speciality</span>
                  <h1 class="font-display text-display-md-mobile md:text-display-md text-light-on-primary">Platinum Package</h1>
                  <p class="font-body text-body-lg text-light-on-primary-container">The art of royal celebrations — our most opulent culinary experience crafted for grand weddings and milestone galas.</p>
                  <div class="flex flex-wrap gap-3 pt-2">
                    <a href="/book-your-event?package=Platinum+Package" data-route="/book-your-event?package=Platinum+Package" class="px-6 py-3 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-secondary-container transition-colors">Request Platinum Proposal</a>
                    <a href="/packages" data-route="/packages" class="px-6 py-3 rounded border border-champagne-gold text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors">All Packages</a>
                  </div>
                </div>
                <div class="lg:col-span-6">
                  <img loading="lazy" decoding="async" src="/images/image_8.webp" alt="Royal Indian wedding banquet hall" class="w-full aspect-[16/10] object-cover rounded-md border border-champagne-gold/60 shadow-lg">
                </div>
              </div>
            </section>
            <!-- B. What This Package Offers & C. Why Choose -->
            <section class="py-14 border-b border-champagne-gold/30">
              <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div class="lg:col-span-7 flex flex-col gap-4">
                  <span class="font-label text-label-sm uppercase text-champagne-gold">What This Package Offers</span>
                  <h2 class="font-headline text-headline-md text-light-on-primary">9+ Live Culinary Theatres &amp; Royal Service</h2>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                    <div class="p-5 rounded-md bg-light-primary-container border border-champagne-gold/40">
                      <h3 class="font-label text-label-md uppercase text-champagne-gold mb-1.5">Exotic Bar &amp; Charcoal Grill</h3>
                      <p class="font-body text-body-sm text-light-on-primary-container">Exotic Canned Juices, Coconut Water, Cold Coffee, Fresh Fruit Juice Counter, plus live Charcoal Grill (Chicken Pyare Kebab, Tangdi, Paneer Tikka, Veg Seekh).</p>
                    </div>
                    <div class="p-5 rounded-md bg-light-primary-container border border-champagne-gold/40">
                      <h3 class="font-label text-label-md uppercase text-champagne-gold mb-1.5">Interactive Live Stations</h3>
                      <p class="font-body text-body-sm text-light-on-primary-container">7-item Chaat incl. Mini Raj Kachori, Live Soup, Live Momo (Gandhoraj &amp; Water Chestnut), Live Mini Pizza, Freshfruit Pavilion, Live Amritsari, Haleem, Khow Suey &amp; Lucknowi Corner.</p>
                    </div>
                  </div>
                </div>
                <div class="lg:col-span-5 bg-light-primary-container border border-champagne-gold/60 rounded-md p-6 flex flex-col justify-between gap-4">
                  <div>
                    <span class="font-label text-label-sm uppercase text-champagne-gold">Why Choose Platinum</span>
                    <h3 class="font-headline text-headline-sm text-light-on-primary mt-1">Bespoke Grandeur</h3>
                    <ul class="mt-3 flex flex-col gap-2 font-body text-body-sm text-light-on-primary-container list-disc pl-5">
                      <li>Designed for marquee weddings, royal receptions, and executive galas.</li>
                      <li>Combines global showstoppers like Prawn Tempura &amp; Baked Alaska with heritage Awadhi &amp; Bengali classics.</li>
                      <li>Dedicated culinary team and white-glove buffet orchestration.</li>
                    </ul>
                  </div>
                  <p class="font-body text-body-sm text-light-on-primary border-t border-champagne-gold/40 pt-3">Bespoke proposals are tailored to your guest count, venue, and live theatre selections.</p>
                </div>
              </div>
            </section>
            <!-- D. Menu Highlights -->
            <section class="py-14 bg-light-primary-container/60 border-b border-champagne-gold/30">
              <div class="max-w-7xl mx-auto px-6">
                <span class="font-label text-label-sm uppercase text-champagne-gold">Menu Highlights</span>
                <h2 class="font-headline text-headline-md text-light-on-primary mt-1 mb-6">Signature Platinum Selections</h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div class="bg-light-primary border border-champagne-gold/40 rounded-md p-6">
                    <h3 class="font-label text-label-md uppercase text-champagne-gold mb-2">Appetisers &amp; Fry</h3>
                    <p class="font-body text-body-sm text-light-on-primary-container leading-relaxed">Crispy Chilli Chicken, Hot Basil Chicken, Chicken Thai Wanton, Pan Fried Fish, Fish Orly, Prawn Tempura, Jalapeno Cheese Poppers.</p>
                  </div>
                  <div class="bg-light-primary border border-champagne-gold/40 rounded-md p-6">
                    <h3 class="font-label text-label-md uppercase text-champagne-gold mb-2">Grand Banquet Mains</h3>
                    <p class="font-body text-body-sm text-light-on-primary-container leading-relaxed">Fish Cordon Bleu, Prawn Malaikari, Mutton Rahra / Rogan Josh, Awadhi Chicken &amp; Mutton Dum Biryani, Dal Maharani.</p>
                  </div>
                  <div class="bg-light-primary border border-champagne-gold/40 rounded-md p-6">
                    <h3 class="font-label text-label-md uppercase text-champagne-gold mb-2">Artisanal Dessert Pavilion</h3>
                    <p class="font-body text-body-sm text-light-on-primary-container leading-relaxed">Daulat Ka Chhat, Kesaria Jalebi / Malpua with Rabri, Tiramisu, Baked Alaska, Stone Ice Cream (Daab Malai &amp; Nolen Gur) &amp; Matka Kulfi Faluda.</p>
                  </div>
                </div>
              </div>
            </section>
            <!-- E. Visual Experience -->
            <section class="py-14 border-b border-champagne-gold/30">
              <div class="max-w-7xl mx-auto px-6">
                <span class="font-label text-label-sm uppercase text-champagne-gold">Visual Experience</span>
                <h2 class="font-headline text-headline-md text-light-on-primary mt-1 mb-6">Deep Burgundy, Wine &amp; Champagne Gold</h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <img loading="lazy" decoding="async" src="/images/image_3.webp" alt="Elaborate Mughlai banquet spread" class="w-full aspect-[4/3] object-cover rounded-md border border-champagne-gold/60">
                  <img loading="lazy" decoding="async" src="/images/image_2.webp" alt="Live charcoal tandoor theatre" class="w-full aspect-[4/3] object-cover rounded-md border border-champagne-gold/60">
                  <img loading="lazy" decoding="async" src="/images/image_11.webp" alt="Luxury mithai and dessert pavilion" class="w-full aspect-[4/3] object-cover rounded-md border border-champagne-gold/60">
                </div>
              </div>
            </section>
            <!-- F. Enquiry CTA -->
            <section class="py-14 bg-light-primary-container/80">
              <div class="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-4">
                <h2 class="font-display text-display-sm text-light-on-primary">Commission Your Platinum Celebration</h2>
                <p class="font-body text-body-md text-light-on-primary-container max-w-xl">Schedule a private tasting and bespoke proposal with our Kolkata culinary directors.</p>
                <div class="flex flex-wrap justify-center gap-4 pt-2">
                  <a href="/book-your-event?package=Platinum+Package" data-route="/book-your-event?package=Platinum+Package" class="px-6 py-3 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-secondary-container transition-colors">Request Platinum Proposal</a>
                  <a href="/menus" data-route="/menus" class="px-6 py-3 rounded border border-champagne-gold text-light-on-primary font-label text-label-lg hover:bg-light-primary transition-colors">Explore Full Menu</a>
                </div>
              </div>
            </section>
          </div>`,
        '/menus': () => pageShell(
          'A Culinary Collection',
          'Menus',
          'Explore a thoughtfully curated selection of flavours, regional specialities, and culinary creations from Taste Buds\' official master menu and Sharbobiswase Bangaliana repertoire.',
          `<div class="mb-7 flex flex-col gap-4">
            <div class="flex flex-col sm:flex-row gap-3">
              <form id="menu-search-form" class="relative flex-1 flex gap-2">
                <label class="relative flex-1">
                  <span class="sr-only">Search dishes</span>
                  <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant" aria-hidden="true">search</span>
                  <input id="menu-search" type="search" placeholder="Search a dish, ingredient or cuisine..." class="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-4 py-3 focus:border-light-primary focus:ring-light-primary">
                </label>
                <button id="menu-search-submit" type="submit" disabled aria-disabled="true" aria-label="Search menu" class="shrink-0 px-5 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-md opacity-30 cursor-not-allowed transition-all duration-200 ease-in-out">Search</button>
              </form>
              </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" aria-label="Open the menu PDFs">
              <a href="/menus/Taste_Buds_ICE_CREAMS_Menu.pdf" target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-4 py-3 rounded border border-light-primary text-light-primary font-label text-label-sm hover:bg-light-primary hover:text-light-on-primary transition-colors">
                <span class="material-symbols-outlined" aria-hidden="true">picture_as_pdf</span> Ice Creams Menu PDF
              </a>
              <a href="/menus/Taste_Buds_BENGALI_HERITAGE_Menu.pdf" target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-4 py-3 rounded border border-light-primary text-light-primary font-label text-label-sm hover:bg-light-primary hover:text-light-on-primary transition-colors">
                <span class="material-symbols-outlined" aria-hidden="true">picture_as_pdf</span> Bengali Heritage Menu PDF
              </a>
              <a href="/menus/Taste_Buds_CLASSIC_CELEBRATION_Menu.pdf" target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-4 py-3 rounded border border-light-primary text-light-primary font-label text-label-sm hover:bg-light-primary hover:text-light-on-primary transition-colors">
                <span class="material-symbols-outlined" aria-hidden="true">picture_as_pdf</span> Classic Celebration Menu PDF
              </a>
              <a href="/menus/Taste_Buds_GRAND_FUSION_Menu.pdf" target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-4 py-3 rounded border border-light-primary text-light-primary font-label text-label-sm hover:bg-light-primary hover:text-light-on-primary transition-colors">
                <span class="material-symbols-outlined" aria-hidden="true">picture_as_pdf</span> Grand Fusion Menu PDF
              </a>
              <a href="/menus/Taste_Buds_TASTE_BUDS_SPECIALITY_Menu.pdf" target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-4 py-3 rounded border border-light-primary text-light-primary font-label text-label-sm hover:bg-light-primary hover:text-light-on-primary transition-colors">
                <span class="material-symbols-outlined" aria-hidden="true">picture_as_pdf</span> Taste Buds Speciality Menu PDF
              </a>
            </div>
            <div id="menu-filter-group" class="flex flex-wrap gap-2 transition-opacity duration-200" role="group" aria-label="Filter dishes by menu">
              <button type="button" data-menu-filter="all" class="menu-filter-btn px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md">All Menus</button>
              <button type="button" data-menu-filter="ice" class="menu-filter-btn px-4 py-2 rounded-full border border-light-outline-variant font-label text-label-md">Ice Creams</button>
              <button type="button" data-menu-filter="bengali" class="menu-filter-btn px-4 py-2 rounded-full border border-light-outline-variant font-label text-label-md">Bengali Heritage</button>
              <button type="button" data-menu-filter="classic" class="menu-filter-btn px-4 py-2 rounded-full border border-light-outline-variant font-label text-label-md">Classic Celebration</button>
              <button type="button" data-menu-filter="fusion" class="menu-filter-btn px-4 py-2 rounded-full border border-light-outline-variant font-label text-label-md">Grand Fusion</button>
              <button type="button" data-menu-filter="speciality" class="menu-filter-btn px-4 py-2 rounded-full border border-light-outline-variant font-label text-label-md">Taste Buds Speciality</button>
              </div>
          </div>
          <div id="menu-results" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-live="polite"></div>
          <div id="menu-empty" hidden class="my-6 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 text-center">
            <span class="material-symbols-outlined text-3xl text-light-secondary" aria-hidden="true">search_off</span>
            <h3 class="font-headline text-headline-sm mt-2">This dish isn't listed in our current menu</h3>
            <p class="font-body text-body-sm text-light-on-surface-variant mt-2">For availability, custom dishes, or menu discussions, please contact our catering team.</p>
            <div class="flex flex-wrap justify-center gap-3 mt-4">
              <a href="tel:+919830078211" class="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-sm">Call +91 98300 78211</a>
              <a href="tel:+919831993523" class="px-4 py-2 rounded border border-light-primary text-light-primary font-label text-label-sm">Call +91 98319 93523</a>
            </div>
          </div>
          <div class="flex justify-center mt-7">
            <div class="flex justify-center gap-3"><button id="menu-show-more" type="button" class="px-6 py-3 rounded border border-light-primary text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors">Show More</button><button id="menu-show-less" type="button" hidden class="px-6 py-3 rounded border border-light-primary text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors">Show Less</button></div>
          </div>`
        ),
        '/live-food-stations': () => pageShell(
          'Interactive Dining',
          'Live Food Stations',
          'Freshly prepared culinary theatre from our Silver, Premium, and Platinum Speciality menus.',
          `<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
              <img loading="lazy" decoding="async" src="/images/image_2.webp" alt="Live Tandoor &amp; Regional Corners" class="w-full aspect-[4/3] object-cover">
              <div class="p-6"><h3 class="font-headline text-headline-sm">Charcoal Grill &amp; Regional Corners</h3><p class="font-body text-body-sm text-light-on-surface-variant mt-2">Live Charcoal Tandoor, Live Amritsari Counter, Live Mutton Haleem, Live Khow Suey &amp; Live Lucknowi Corner.</p></div>
            </div>
            <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
              <img loading="lazy" decoding="async" src="/images/image_4.webp" alt="Artisanal Chaat &amp; Momo Counter" class="w-full aspect-[4/3] object-cover">
              <div class="p-6"><h3 class="font-headline text-headline-sm">Chaat, Momo &amp; Oriental Bars</h3><p class="font-body text-body-sm text-light-on-surface-variant mt-2">7-item Chaat incl. Fuchka &amp; Mini Raj Kachori, Live Momo (Gandhoraj &amp; Water Chestnut), Live Mongolian &amp; Pasta counters.</p></div>
            </div>
            <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
              <img loading="lazy" decoding="async" src="/images/image_11.webp" alt="Signature Dessert &amp; Stone Ice Cream" class="w-full aspect-[4/3] object-cover">
              <div class="p-6"><h3 class="font-headline text-headline-sm">Mithai &amp; Stone Ice Cream Theatre</h3><p class="font-body text-body-sm text-light-on-surface-variant mt-2">Live Kesaria Jalebi &amp; Malpua with Rabri, Stone Ice Cream (Daab Malai &amp; Nolen Gur) &amp; Matka Kulfi with Faluda.</p></div>
            </div>
          </div>`
        ),
        '/gallery': () => pageShell(
          'Portfolio',
          'Event Gallery &amp; Film',
          'Explore catering presentations and event moments from Taste Buds.',
          `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <img loading="lazy" decoding="async" src="/images/image_8.webp" alt="Sample Wedding Setup" class="w-full aspect-[4/3] object-cover rounded-md cursor-pointer" data-lightbox data-lightbox-caption="Sample Wedding Banquet — Taste Buds event gallery">
            <img loading="lazy" decoding="async" src="/images/image_2.webp" alt="Sample Live Station" class="w-full aspect-[4/3] object-cover rounded-md cursor-pointer" data-lightbox data-lightbox-caption="Sample Live Tandoor — Taste Buds event gallery">
            <img loading="lazy" decoding="async" src="/images/image_7.webp" alt="Sample Reception Buffet" class="w-full aspect-[4/3] object-cover rounded-md cursor-pointer" data-lightbox data-lightbox-caption="Sample Reception Buffet — Taste Buds event gallery">
            <img loading="lazy" decoding="async" src="/images/image_4.webp" alt="Sample Chaat Counter" class="w-full aspect-[4/3] object-cover rounded-md cursor-pointer" data-lightbox data-lightbox-caption="Sample Chaat Bar — Taste Buds event gallery">
            <img loading="lazy" decoding="async" src="/images/image_10.webp" alt="Sample Salad Parlour" class="w-full aspect-[4/3] object-cover rounded-md cursor-pointer" data-lightbox data-lightbox-caption="Sample Salad Parlour — Taste Buds event gallery">
            <img loading="lazy" decoding="async" src="/images/image_11.webp" alt="Sample Dessert Bar" class="w-full aspect-[4/3] object-cover rounded-md cursor-pointer" data-lightbox data-lightbox-caption="Sample Dessert Display — Taste Buds event gallery">
          </div>
          <div class="pt-8 border-t border-light-outline-variant">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span class="font-label text-label-sm uppercase text-light-secondary">Taste Buds on YouTube</span>
                <h2 class="font-headline text-headline-md text-light-primary mt-1">Official Event Films &amp; Videos</h2>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
                <div class="aspect-video w-full bg-light-scrim"><iframe class="w-full h-full" src="https://www.youtube.com/embed/pr8E8tGlZhA?rel=0" title="Taste Buds Showcase" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
                <div class="p-4 flex items-center justify-between gap-2"><span class="font-headline text-title-md text-light-primary">Grand Wedding &amp; Banquet Film</span><a href="https://www.youtube.com/watch?v=pr8E8tGlZhA" target="_blank" rel="noopener" class="font-label text-label-sm text-light-secondary hover:text-light-primary underline">Watch</a></div>
              </div>
              <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
                <div class="aspect-video w-full bg-light-scrim"><iframe class="w-full h-full" src="https://www.youtube.com/embed/nXfC2SDy0mE?rel=0" title="Taste Buds Short" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
                <div class="p-4 flex items-center justify-between gap-2"><span class="font-headline text-title-md text-light-primary">Live Station &amp; Event Highlight</span><a href="https://www.youtube.com/shorts/nXfC2SDy0mE" target="_blank" rel="noopener" class="font-label text-label-sm text-light-secondary hover:text-light-primary underline">Watch</a></div>
              </div>
              <div class="bg-light-primary text-light-on-primary border border-champagne-gold/70 rounded-md p-6 flex flex-col justify-between">
                <div>
                  <span class="font-label text-label-sm uppercase text-champagne-gold">Official Channel</span>
                  <h3 class="font-headline text-headline-sm text-light-on-primary mt-1">@CateringTasteBuds</h3>
                  <p class="font-body text-body-sm text-light-on-primary-container mt-2">Explore all event reels, live food station showcases, and celebration films on our official YouTube channel.</p>
                </div>
                <a href="https://www.youtube.com/@CateringTasteBuds" target="_blank" rel="noopener" class="mt-4 inline-flex items-center justify-center px-4 py-2 rounded bg-champagne-gold text-light-primary font-label text-label-md hover:bg-light-secondary-container transition-colors">Explore YouTube Channel</a>
              </div>
            </div>
          </div>`,
          true
        ),
        '/journal': () => pageShell(
          'Brand Story &amp; Editorial',
          'The Taste Buds Journal',
          'A closer look at our catering philosophy, culinary craft, and what makes every celebration feel truly personal.',
          `<!-- E. Making Every Event Memorable (Editorial Lead Feature) -->
          <div class="bg-light-primary text-light-on-primary rounded-md p-8 md:p-12 border border-champagne-gold/60 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-7 flex flex-col gap-4">
              <span class="font-label text-label-sm uppercase text-champagne-gold">Making Every Event Memorable</span>
              <h2 class="font-display text-display-md-mobile md:text-headline-lg text-light-on-primary leading-tight">
                &ldquo;Every celebration deserves a taste of its own.&rdquo;
              </h2>
              <p class="font-body text-body-lg text-light-on-primary-container leading-relaxed">
                At Taste Buds, we believe memorable events are created through exceptional flavours, thoughtful details, and experiences that bring people together. From the first welcome drink poured for arriving guests to the final warm mithai served at the end of the evening, every course is composed to honour the occasion and the people gathered around the table.
              </p>
            </div>
            <div class="lg:col-span-5">
              <img loading="lazy" decoding="async" src="/images/image_8.webp" alt="Grand Taste Buds celebration dining" class="w-full rounded-md aspect-[4/3] object-cover border border-champagne-gold/50">
            </div>
          </div>

          <!-- A, B, C, D: Brand Story Pillars -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
            <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-7 flex flex-col gap-3">
              <span class="font-label text-label-sm uppercase text-light-secondary">A. Our Story</span>
              <h3 class="font-headline text-headline-md text-light-primary">Catering by Design, Rooted in Kolkata</h3>
              <p class="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Taste Buds — Catering by Design is a Kolkata-based catering house dedicated to weddings, social milestones, and corporate hospitality. We approach every gathering as a bespoke culinary commission—pairing disciplined kitchen craft with attentive, unhurried service.
              </p>
            </div>
            <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-7 flex flex-col gap-3">
              <span class="font-label text-label-sm uppercase text-light-secondary">B. Our Thoughts &amp; Philosophy</span>
              <h3 class="font-headline text-headline-md text-light-primary">Food That Brings People Together</h3>
              <p class="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                We believe food is far more than something served at an event. A well-crafted meal sparks conversation across tables, bridges generations, and becomes one of the warmest memories guests carry home long after the celebration concludes.
              </p>
            </div>
            <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-7 flex flex-col gap-3">
              <span class="font-label text-label-sm uppercase text-light-secondary">C. What We Serve</span>
              <h3 class="font-headline text-headline-md text-light-primary">A Curated World of Flavours</h3>
              <p class="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Our kitchens span traditional Bengali heritage dishes, regional Indian specialities, and international favourites—across wedding and social-event catering, corporate dining, interactive live food stations, and elaborate starters, mains, desserts, and mocktails.
              </p>
            </div>
            <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-7 flex flex-col gap-3">
              <span class="font-label text-label-sm uppercase text-light-secondary">D. Our Vision</span>
              <h3 class="font-headline text-headline-md text-light-primary">Thoughtful Detail in Every Gathering</h3>
              <p class="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Our vision is simple: to make every celebration feel effortless for the host and unforgettable for every guest through thoughtful menu planning, consistent quality, refined presentation, and genuine warmth.
              </p>
            </div>
          </div>

          <!-- F. Food, Creativity & Experiences (6 Editorial Articles with Read More) -->
          <div class="mb-6">
            <span class="font-label text-label-md uppercase text-light-secondary">F. Food, Creativity &amp; Experiences</span>
            <h2 class="font-headline text-headline-lg text-light-on-surface mt-1">Culinary Essays &amp; Perspectives</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <article class="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-champagne-gold rounded-md overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-md">
              <div>
                <img loading="lazy" decoding="async" src="/images/image_13.webp" alt="The art of menu planning" class="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-300">
                <div class="p-6">
                  <span class="font-label text-label-sm uppercase text-light-secondary">Menu Curation</span>
                  <h3 class="font-headline text-headline-sm text-light-primary mt-1">The Art of Balanced Menu Planning</h3>
                  <p class="font-body text-body-sm text-light-on-surface-variant mt-2">How pacing, seasonal ingredients, and regional harmony turn a long list of dishes into a cohesive feast.</p>
                </div>
              </div>
              <div class="px-6 pb-6">
                <button type="button" class="journal-read-btn inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-secondary transition-colors" data-article-title="The Art of Balanced Menu Planning" data-article-cat="Menu Curation" data-article-body="A memorable menu is never about overwhelming guests with repetition—it is about rhythm. We begin every menu consultation by understanding the time of day, the season, and the flow of your event. Light, citrus-forward mocktails and crisp starters open the palate, followed by live counters that invite movement and conversation, before giving way to comforting regional mains and a refined mithai finale.">Read More &rarr;</button>
              </div>
            </article>

            <article class="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-champagne-gold rounded-md overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-md">
              <div>
                <img loading="lazy" decoding="async" src="/images/image_5.webp" alt="Beyond taste, the art of presentation" class="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-300">
                <div class="p-6">
                  <span class="font-label text-label-sm uppercase text-light-secondary">Presentation Craft</span>
                  <h3 class="font-headline text-headline-sm text-light-primary mt-1">Beyond Taste: The Art of Presentation</h3>
                  <p class="font-body text-body-sm text-light-on-surface-variant mt-2">Why serveware, buffet architecture, and plating proportion shape a guest&rsquo;s first impression.</p>
                </div>
              </div>
              <div class="px-6 pb-6">
                <button type="button" class="journal-read-btn inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-secondary transition-colors" data-article-title="Beyond Taste: The Art of Presentation" data-article-cat="Presentation Craft" data-article-body="Guests experience a dish with their eyes long before the first bite. Whether styling a formal corporate luncheon or an evening wedding reception, we align chafing vessels, table linens, garnishes, and lighting with the atmosphere of your venue so the dining room feels calm, inviting, and unmistakably intentional.">Read More &rarr;</button>
              </div>
            </article>

            <article class="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-champagne-gold rounded-md overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-md">
              <div>
                <img loading="lazy" decoding="async" src="/images/image_9.webp" alt="Bengali food traditions" class="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-300">
                <div class="p-6">
                  <span class="font-label text-label-sm uppercase text-light-secondary">Regional Heritage</span>
                  <h3 class="font-headline text-headline-sm text-light-primary mt-1">Honouring Bengali Food Traditions</h3>
                  <p class="font-body text-body-sm text-light-on-surface-variant mt-2">Preserving authentic mustard, gandhoraj, and slow-braised classics from our Sharbobiswase Bangaliana menu.</p>
                </div>
              </div>
              <div class="px-6 pb-6">
                <button type="button" class="journal-read-btn inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-secondary transition-colors" data-article-title="Honouring Bengali Food Traditions" data-article-cat="Regional Heritage" data-article-body="In Kolkata, traditional Bengali cuisine carries deep family sentiment. From fragrant Basanti Pulao and banana-leaf steamed Fish Paturi to Golda Chingrir Malaikari and Golbarir Kosha Mangsho, our Sharbobiswase Bangaliana repertoire respects time-honoured spice grinding and unhurried cooking techniques.">Read More &rarr;</button>
              </div>
            </article>

            <article class="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-champagne-gold rounded-md overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-md">
              <div>
                <img loading="lazy" decoding="async" src="/images/image_14.webp" alt="Modern culinary experiences" class="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-300">
                <div class="p-6">
                  <span class="font-label text-label-sm uppercase text-light-secondary">Modern Palates</span>
                  <h3 class="font-headline text-headline-sm text-light-primary mt-1">Modern Culinary Experiences &amp; Mocktail Bars</h3>
                  <p class="font-body text-body-sm text-light-on-surface-variant mt-2">Blending international plates, artisanal mocktails, and fresh seasonal coolers for contemporary celebrations.</p>
                </div>
              </div>
              <div class="px-6 pb-6">
                <button type="button" class="journal-read-btn inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-secondary transition-colors" data-article-title="Modern Culinary Experiences & Mocktail Bars" data-article-cat="Modern Palates" data-article-body="Today&rsquo;s celebrations bring together guests with diverse tastes. Alongside heritage favourites, our menus weave in hand-muddled fruit mojitos, Burmese Khow Suey, live Italian pasta, and crisp pan-Asian starters—giving every table something exciting to discover.">Read More &rarr;</button>
              </div>
            </article>

            <article class="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-champagne-gold rounded-md overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-md">
              <div>
                <img loading="lazy" decoding="async" src="/images/image_2.webp" alt="Live counters and interactive food experiences" class="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-300">
                <div class="p-6">
                  <span class="font-label text-label-sm uppercase text-light-secondary">Culinary Theatre</span>
                  <h3 class="font-headline text-headline-sm text-light-primary mt-1">Live Counters &amp; Interactive Dining</h3>
                  <p class="font-body text-body-sm text-light-on-surface-variant mt-2">How charcoal grills, fuchka bars, and fresh momo stations bring warmth and energy to the room.</p>
                </div>
              </div>
              <div class="px-6 pb-6">
                <button type="button" class="journal-read-btn inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-secondary transition-colors" data-article-title="Live Counters & Interactive Dining" data-article-cat="Culinary Theatre" data-article-body="Live food stations transform dining into a shared experience. Guests watch kebabs lifted straight from glowing charcoal, customise their chaat with crisp papri and spiced tamarind water, or enjoy freshly steamed momos and stone-chilled ice cream—all served at peak freshness.">Read More &rarr;</button>
              </div>
            </article>

            <article class="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-champagne-gold rounded-md overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-md">
              <div>
                <img loading="lazy" decoding="async" src="/images/image_11.webp" alt="How food contributes to memorable celebrations" class="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-300">
                <div class="p-6">
                  <span class="font-label text-label-sm uppercase text-light-secondary">Hospitality</span>
                  <h3 class="font-headline text-headline-sm text-light-primary mt-1">Why Food Defines Memorable Celebrations</h3>
                  <p class="font-body text-body-sm text-light-on-surface-variant mt-2">From sweet endings like Baked Mihidana Tart to attentive service that lets hosts enjoy their own party.</p>
                </div>
              </div>
              <div class="px-6 pb-6">
                <button type="button" class="journal-read-btn inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-secondary transition-colors" data-article-title="Why Food Defines Memorable Celebrations" data-article-cat="Hospitality" data-article-body="Long after the music fades, guests remember how they were welcomed and what they tasted. When every detail—from hygiene and timing to the warmth of a hot Kesaria Jalebi with Rabri—is handled seamlessly behind the scenes, hosts are free to be fully present with the people they love.">Read More &rarr;</button>
              </div>
            </article>
          </div>

          <!-- Expandable Article Detail Panel -->
          <div id="journal-detail-panel" hidden role="dialog" aria-modal="true" aria-labelledby="jd-title" class="fixed inset-0 z-50 bg-light-scrim/80 flex items-center justify-center p-4">
            <div class="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest border border-champagne-gold rounded-md p-6 md:p-10 shadow-lg">
            <div class="flex items-start justify-between gap-4 mb-6">
              <div>
                <span id="jd-cat" class="font-label text-label-sm uppercase text-light-secondary"></span>
                <h3 id="jd-title" class="font-display text-headline-lg text-light-primary mt-1"></h3>
              </div>
              <button id="jd-close" type="button" aria-label="Close article" class="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors">
                <span class="material-symbols-outlined">close</span>
              </button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <img id="jd-img" src="" alt="" class="md:col-span-5 w-full rounded-md aspect-[4/3] object-cover">
              <div class="md:col-span-7 flex flex-col gap-4">
                <p id="jd-body" class="font-body text-body-lg text-light-on-surface-variant leading-relaxed"></p>
                <div class="pt-2">
                  <a href="/book-your-event" data-route="/book-your-event" class="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors">Plan Your Menu With Us</a>
                </div>
              </div>
            </div>
          </div>
            </div>`
        ),
        '/reviews': () => pageShell(
          'Google Business Profile',
          'Trusted by Families. Loved by Guests.',
          'Every celebration is an opportunity to create something memorable. Discover what our customers have to say about their Taste Buds experience.',
          `<div class="bg-light-surface-container-lowest border border-champagne-gold/60 rounded-md p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div>
              <h2 class="font-headline text-headline-md text-light-on-surface">Plan Your Taste Buds Experience</h2>
              <p class="font-body text-body-md text-light-on-surface-variant mt-2 max-w-2xl">
                Contact our Kolkata catering team to discuss menus, tasting appointments and event requirements.
              </p>
            </div>
            <div class="flex flex-wrap gap-3 shrink-0">
              <a href="https://www.google.com/search?q=Taste+buds+catering+services+5B+Tiljala+Road+Kolkata+reviews" target="_blank" rel="noopener" class="px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors">Read All Reviews on Google</a>
              <a href="/book-your-event" data-route="/book-your-event" class="px-6 py-3 rounded border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors">Book a Tasting</a>
            </div>
          </div>`
        ),
        '/help': () => pageShell(
          'Concierge &amp; Support',
          'Help &amp; Contact',
          'Reach our Kolkata catering concierge for menu guidance, tasting appointments, and event planning.',
          `<div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 flex flex-col gap-4">
              <h2 class="font-headline text-headline-md text-light-primary">Official Contact Details</h2>
              <p class="font-body text-body-md"><strong>Address:</strong> 5B, Tiljala Road, Kolkata – 700046, India</p>
              <p class="font-body text-body-md"><strong>Email:</strong> <a href="mailto:enquiry.tastebuds@gmail.com" class="text-light-primary hover:underline">enquiry.tastebuds@gmail.com</a></p>
              <p class="font-body text-body-md tabular-nums"><strong>Phone:</strong> <a href="tel:+919830078211" class="text-light-primary hover:underline">+91 98300 78211</a> / <a href="tel:+919831993523" class="text-light-primary hover:underline">+91 98319 93523</a></p>
              <p class="font-body text-body-md"><strong>Hours:</strong> Monday – Sunday, 10:00 AM – 7:00 PM</p>
              <div class="flex flex-wrap gap-3 pt-2">
                <a href="https://wa.me/919830078211" target="_blank" rel="noopener" class="px-5 py-2.5 rounded bg-light-tertiary text-light-on-tertiary font-label text-label-md hover:opacity-90 transition-opacity">WhatsApp +91 98300 78211</a>
                <a href="/book-your-event" data-route="/book-your-event" class="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors">Book Your Event</a>
              </div>
            </div>
            <div class="bg-light-surface-container-low border border-light-outline-variant rounded-md p-8 flex flex-col justify-center items-center text-center gap-3">
              <span class="material-symbols-outlined text-display-md text-light-primary">location_on</span>
              <h3 class="font-headline text-headline-sm">5B, Tiljala Road, Picnic Garden, Kolkata</h3>
              <a href="https://maps.google.com/?q=5B+Tiljala+Road+Kolkata+700046" target="_blank" rel="noopener" class="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors">Open in Google Maps</a>
            </div>
          </div>`
        ),
        '/contact-us': () => routes['/help'](),
        '/book-your-event': () => pageShell(
          'Reservation &amp; Quotation',
          'Book Your Event',
          'Tell us about your celebration and our culinary team will prepare a tailored proposal.',
          `<form id="booking-form" class="max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <label class="flex flex-col gap-1.5"><span class="font-label text-label-md">Full Name *</span><input id="hf-name" required type="text" placeholder="Your full name" class="rounded border-light-outline-variant bg-light-surface"></label>
            <label class="flex flex-col gap-1.5"><span class="font-label text-label-md">Phone Number *</span><input id="hf-phone" required type="tel" placeholder="+91 98300 00000" class="rounded border-light-outline-variant bg-light-surface"></label>
            <label class="flex flex-col gap-1.5"><span class="font-label text-label-md">Email Address *</span><input id="hf-email" required type="email" placeholder="you@example.com" class="rounded border-light-outline-variant bg-light-surface"></label>
            <label class="flex flex-col gap-1.5"><span class="font-label text-label-md">Event Type</span>
              <select id="hf-type" required class="rounded border-light-outline-variant bg-light-surface">
                <option value="">Select Event Type</option>
                <option value="Wedding Catering">Wedding Catering</option>
                <option value="Reception / Sangeet">Reception / Sangeet</option>
                <option value="Social Event">Social Event</option>
                <option value="Corporate Catering">Corporate Catering</option>
                <option value="Anniversary / Birthday">Anniversary / Birthday</option>
              </select>
            </label>
            <label class="flex flex-col gap-1.5"><span class="font-label text-label-md">Package Interest</span>
              <select id="booking-package" class="rounded border-light-outline-variant bg-light-surface">
                <option value="">Select Package (Optional)</option>
                <option value="Silver Package">Silver Package</option>
                <option value="Premium Package">Premium Package</option>
                <option value="Platinum Package">Platinum Package</option>
                <option value="Custom Menu">Custom Menu</option>
              </select>
            </label>
            <label class="flex flex-col gap-1.5"><span class="font-label text-label-md">Number of Guests *</span>
              <select id="hf-guests" required class="rounded border-light-outline-variant bg-light-surface">
                <option value="">Select Guest Range</option>
                <option value="50 - 100 Guests">50 – 100 Guests</option>
                <option value="100 - 250 Guests">100 – 250 Guests</option>
                <option value="250 - 500 Guests">250 – 500 Guests</option>
                <option value="500+ Guests">500+ Guests</option>
              </select>
            </label>
            <label class="flex flex-col gap-1.5"><span class="font-label text-label-md">Food Preference</span>
              <select id="hf-food" required class="rounded border-light-outline-variant bg-light-surface">
                <option value="">Select Food Preference</option>
                <option value="Pure Vegetarian">Pure Vegetarian</option>
                <option value="Vegetarian & Non-Vegetarian">Vegetarian &amp; Non-Vegetarian</option>
                <option value="Authentic Bengali (Sharbobiswase Bangaliana)">Authentic Bengali (Sharbobiswase Bangaliana)</option>
                <option value="Custom Multi-Cuisine">Custom Multi-Cuisine</option>
              </select>
            </label>
            <label class="flex flex-col gap-1.5"><span class="font-label text-label-md">Event Date</span><input id="hf-date" type="date" min="${(() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; })()}" max="${(() => { const d = new Date(); d.setFullYear(d.getFullYear()+3); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; })()}" class="rounded border-light-outline-variant bg-light-surface"></label>
            <label class="flex flex-col gap-1.5 md:col-span-2"><span class="font-label text-label-md">Venue &amp; Custom Notes</span><textarea id="hf-notes" rows="3" maxlength="1000" placeholder="Share your venue, theme, live counter preferences, or any special requests..." class="rounded border-light-outline-variant bg-light-surface"></textarea></label>
            <div class="md:col-span-2"><button type="submit" class="w-full py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors">Submit Event Enquiry</button></div>
            <p id="booking-err" hidden class="md:col-span-2 p-3 rounded bg-light-primary-container text-light-on-primary-container font-body text-body-sm"></p>
            <p id="booking-confirm" hidden class="md:col-span-2 p-4 rounded bg-light-tertiary-container text-light-on-tertiary-container font-body text-body-md font-bold"></p>
          </form>`
        ),
        '/privacy-policy': () => pageShell(
          'Legal',
          'Privacy Policy',
          'How Taste Buds — Catering by Design handles event enquiries and guest consultation details.',
          `<div class="max-w-3xl bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 flex flex-col gap-4 font-body text-body-md text-light-on-surface-variant leading-relaxed">
            <p>Taste Buds — Catering by Design (5B, Tiljala Road, Kolkata – 700046) collects contact and event details solely to prepare catering quotations, tasting appointments, and event coordination.</p>
            <p>We never sell or share your personal details with third-party marketers. For updates or deletion of enquiry records, write to <a href="mailto:enquiry.tastebuds@gmail.com" class="text-light-primary underline">enquiry.tastebuds@gmail.com</a>.</p>
          </div>`
        ),
        '/terms-and-conditions': () => pageShell(
          'Legal',
          'Terms &amp; Conditions',
          'General service terms for bespoke catering commissions with Taste Buds — Catering by Design.',
          `<div class="max-w-3xl bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 flex flex-col gap-4 font-body text-body-md text-light-on-surface-variant leading-relaxed">
            <p>All menu quotations, live counter selections, and per-plate pricing are tailored to event date, venue logistics, and confirmed guest count.</p>
            <p>Final guest counts and dietary preferences are confirmed prior to event execution. Contact our Kolkata office on <a href="tel:+919830078211" class="text-light-primary underline">+91 98300 78211</a> or <a href="tel:+919831993523" class="text-light-primary underline">+91 98319 93523</a> for booking terms.</p>
          </div>`
        )
      };

      function navigate(route) {
        document.body.style.overflow = '';
        const [path, queryStr] = (route || '/').split('?');
        const currentPath = path || '/';
        document.querySelectorAll('header nav a.nav-link').forEach((a) => {
          const isActive = a.getAttribute('data-route') === currentPath;
          a.classList.toggle('bg-light-primary', isActive);
          a.classList.toggle('text-light-on-primary', isActive);
          a.classList.toggle('font-bold', isActive);
          a.classList.toggle('text-light-on-surface', !isActive);
        });
        if (!path || path === '/') {
          homeView.hidden = false;
          subContainer.hidden = true;
          window.scrollTo(0, 0);
        } else if (routes[path]) {
          homeView.hidden = true;
          subContainer.innerHTML = routes[path]();
          subContainer.hidden = false;
          window.scrollTo(0, 0);

          if (path === '/book-your-event' && queryStr) {
            const pkg = new URLSearchParams(queryStr).get('package');
            const pkgSelect = subContainer.querySelector('#booking-package');
            if (pkg && pkgSelect) {
              const match = Array.from(pkgSelect.options).find(
                (o) => o.value.toLowerCase() === pkg.toLowerCase() || o.text.toLowerCase() === pkg.toLowerCase()
              );
              if (match) pkgSelect.value = match.value;
            }
          }

          // Interactive menu catalogue: filters, exact menu search and progressive reveal.
          const menuResults = subContainer.querySelector('#menu-results');
          if (menuResults) {
            const menuSearch = subContainer.querySelector('#menu-search');
            const menuSearchSubmit = subContainer.querySelector('#menu-search-submit');
            const menuEmpty = subContainer.querySelector('#menu-empty');
            const showMoreBtn = subContainer.querySelector('#menu-show-more');
            const menuSource = window.tasteBudsMenuSource;
            // Keep the complete catalogue in a stable order. Display pagination is
            // presentation-only; search and category filters always use all dishes.
            const menuDishes = menuSource.filter((d, i, arr) =>
              arr.findIndex(item => item.name === d.name) === i
            );
            // The first nine All Menus cards deliberately include a random mix of Ice Creams, Bengali, Classic, Fusion and Speciality dishes.
            // The remaining unique catalogue follows in randomized order for Show More. Search still checks the full catalogue.
            const shuffleDishes = (items) => {
              const copy = [...items];
              for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [copy[i], copy[j]] = [copy[j], copy[i]];
              }
              return copy;
            };
            const featuredCategories = ['ice', 'bengali', 'classic', 'fusion', 'speciality'];
            const featuredDishes = featuredCategories
              .map(category => shuffleDishes(menuDishes.filter(d => d.menu === category))[0])
              .filter(Boolean);
            const featuredNames = new Set(featuredDishes.map(d => d.name));
            const remainingDishes = shuffleDishes(menuDishes.filter(d => !featuredNames.has(d.name)));
            const firstPageDishes = shuffleDishes([
              ...featuredDishes,
              ...remainingDishes.slice(0, Math.max(0, 9 - featuredDishes.length))
            ]);
            const firstPageNames = new Set(firstPageDishes.map(d => d.name));
            const mixedAllMenuDishes = [
              ...firstPageDishes,
              ...remainingDishes.filter(d => !firstPageNames.has(d.name))
            ];
            const menuLabels = {"ice": "Ice Creams", "bengali": "Bengali Heritage", "classic": "Classic Celebration", "fusion": "Grand Fusion", "speciality": "Taste Buds Speciality", "biryani": "Classic Celebration"};
            const menuBannerImages = {};
            const menuCardImages = {"ice": "/images/menu-ice-creams.webp", "bengali": "/images/menu-bengali-heritage.webp", "classic": "/images/menu-classic-celebration.webp", "fusion": "/images/menu-grand-fusion.webp", "speciality": "/images/menu-taste-buds-speciality.webp", "biryani": "/images/menu-taste-buds-speciality.webp"};
            const PAGE_SIZE = 9;
            const MORE_STEP = 9;
            const showLessBtn = subContainer.querySelector('#menu-show-less');
            let activeMenuFilter = 'all';
            let submittedQuery = '';
            let shownCount = PAGE_SIZE;
            const renderMenu = () => {
              const query = submittedQuery.trim().toLowerCase();
              const menuBanner = subContainer.querySelector('#menu-banner');
              if (menuBanner) {
                const bannerSrc = menuBannerImages[activeMenuFilter] || '';
                menuBanner.hidden = !bannerSrc;
                if (bannerSrc) { menuBanner.src = bannerSrc; menuBanner.alt = `${menuLabels[activeMenuFilter]} menu`; }
              }
              let list = activeMenuFilter === 'all'
                ? mixedAllMenuDishes
                : menuSource.filter(d => d.menu === activeMenuFilter)
                    .filter((d, i, arr) => arr.findIndex(item => item.name === d.name) === i);
              list = list.filter(d => !query || `${d.name} ${d.section} ${menuLabels[d.menu] || d.menu || ""}`.toLowerCase().includes(query));
              // During a submitted search, visually de-emphasise category filters.
              // Keep All Menus active so users can return to the default catalogue.
              const filterGroup = subContainer.querySelector('#menu-filter-group');
              if (filterGroup) {
                filterGroup.querySelectorAll('.menu-filter-btn').forEach(btn => {
                  const isAll = btn.dataset.menuFilter === 'all';
                  btn.classList.toggle('opacity-40', Boolean(query) && !isAll);
                  btn.classList.toggle('opacity-100', !query || isAll);
                });
              }
              menuResults.innerHTML = list.slice(0, shownCount).map(d => `<article class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm"><img src="${menuCardImages[d.menu] || ''}" alt="" loading="lazy" class="w-full aspect-[16/10] object-cover"><div class="p-5"><p class="font-label text-label-xs uppercase tracking-wide text-light-secondary">${menuLabels[d.menu]} &middot; ${d.section}</p><h3 class="font-headline text-headline-sm text-light-on-surface mt-2">${d.name}</h3></div></article>`).join('');
              menuEmpty.hidden = list.length !== 0;
              showMoreBtn.hidden = shownCount >= list.length;
              showLessBtn.hidden = shownCount <= PAGE_SIZE;
              menuEmpty.querySelector('h3').textContent = (list.length === 0 && query)
                ? 'This item is not in our current menu'
                : 'No dishes in this category yet';
            };
            subContainer.querySelectorAll('.menu-filter-btn').forEach(btn => btn.addEventListener('click', () => {
              activeMenuFilter = btn.dataset.menuFilter;
              shownCount = PAGE_SIZE;
              // All Menus is the reset/home state: clear search and show nine mixed dishes.
              if (activeMenuFilter === 'all') {
                submittedQuery = '';
                if (menuSearch) menuSearch.value = '';
                if (menuSearchSubmit) {
                  menuSearchSubmit.disabled = true;
                  menuSearchSubmit.setAttribute('aria-disabled', 'true');
                  menuSearchSubmit.classList.add('opacity-30', 'cursor-not-allowed');
                  menuSearchSubmit.classList.remove('opacity-100', 'cursor-pointer', 'shadow-sm');
                }
              }
              subContainer.querySelectorAll('.menu-filter-btn').forEach(b => {
                const selected = b === btn;
                b.classList.toggle('bg-light-primary', selected);
                b.classList.toggle('text-light-on-primary', selected);
              });
              renderMenu();
            }));
            // Search is submitted explicitly; typing alone never changes the menu results.
            const syncSearchButton = () => {
              const hasText = Boolean((menuSearch?.value || '').trim());
              if (menuSearchSubmit) {
                menuSearchSubmit.disabled = !hasText;
                menuSearchSubmit.setAttribute('aria-disabled', String(!hasText));
                // Keep the button visibly faded and disabled until the user enters a query.
                menuSearchSubmit.classList.toggle('opacity-30', !hasText);
                menuSearchSubmit.classList.toggle('cursor-not-allowed', !hasText);
                menuSearchSubmit.classList.toggle('opacity-100', hasText);
                menuSearchSubmit.classList.toggle('cursor-pointer', hasText);
                menuSearchSubmit.classList.toggle('shadow-sm', hasText);
              }
            };
            menuSearch?.addEventListener('input', syncSearchButton);
            subContainer.querySelector('#menu-search-form')?.addEventListener('submit', (event) => {
              event.preventDefault();
              const typedQuery = (menuSearch?.value || '').trim();
              if (!typedQuery) return;
              submittedQuery = typedQuery;
              shownCount = PAGE_SIZE;
              renderMenu();
              menuResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
            const menuQuery = new URLSearchParams(window.location.search.slice(1) || '').get('search');
            if (menuQuery && menuSearch) {
              menuSearch.value = menuQuery;
              submittedQuery = menuQuery;
              shownCount = PAGE_SIZE;
              renderMenu();
            }
            syncSearchButton();
            showMoreBtn?.addEventListener('click', () => { shownCount += MORE_STEP; renderMenu(); });
            showLessBtn?.addEventListener('click', () => {
              shownCount = PAGE_SIZE;
              renderMenu();
              menuResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
            renderMenu();
          }

          // Bind Journal article detail reader
          const jdPanel = subContainer.querySelector('#journal-detail-panel');
          if (jdPanel) {
            const jdCat = subContainer.querySelector('#jd-cat');
            const jdTitle = subContainer.querySelector('#jd-title');
            const jdImg = subContainer.querySelector('#jd-img');
            const jdBody = subContainer.querySelector('#jd-body');
            const jdClose = subContainer.querySelector('#jd-close');
            subContainer.querySelectorAll('.journal-read-btn').forEach((btn) => {
              btn.addEventListener('click', () => {
                jdCat.textContent = btn.dataset.articleCat || '';
                jdTitle.textContent = btn.dataset.articleTitle || '';
                const cardImg = btn.closest('article').querySelector('img');
                jdImg.src = cardImg.currentSrc || cardImg.src;
                jdImg.alt = btn.dataset.articleTitle || '';
                jdBody.textContent = btn.dataset.articleBody || '';
                jdPanel.hidden = false;
                document.body.style.overflow = 'hidden';
                jdClose.focus({ preventScroll: true });
              });
            });
            const closeArticle = () => { jdPanel.hidden = true; document.body.style.overflow = ''; };
            jdClose.addEventListener('click', closeArticle);
            jdPanel.addEventListener('click', (e) => { if (e.target === jdPanel) closeArticle(); });
          }

          // Bind booking form. Success is shown only after Google Sheets confirms a saved row.
          const bForm = subContainer.querySelector('#booking-form');
          if (bForm) {
            bForm.addEventListener('submit', async (ev) => {
              ev.preventDefault();
              const errEl = subContainer.querySelector('#booking-err');
              const okEl = subContainer.querySelector('#booking-confirm');
              errEl.hidden = true;
              okEl.hidden = true;
              const name = subContainer.querySelector('#hf-name').value.trim();
              const phone = subContainer.querySelector('#hf-phone').value.trim();
              const email = subContainer.querySelector('#hf-email').value.trim();
              const evType = subContainer.querySelector('#hf-type').value;
              const pkg = subContainer.querySelector('#booking-package').value;
              const guests = subContainer.querySelector('#hf-guests').value;
              const food = subContainer.querySelector('#hf-food').value;
              const eventDate = subContainer.querySelector('#hf-date').value;
              const notes = subContainer.querySelector('#hf-notes').value.trim();
              const selectedDate = eventDate ? new Date(`${eventDate}T00:00:00`) : null;
              const today = new Date(); today.setHours(0,0,0,0);
              const maxDate = new Date(today); maxDate.setFullYear(maxDate.getFullYear() + 3);
              if (name.length < 2 || phone.replace(/\D/g, '').length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !evType || !guests || !food || (selectedDate && (selectedDate < today || selectedDate > maxDate))) {
                errEl.textContent = 'Please complete all required fields. Event date must be today or later and within the next three years.';
                errEl.hidden = false;
                return;
              }
              const payload = {
                formType: 'event', name, phone, email, eventType: evType,
                package: pkg, guests, foodPreference: food, eventDate, notes,
                sourcePage: 'Booking page'
              };
              const submit = bForm.querySelector('button[type="submit"]');
              if (submit) { submit.disabled = true; submit.textContent = 'Submitting...'; }
              const whatsappMessage = [
                'Taste Buds — Event Booking Enquiry', `Name: ${name}`, `Phone: ${phone}`,
                `Email: ${email}`, `Event type: ${evType}`, `Package: ${pkg || 'Not selected'}`,
                `Guests: ${guests}`, `Food preference: ${food}`, `Event date: ${eventDate || 'Not specified'}`,
                `Notes: ${notes || 'None'}`, 'Source: Booking page'
              ].join('\n');
              try {
                await saveEnquiryToGoogleSheet(payload);
                okEl.textContent = 'Thank you! Your enquiry has been successfully saved. Our team will contact you shortly.';
                okEl.hidden = false;
                bForm.reset();
              } catch (error) {
                errEl.textContent = 'Your enquiry has NOT been saved to our spreadsheet. ';
                const whatsappLink = document.createElement('a');
                whatsappLink.href = `https://wa.me/919830078211?text=${encodeURIComponent(whatsappMessage)}`;
                whatsappLink.target = '_blank';
                whatsappLink.rel = 'noopener noreferrer';
                whatsappLink.textContent = 'Send enquiry on WhatsApp';
                whatsappLink.className = 'underline font-bold';
                errEl.appendChild(whatsappLink);
                errEl.hidden = false;
              } finally {
                if (submit) { submit.disabled = false; submit.textContent = 'Submit Event Enquiry'; }
              }
            });
          }

        }
        if (mobileMenu) {
          mobileMenu.hidden = true;
          if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
        }
      }

      document.addEventListener('click', (e) => {
        const link = e.target.closest('[data-route]');
        if (link) {
          e.preventDefault();
          const r = link.getAttribute('data-route');
          window.history.pushState({}, '', r);
          navigate(r);
        }
      });

      window.addEventListener('popstate', () => { navigate(window.location.pathname + window.location.search); });

      const openEnquiryWhatsApp = (message) => {
        const url = `https://wa.me/919830078211?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
      };

      // Same-origin Vercel API securely forwards the enquiry to Google Apps Script.
      // The API returns success only after Google Sheets confirms saved=true.
      const saveEnquiryToGoogleSheet = async (payload) => {
        const response = await fetch('/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        let result;
        try { result = await response.json(); }
        catch (_) { throw new Error('The server returned an unreadable response. Your enquiry was not confirmed as saved.'); }
        if (!response.ok || result.success !== true || result.saved !== true) {
          throw new Error(result.message || 'The spreadsheet did not confirm that the enquiry was saved.');
        }
        return result;
      };

      const showEnquiryFailureAndWhatsApp = (statusElement, message, fallbackMessage) => {
        if (!statusElement) return;
        statusElement.textContent = 'Your enquiry has NOT been saved to our spreadsheet. Please send it to our team using WhatsApp; it will only be submitted when you send the message. ';
        const link = document.createElement('a');
        link.href = `https://wa.me/919830078211?text=${encodeURIComponent(fallbackMessage || message || '')}`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Send enquiry on WhatsApp';
        link.className = 'underline font-bold';
        statusElement.appendChild(link);
        statusElement.hidden = false;
        statusElement.classList.remove('text-light-tertiary');
        statusElement.classList.add('text-light-primary');
      };

      const footerForm = document.getElementById('footer-enquiry-form');
      if (footerForm) {
        footerForm.addEventListener('submit', async (ev) => {
          ev.preventDefault();
          const fields = footerForm.querySelectorAll('input, select');
          const [nameField, phoneField, emailField, eventField, notesField] = fields;
          const payload = {
            formType: 'general',
            name: nameField.value.trim(),
            phone: phoneField.value.trim(),
            email: emailField.value.trim(),
            eventType: eventField.value,
            package: '', guests: '', foodPreference: '', eventDate: '',
            notes: notesField.value.trim(),
            sourcePage: 'Footer enquiry form'
          };
          const status = document.getElementById('footer-enquiry-confirm');
          const submit = footerForm.querySelector('button[type="submit"]');
          if (submit) { submit.disabled = true; submit.textContent = 'Submitting...'; }
          if (status) { status.hidden = true; status.textContent = ''; }
          const whatsappMessage = [
            'Taste Buds — Event Enquiry', `Name: ${payload.name}`, `Phone: ${payload.phone}`,
            `Email: ${payload.email}`, `Event type: ${payload.eventType}`,
            `Message: ${payload.notes || 'Not provided'}`, 'Source: Footer enquiry form'
          ].join('\n');
          try {
            await saveEnquiryToGoogleSheet(payload);
            if (status) {
              status.textContent = 'Thank you! Your enquiry has been successfully saved. Our team will contact you shortly.';
              status.hidden = false;
              status.classList.remove('text-light-primary');
              status.classList.add('text-light-tertiary');
            }
            footerForm.reset();
          } catch (error) {
            showEnquiryFailureAndWhatsApp(status, error.message, whatsappMessage);
          } finally {
            if (submit) { submit.disabled = false; submit.textContent = 'Submit Enquiry'; }
          }
        });
      }


      document.addEventListener('click', (e) => {
        const yt = e.target.closest('.yt-card');
        if (yt && yt.dataset.ytId) {
          const box = yt.querySelector('div');
          if (box) {
            box.innerHTML = `<iframe class="w-full h-full" src="https://www.youtube.com/embed/${yt.dataset.ytId}?autoplay=1" title="${yt.dataset.ytTitle || 'Taste Buds Video'}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
          }
          return;
        }
      });

      // Google reviews are intentionally omitted until genuine, approved reviews are supplied.

      const initialRoute = window.location.pathname + window.location.search;
      navigate(initialRoute);
    })();

    // Touch & Click Support for Navbar Dropdowns
    (function initNavDropdowns() {
      const dropdowns = Array.from(document.querySelectorAll('.tb-nav-dropdown'));
      function closeAll(except) {
        dropdowns.forEach((d) => {
          if (d !== except) {
            d.classList.remove('is-open');
            const btn = d.querySelector('.tb-nav-dropdown-btn');
            if (btn) btn.setAttribute('aria-expanded', 'false');
          }
        });
      }
      dropdowns.forEach((d) => {
        const btn = d.querySelector('.tb-nav-dropdown-btn');
        if (!btn) return;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const willOpen = !d.classList.contains('is-open');
          closeAll(willOpen ? d : null);
          d.classList.toggle('is-open', willOpen);
          btn.setAttribute('aria-expanded', String(willOpen));
        });
        d.querySelectorAll('.tb-nav-dropdown-panel a').forEach((a) => {
          a.addEventListener('click', () => closeAll(null));
        });
      });
      document.addEventListener('click', () => closeAll(null));
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(null); });
    })();

    // Optional (Zero Gating)
    (function initAuth() {
      const modal = document.getElementById('auth-modal');
      if (!modal) return;
      const tabLogin = document.getElementById('auth-tab-login');
      const tabReg = document.getElementById('auth-tab-register');
      const formLogin = document.getElementById('auth-login-form');
      const formReg = document.getElementById('auth-register-form');
      const msgEl = document.getElementById('auth-msg');
      const guestDesk = document.getElementById('auth-guest-actions');
      const userDesk = document.getElementById('auth-user-actions');
      const guestMob = document.getElementById('mobile-auth-guest');
      const userMob = document.getElementById('mobile-auth-user');
      const nameDesk = document.getElementById('auth-user-name');
      const nameMob = document.getElementById('mobile-auth-user-name');

      function syncAuthUI() {
        let user = null;
        try { user = JSON.parse(localStorage.getItem('tb_user') || 'null'); } catch (e) {}
        const loggedIn = Boolean(user && user.name);
        if (guestDesk) guestDesk.hidden = loggedIn;
        if (userDesk) userDesk.hidden = !loggedIn;
        if (guestMob) guestMob.hidden = loggedIn;
        if (userMob) userMob.hidden = !loggedIn;
        if (loggedIn) {
          if (nameDesk) nameDesk.textContent = `Hi, ${user.name.split(' ')[0]}`;
          if (nameMob) nameMob.textContent = `Signed in as ${user.name}`;
        }
      }

      function setMode(mode) {
        const isReg = mode === 'register';
        formLogin.hidden = isReg;
        formReg.hidden = !isReg;
        msgEl.hidden = true;
        tabLogin.classList.toggle('bg-light-primary', !isReg);
        tabLogin.classList.toggle('text-light-on-primary', !isReg);
        tabReg.classList.toggle('bg-light-primary', isReg);
        tabReg.classList.toggle('text-light-on-primary', isReg);
      }

      function openModal(mode) { setMode(mode || 'login'); modal.hidden = false; }
      function closeModal() { modal.hidden = true; }

      document.querySelectorAll('[data-auth-open]').forEach((btn) => {
        btn.addEventListener('click', () => openModal(btn.dataset.authOpen));
      });
      document.getElementById('auth-close-btn').addEventListener('click', closeModal);
      document.getElementById('auth-continue-guest').addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
      tabLogin.addEventListener('click', () => setMode('login'));
      tabReg.addEventListener('click', () => setMode('register'));

      formLogin.addEventListener('submit', (e) => {
        e.preventDefault();
        const idVal = document.getElementById('login-identifier').value.trim();
        const pass = document.getElementById('login-password').value;
        if (!idVal || pass.length < 6) {
          msgEl.textContent = 'Please enter your email/phone and a password (min 6 characters).';
          msgEl.hidden = false;
          return;
        }
        let saved = null;
        try {
          const list = JSON.parse(localStorage.getItem('tb_users') || '[]');
          saved = list.find((u) => u.email.toLowerCase() === idVal.toLowerCase() || u.phone === idVal);
        } catch (err) {}
        const user = saved || { name: idVal.includes('@') ? idVal.split('@')[0] : 'Guest', email: idVal };
        try { localStorage.setItem('tb_user', JSON.stringify(user)); } catch (err) {}
        syncAuthUI();
        closeModal();
      });

      formReg.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const phone = document.getElementById('reg-phone').value.trim();
        const pass = document.getElementById('reg-password').value;
        const confirm = document.getElementById('reg-confirm').value;
        if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.replace(/\D/g, '').length < 10) {
          msgEl.textContent = 'Please enter a valid name, email address, and 10-digit phone number.';
          msgEl.hidden = false;
          return;
        }
        if (pass.length < 6 || pass !== confirm) {
          msgEl.textContent = 'Password must be at least 6 characters and both fields must match.';
          msgEl.hidden = false;
          return;
        }
        const user = { name, email, phone };
        try {
          const list = JSON.parse(localStorage.getItem('tb_users') || '[]');
          list.push(user);
          localStorage.setItem('tb_users', JSON.stringify(list));
          localStorage.setItem('tb_user', JSON.stringify(user));
        } catch (err) {}
        syncAuthUI();
        closeModal();
      });

      const doLogout = () => {
        try { localStorage.removeItem('tb_user'); } catch (err) {}
        syncAuthUI();
      };
      const l1 = document.getElementById('auth-logout-btn');
      const l2 = document.getElementById('mobile-auth-logout-btn');
      if (l1) l1.addEventListener('click', doLogout);
      if (l2) l2.addEventListener('click', doLogout);

      syncAuthUI();
    })();
}
