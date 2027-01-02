// Static page markup: header, home page, footer and dialogs.
const homeMarkup = `
<header class="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
<div class="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
<!-- Brand Mark -->
<a class="flex items-center gap-3 group shrink-0" data-route="/" href="/">
<img alt="Taste Buds — Catering by Design" class="h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]" src="/images/taste-buds-logo.png"/>
<div class="flex flex-col leading-tight">
<span class="font-display text-headline-sm text-light-primary tracking-tight" data-design-text-token="headline-sm">Taste Buds</span>
<span class="font-label text-label-sm uppercase text-light-secondary" data-design-text-token="label-sm">Catering by Design</span>
</div>
</a>
<!-- Desktop Navigation -->
<nav aria-label="Primary" class="hidden lg:flex items-center gap-2">
<a class="nav-link px-3 py-2 rounded-md font-body text-body-md bg-light-primary text-light-on-primary font-bold hover:bg-light-primary hover:text-light-on-primary transition-colors duration-200" data-route="/" href="/">Home</a>
<a class="nav-link px-3 py-2 rounded-md font-body text-body-md text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors duration-200" data-route="/about-us" href="/about-us">About Us</a>
<!-- Services Dropdown -->
<div class="relative group tb-nav-dropdown">
<button aria-expanded="false" class="tb-nav-dropdown-btn inline-flex items-center gap-1 px-3 py-2 rounded-md font-body text-body-md text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" type="button">
<span>Services</span>
<span aria-hidden="true" class="material-symbols-outlined text-title-md transition-transform duration-200">expand_more</span>
</button>
<div class="tb-nav-dropdown-panel hidden absolute left-0 top-full w-56 bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-lg py-2 z-50">
<a class="block px-4 py-2 font-body text-body-sm text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/services" href="/services">All Services</a>
<a class="block px-4 py-2 font-body text-body-sm text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/wedding-catering" href="/wedding-catering">Wedding Catering</a>
<a class="block px-4 py-2 font-body text-body-sm text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/social-events" href="/social-events">Social Events</a>
<a class="block px-4 py-2 font-body text-body-sm text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/corporate-catering" href="/corporate-catering">Corporate Catering</a>
</div>
</div>
<!-- Packages Dropdown -->
<div class="relative group tb-nav-dropdown">
<button aria-expanded="false" class="tb-nav-dropdown-btn inline-flex items-center gap-1 px-3 py-2 rounded-md font-body text-body-md text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" type="button">
<span>Packages</span>
<span aria-hidden="true" class="material-symbols-outlined text-title-md transition-transform duration-200">expand_more</span>
</button>
<div class="tb-nav-dropdown-panel hidden absolute left-0 top-full w-56 bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-lg py-2 z-50">
<a class="block px-4 py-2 font-body text-body-sm text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/packages" href="/packages">Packages Overview</a>
<a class="block px-4 py-2 font-body text-body-sm text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/silver-package" href="/silver-package">Silver Package</a>
<a class="block px-4 py-2 font-body text-body-sm text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/premium-package" href="/premium-package">Premium Package</a>
<a class="block px-4 py-2 font-body text-body-sm text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/platinum-package" href="/platinum-package">Platinum Package</a>
</div>
</div>
<!-- Menus Dropdown (includes Live Food Stations) -->
<div class="relative group tb-nav-dropdown">
<button aria-expanded="false" class="tb-nav-dropdown-btn inline-flex items-center gap-1 px-3 py-2 rounded-md font-body text-body-md text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" type="button">
<span>Menus</span>
<span aria-hidden="true" class="material-symbols-outlined text-title-md transition-transform duration-200">expand_more</span>
</button>
<div class="tb-nav-dropdown-panel hidden absolute left-0 top-full w-60 bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-lg py-2 z-50">
<a class="block px-4 py-2 font-body text-body-sm text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/menus" href="/menus">All Menus &amp; Catalogue</a>
<a class="block px-4 py-2 font-body text-body-sm text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/live-food-stations" href="/live-food-stations">Live Food Stations</a>
</div>
</div>
<a class="nav-link px-3 py-2 rounded-md font-body text-body-md text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors duration-200" data-route="/gallery" href="/gallery">Gallery</a>
<a class="nav-link px-3 py-2 rounded-md font-body text-body-md text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors duration-200" data-route="/journal" href="/journal">Journal</a>
</nav>
<!-- Header CTA & Mobile Toggle -->
<div class="flex items-center gap-2.5 shrink-0">
<a class="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container hover:shadow-md transition-all duration-200" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" data-route="/book-your-event" href="/book-your-event">
<span data-design-text-token="label-lg">Book Your Event</span>
</a>
<button aria-controls="mobile-menu" aria-expanded="false" aria-label="Toggle menu" class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" id="mobile-menu-btn" type="button">
<span aria-hidden="true" class="material-symbols-outlined">menu</span>
</button>
</div>
</div>
<!-- Mobile Drawer -->
<div class="lg:hidden bg-light-surface-container-lowest border-t border-light-outline-variant px-6 py-5 transition-all duration-200" hidden="" id="mobile-menu">
<div class="flex flex-col gap-1 text-body-sm">
<div class="grid grid-cols-2 gap-x-3 gap-y-2 pb-2">
<a class="px-2.5 py-1.5 rounded font-bold bg-light-primary text-light-on-primary" data-route="/" href="/">Home</a>
<a class="px-2.5 py-1.5 rounded text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/about-us" href="/about-us">About Us</a>
<a class="px-2.5 py-1.5 rounded text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/gallery" href="/gallery">Gallery</a>
<a class="px-2.5 py-1.5 rounded text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/journal" href="/journal">Journal</a>
</div>
<details class="border-t border-light-outline-variant/60 py-2 group">
<summary class="cursor-pointer list-none flex items-center justify-between font-bold text-light-on-surface hover:bg-light-primary hover:text-light-on-primary px-2.5 py-1.5 rounded transition-colors">
<span>Services</span>
<span class="material-symbols-outlined text-title-md transition-transform group-open:rotate-180">expand_more</span>
</summary>
<div class="pl-3 pt-1 flex flex-col gap-1">
<a class="px-2.5 py-1.5 rounded text-light-on-surface-variant hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/services" href="/services">All Services</a>
<a class="px-2.5 py-1.5 rounded text-light-on-surface-variant hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/wedding-catering" href="/wedding-catering">Wedding Catering</a>
<a class="px-2.5 py-1.5 rounded text-light-on-surface-variant hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/social-events" href="/social-events">Social Events</a>
<a class="px-2.5 py-1.5 rounded text-light-on-surface-variant hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/corporate-catering" href="/corporate-catering">Corporate Catering</a>
</div>
</details>
<details class="border-t border-light-outline-variant/60 py-2 group">
<summary class="cursor-pointer list-none flex items-center justify-between font-bold text-light-on-surface hover:bg-light-primary hover:text-light-on-primary px-2.5 py-1.5 rounded transition-colors">
<span>Packages</span>
<span class="material-symbols-outlined text-title-md transition-transform group-open:rotate-180">expand_more</span>
</summary>
<div class="pl-3 pt-1 flex flex-col gap-1">
<a class="px-2.5 py-1.5 rounded text-light-on-surface-variant hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/packages" href="/packages">Packages Overview</a>
<a class="px-2.5 py-1.5 rounded text-light-on-surface-variant hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/silver-package" href="/silver-package">Silver Package</a>
<a class="px-2.5 py-1.5 rounded text-light-on-surface-variant hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/premium-package" href="/premium-package">Premium Package</a>
<a class="px-2.5 py-1.5 rounded text-light-on-surface-variant hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/platinum-package" href="/platinum-package">Platinum Package</a>
</div>
</details>
<details class="border-y border-light-outline-variant/60 py-2 group">
<summary class="cursor-pointer list-none flex items-center justify-between font-bold text-light-on-surface hover:bg-light-primary hover:text-light-on-primary px-2.5 py-1.5 rounded transition-colors">
<span>Menus</span>
<span class="material-symbols-outlined text-title-md transition-transform group-open:rotate-180">expand_more</span>
</summary>
<div class="pl-3 pt-1 flex flex-col gap-1">
<a class="px-2.5 py-1.5 rounded text-light-on-surface-variant hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/menus" href="/menus">All Menus &amp; Catalogue</a>
<a class="px-2.5 py-1.5 rounded text-light-on-surface-variant hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/live-food-stations" href="/live-food-stations">Live Food Stations</a>
</div>
</details>
<a class="mt-3 text-center py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors" data-route="/book-your-event" href="/book-your-event">Book Your Event</a>
</div>
</div>
</header>
<main class="flex-1" id="app-main">
<!-- ==================== PAGE 1: HOME (/) ==================== -->
<div class="page-view" data-page="/">
<!-- 1. Full-width Hero Slideshow -->
<section class="relative w-full h-[560px] md:h-[640px] overflow-hidden bg-light-primary">
<div class="relative w-full h-full" id="hero-slides">
<div class="hero-slide absolute inset-0 opacity-100">
<img loading="eager" fetchpriority="high" alt="Luxury wedding reception dining table by Taste Buds Kolkata" class="w-full h-full object-cover" src="/images/image_1.webp"/>
<div class="absolute inset-0 bg-gradient-to-r from-light-primary/90 via-light-primary/75 to-light-primary/50"></div>
</div>
<div class="hero-slide absolute inset-0 opacity-0">
<img loading="eager" alt="Live tandoor culinary station at an evening celebration" class="w-full h-full object-cover" src="/images/image_2.webp"/>
<div class="absolute inset-0 bg-gradient-to-r from-light-primary/90 via-light-primary/75 to-light-primary/50"></div>
</div>
<div class="hero-slide absolute inset-0 opacity-0">
<img loading="eager" alt="Royal Mughlai and Bengali banquet spread" class="w-full h-full object-cover" src="/images/image_3.webp"/>
<div class="absolute inset-0 bg-gradient-to-r from-light-primary/90 via-light-primary/75 to-light-primary/50"></div>
</div>
</div>
<!-- Hero Overlay Content -->
<div class="absolute inset-0 flex items-center">
<div class="max-w-7xl mx-auto px-6 w-full">
<div class="max-w-2xl flex flex-col gap-5">
<span class="font-label text-label-md uppercase text-light-secondary-container tracking-widest" data-design-text-token="label-md">Kolkata • Catering by Design</span>
<h1 class="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
                Delicious Moments. Unforgettable Celebrations.
              </h1>
<p class="font-body text-body-lg text-light-on-primary max-w-xl text-pretty" data-design-text-token="body-lg">
                From grand Kolkata weddings to intimate gatherings, we craft bespoke menus, artisanal live stations, and seamless hospitality.
              </p>
<div class="flex flex-wrap items-center gap-4 pt-2">
<a class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change" data-route="/book-your-event" href="/book-your-event">
<span data-design-text-token="label-lg">Book Your Event</span>
</a>
<a class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-light-on-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary/10 transition-colors duration-state-change" data-route="/packages" href="/packages">
<span data-design-text-token="label-lg">Explore Packages</span>
</a>
</div>
</div>
</div>
</div>
<!-- Slide Controls -->
<div class="absolute bottom-6 right-6 flex items-center gap-2 z-10">
<button aria-label="Slide 1" class="slide-dot w-8 h-1.5 rounded-full bg-champagne-gold transition-opacity" data-slide="0" type="button"></button>
<button aria-label="Slide 2" class="slide-dot w-8 h-1.5 rounded-full bg-light-on-primary/50 hover:bg-light-on-primary transition-opacity" data-slide="1" type="button"></button>
<button aria-label="Slide 3" class="slide-dot w-8 h-1.5 rounded-full bg-light-on-primary/50 hover:bg-light-on-primary transition-opacity" data-slide="2" type="button"></button>
</div>
</section>
<!-- 2. Short Introduction -->
<section class="py-16 md:py-24 bg-light-surface">
<div class="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-5">
<span class="font-label text-label-md uppercase text-light-secondary" data-design-text-token="label-md">Welcome to Taste Buds</span>
<h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
            Recognized Among the Finest Caterers in Kolkata
          </h2>
<p class="font-body text-body-lg text-light-on-surface-variant text-pretty" data-design-text-token="body-lg">
            At Taste Buds — Catering by Design, we turn every occasion into a feast to remember. Specializing in marriage catering, corporate hospitality, and social celebrations, our passion for authentic flavor and thoughtful presentation promises an effortless experience for you and your guests.
          </p>
<a class="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change" data-route="/about-us" href="/about-us">
<span>Our Story &amp; Craft</span>
<span aria-hidden="true" class="material-symbols-outlined text-title-md">arrow_forward</span>
</a>
</div>
</section>
<!-- 3. Catering Services Overview -->
<section class="py-16 md:py-20 bg-light-surface-container-low border-y border-light-outline-variant">
<div class="max-w-7xl mx-auto px-6">
<div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
<div>
<span class="font-label text-label-md uppercase text-light-secondary" data-design-text-token="label-md">Our Services</span>
<h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mt-1" data-design-text-token="headline-lg">Tailored for Every Occasion</h2>
</div>
<a class="font-label text-label-lg text-light-primary hover:underline" data-route="/services" href="/services">View All Services</a>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
<!-- Wedding Catering -->
<a class="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col hover:border-champagne-gold transition-colors duration-state-change" data-route="/wedding-catering" href="/wedding-catering">
<div class="aspect-[4/3] overflow-hidden">
<img loading="lazy" decoding="async" alt="Wedding catering banquet" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-surface-enter" src="/images/image_1.webp"/>
</div>
<div class="p-6 flex flex-col gap-2 flex-1">
<h3 class="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary" data-design-text-token="headline-sm">Wedding Catering</h3>
<p class="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">Grand marriage banquets, sangeet receptions, and curated regional feasts crafted for memorable family celebrations.</p>
</div>
</a>
<!-- Social Events -->
<a class="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col hover:border-champagne-gold transition-colors duration-state-change" data-route="/social-events" href="/social-events">
<div class="aspect-[4/3] overflow-hidden">
<img loading="lazy" decoding="async" alt="Social events and house party catering" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-surface-enter" src="/images/image_4.webp"/>
</div>
<div class="p-6 flex flex-col gap-2 flex-1">
<h3 class="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary" data-design-text-token="headline-sm">Social Events</h3>
<p class="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">Intimate house parties, milestone birthdays, and anniversaries with warm, attentive service.</p>
</div>
</a>
<!-- Corporate Catering -->
<a class="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col hover:border-champagne-gold transition-colors duration-state-change" data-route="/corporate-catering" href="/corporate-catering">
<div class="aspect-[4/3] overflow-hidden">
<img loading="lazy" decoding="async" alt="Corporate gala fine dining" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-surface-enter" src="/images/image_5.webp"/>
</div>
<div class="p-6 flex flex-col gap-2 flex-1">
<h3 class="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary" data-design-text-token="headline-sm">Corporate Catering</h3>
<p class="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">Executive luncheons, conferences, and formal gala dinners delivered with punctual precision.</p>
</div>
</a>
</div>
</div>
</section>
<!-- 4. Three Package Previews -->
<section class="py-16 md:py-24 bg-light-surface">
<div class="max-w-7xl mx-auto px-6">
<div class="text-center max-w-2xl mx-auto mb-12">
<span class="font-label text-label-md uppercase text-light-secondary" data-design-text-token="label-md">Curated Packages</span>
<h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mt-1" data-design-text-token="headline-lg">Three Distinct Culinary Experiences</h2>
<p class="font-body text-body-md text-light-on-surface-variant mt-2" data-design-text-token="body-md">Each package is thoughtfully tailored to your guest count, venue, and culinary preferences.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
<!-- Silver Package Preview -->
<div class="bg-light-surface-container-lowest border border-silver-mist rounded-md overflow-hidden flex flex-col justify-between shadow-sm">
<div>
<div class="relative aspect-[16/10] overflow-hidden">
<img loading="lazy" decoding="async" alt="Silver Package daytime celebration" class="w-full h-full object-cover" src="/images/image_6.webp"/>
<span class="absolute top-3 left-3 px-3 py-1 rounded bg-light-surface-container-lowest/95 font-label text-label-sm uppercase text-silver-slate">Understated Elegance</span>
</div>
<div class="p-7 flex flex-col gap-3">
<span class="font-label text-label-md uppercase text-silver-slate">Ivory &amp; Silver • Preliminary</span>
<h3 class="font-headline text-headline-md text-light-on-surface">Silver Package</h3>
<p class="font-body text-body-md text-light-on-surface-variant">Mocktail counter, Tangra Chilli Chicken, Paneer Shashlik, Live Fuchka &amp; Papri Chaat, Golbarir Kosha Mangsho, Fish Paturi, Zafrani Pulao &amp; Baked Mihidana Tart.</p>
</div>
</div>
<div class="px-7 pb-7 flex flex-col gap-2.5">
<a class="w-full inline-flex items-center justify-center px-5 py-2.5 rounded border border-silver-slate text-light-on-surface font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors duration-state-change" data-route="/silver-package" href="/silver-package">
                  Explore Silver
                </a>
</div>
</div>
<!-- Premium Package Preview -->
<div class="bg-light-secondary-container/45 border border-champagne-gold rounded-md overflow-hidden flex flex-col justify-between shadow-sm">
<div>
<div class="relative aspect-[16/10] overflow-hidden">
<img loading="lazy" decoding="async" alt="Premium Package champagne reception" class="w-full h-full object-cover" src="/images/image_7.webp"/>
<span class="absolute top-3 left-3 px-3 py-1 rounded bg-light-secondary text-light-on-secondary font-label text-label-sm uppercase">Champagne Luxury</span>
</div>
<div class="p-7 flex flex-col gap-3">
<span class="font-label text-label-md uppercase text-light-secondary">Warm Champagne • Second Place</span>
<h3 class="font-headline text-headline-md text-light-on-surface">Premium Package</h3>
<p class="font-body text-body-md text-light-on-surface-variant">Expanded mocktails, Panko Fried Fish, Golden Fried Prawns, 6-item Live Chaat, Live Momo Station, Mutton Galouti, Prawn Malaikari, Mutton Dum Biryani &amp; Kesaria Jalebi.</p>
</div>
</div>
<div class="px-7 pb-7 flex flex-col gap-2.5">
<a class="w-full inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change" data-route="/premium-package" href="/premium-package">
                  Explore Premium
                </a>
</div>
</div>
<!-- Platinum Package Preview -->
<div class="bg-light-primary text-light-on-primary rounded-md overflow-hidden flex flex-col justify-between border border-champagne-gold shadow-md">
<div>
<div class="relative aspect-[16/10] overflow-hidden">
<img loading="lazy" decoding="async" alt="Platinum Package royal grandeur banquet" class="w-full h-full object-cover" src="/images/image_8.webp"/>
<span class="absolute top-3 left-3 px-3 py-1 rounded bg-light-surface-container-lowest/95 border border-champagne-gold font-label text-label-sm uppercase text-light-primary">Royal Grandeur</span>
</div>
<div class="p-7 flex flex-col gap-3">
<span class="font-label text-label-md uppercase text-champagne-gold">Signature Luxury • Speciality</span>
<h3 class="font-headline text-headline-md text-light-on-primary">Platinum Package</h3>
<p class="font-body text-body-md text-light-on-primary-container">Fresh Fruit Juice bar, Charcoal Grill kebabs, 9+ Live Theatres (Lucknowi, Haleem, Khow Suey, Mini Pizza, Momo), Awadhi Biryani, Stone Ice Cream &amp; Daulat Ka Chhat.</p>
</div>
</div>
<div class="px-7 pb-7 flex flex-col gap-2.5">
<a class="w-full inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change" data-route="/platinum-package" href="/platinum-package">
                  Explore Platinum
                </a>
</div>
</div>
</div>
</div>
</section>
<!-- 5. Signature Food & Live Stations -->
<section class="py-16 md:py-20 bg-light-surface-container-low border-y border-light-outline-variant">
<div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
<div class="grid grid-cols-2 gap-4">
<img loading="lazy" decoding="async" alt="Authentic Bengali culinary spread" class="w-full h-64 object-cover rounded-md" src="/images/image_9.webp"/>
<img loading="lazy" decoding="async" alt="Live tandoor culinary theatre" class="w-full h-64 object-cover rounded-md mt-6" src="/images/image_2.webp"/>
</div>
<div class="flex flex-col gap-5">
<span class="font-label text-label-md uppercase text-light-secondary">Culinary Craft</span>
<h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Signature Menus &amp; Live Food Stations
            </h2>
<p class="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Every dish is prepared fresh with heritage spices and seasonal ingredients. From slow-cooked dum biryanis and Sharbobiswase Bangaliana delicacies to live charcoal tandoors and artisanal chaat bars, our chefs bring culinary theatre to your celebration.
            </p>
<div class="flex flex-wrap gap-3 pt-2">
<a class="px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors" data-route="/menus" href="/menus">Explore Menus</a>
<a class="px-6 py-3 rounded border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors" data-route="/live-food-stations" href="/live-food-stations">Live Food Stations</a>
</div>
</div>
</div>
</section>
<!-- 6. Small Gallery Preview & Official Video Showcase -->
<section class="py-16 md:py-20 bg-light-surface">
<div class="max-w-7xl mx-auto px-6">
<div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
<div>
<span class="font-label text-label-md uppercase text-light-secondary">Visual Showcase</span>
<h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mt-1">Moments in Presentation</h2>
</div>
<a class="font-label text-label-lg text-light-primary hover:underline" data-route="/gallery" href="/gallery">Open Full Gallery</a>
</div>
<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
<img loading="lazy" decoding="async" alt="Sample banquet presentation" class="w-full aspect-[4/3] object-cover rounded-md cursor-pointer hover:opacity-90 transition-opacity" data-lightbox-caption="Sample Banquet Styling — Taste Buds event gallery" data-lightbox src="/images/image_8.webp"/>
<img loading="lazy" decoding="async" alt="Sample live chaat station" class="w-full aspect-[4/3] object-cover rounded-md cursor-pointer hover:opacity-90 transition-opacity" data-lightbox-caption="Sample Live Counter — Taste Buds event gallery" data-lightbox src="/images/image_4.webp"/>
<img loading="lazy" decoding="async" alt="Sample salad and soup parlour" class="w-full aspect-[4/3] object-cover rounded-md cursor-pointer hover:opacity-90 transition-opacity" data-lightbox-caption="Sample Salad &amp; Soup Parlour — Taste Buds event gallery" data-lightbox src="/images/image_10.webp"/>
<img loading="lazy" decoding="async" alt="Sample dessert display" class="w-full aspect-[4/3] object-cover rounded-md cursor-pointer hover:opacity-90 transition-opacity" data-lightbox-caption="Sample Dessert Bar — Taste Buds event gallery" data-lightbox src="/images/image_11.webp"/>
</div>
</div>
</section>
<!-- Google reviews section omitted until genuine, approved reviews are supplied. -->
<!-- 8. Final Booking Call-to-Action -->
<section class="py-16 md:py-20 bg-light-primary text-light-on-primary">
<div class="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6">
<span class="font-label text-label-md uppercase text-champagne-gold">Begin Planning</span>
<h2 class="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
            Let Us Design Your Next Celebration
          </h2>
<p class="font-body text-body-lg text-light-on-primary-container max-w-2xl">
            Share your event date and guest count for a tailored quotation from our culinary team at Picnic Garden, Kolkata.
          </p>
<div class="flex flex-wrap items-center justify-center gap-4 pt-2">
<a class="px-7 py-3.5 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-secondary-container transition-colors" data-route="/book-your-event" href="/book-your-event">
              Book Your Event
            </a>
<a class="px-7 py-3.5 rounded border border-champagne-gold text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors" href="tel:+919831993523">
              Call +91 98319 93523
            </a>
</div>
</div>
</section>
</div>
<!-- ==================== DYNAMIC SUB-PAGE CONTAINER (Routes 2–17) ==================== -->
<div class="page-view" hidden="" id="subpage-container"></div>
</main>
<section id="google-reviews" class="py-16 md:py-20 bg-light-surface-container-low border-y border-light-outline-variant">
  <div class="max-w-7xl mx-auto px-6 text-center">
    <span class="font-label text-label-md uppercase text-light-secondary">Guest Experiences</span>
    <h2 class="font-display text-display-md-mobile md:text-display-md text-light-primary mt-2">Loved by Guests. Remembered for Every Detail.</h2>
    <p class="font-body text-body-lg text-light-on-surface-variant max-w-2xl mx-auto mt-4">Explore genuine customer feedback on our Google Business Profile.</p>
    <a href="https://www.google.com/search?q=Taste+buds+catering+services+5B+Tiljala+Road+Kolkata+reviews" target="_blank" rel="noopener noreferrer" class="inline-flex mt-7 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container">Read Google Reviews</a>
    <p class="font-body text-body-sm text-light-on-surface-variant mt-4">Individual review cards will be added after the verified review text is provided.</p>
  </div>
</section>
<footer class="bg-light-surface-container text-light-on-surface border-t border-light-outline-variant pt-14 pb-24">
<div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-light-outline-variant">
<div class="lg:col-span-5 flex flex-col gap-3">
<div class="flex items-center gap-3">
<img alt="Taste Buds Logo" class="h-12 w-auto object-contain" src="/images/taste-buds-logo.png"/>
<div class="flex flex-col leading-tight">
<span class="font-display text-headline-sm text-light-primary">Taste Buds</span>
<span class="font-label text-label-sm uppercase text-light-secondary">Catering by Design</span>
</div>
</div>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1 leading-relaxed">
          Creating memorable celebrations through exceptional food, thoughtful presentation, and personalised catering across Kolkata.
        </p>
<div class="flex flex-col gap-1.5 mt-2 font-body text-body-sm text-light-on-surface-variant">
<a class="inline-flex items-start gap-2 hover:text-light-primary transition-colors" href="https://www.google.com/maps/search/?api=1&amp;query=5B+Tiljala+Road+Kolkata+700046" rel="noopener" target="_blank">
<span aria-hidden="true" class="material-symbols-outlined text-title-md text-light-secondary shrink-0 mt-0.5">location_on</span>
<span>5B, Tiljala Road, Kolkata – 700046, India · <span class="underline">Get Directions</span></span>
</a>
<a class="inline-flex items-center gap-2 hover:text-light-primary transition-colors" href="mailto:enquiry.tastebuds@gmail.com">
<span aria-hidden="true" class="material-symbols-outlined text-title-md text-light-secondary shrink-0">mail</span>
<span>enquiry.tastebuds@gmail.com</span>
</a>
<div class="inline-flex items-center gap-2 tabular-nums flex-wrap">
<span aria-hidden="true" class="material-symbols-outlined text-title-md text-light-secondary shrink-0">call</span>
<a class="hover:text-light-primary transition-colors" href="tel:+919830078211">+91 98300 78211</a>
<span>•</span>
<a class="hover:text-light-primary transition-colors" href="tel:+919831993523">+91 98319 93523</a>
</div>
</div>
<!-- Official Social Media Links -->
<div class="flex items-center gap-3 pt-2">
<a aria-label="Taste Buds on Instagram" class="w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-primary hover:border-champagne-gold hover:bg-light-primary hover:text-light-on-primary transition-colors" href="https://www.instagram.com/tastebudscateringkolkata/" rel="noopener" target="_blank" title="Taste Buds on Instagram">
<svg aria-hidden="true" class="w-4 h-4 fill-current" viewbox="0 0 24 24"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.65 1.55a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z"></path></svg>
</a>
<a aria-label="Taste Buds on Facebook" class="w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-primary hover:border-champagne-gold hover:bg-light-primary hover:text-light-on-primary transition-colors" href="https://www.facebook.com/tastebudscateringkolkata" rel="noopener" target="_blank" title="Taste Buds on Facebook">
<svg aria-hidden="true" class="w-4 h-4 fill-current" viewbox="0 0 24 24"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V4.96c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.91 1.42-3.91 4.02V11H7.7v3h2.65v8h3.15Z"></path></svg>
</a>
<a aria-label="Taste Buds on YouTube" class="w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-primary hover:border-champagne-gold hover:bg-light-primary hover:text-light-on-primary transition-colors" href="https://www.youtube.com/watch?v=pr8E8tGlZhA" rel="noopener" target="_blank" title="YouTube — Official Taste Buds Film">
<svg aria-hidden="true" class="w-4 h-4 fill-current" viewbox="0 0 24 24"><path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15.1V8.9l5.2 3.1L10 15.1Z"></path></svg>
</a>
</div>
</div>
<div class="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6">
<span class="font-headline text-headline-sm text-light-primary block mb-3">Quick Event Enquiry</span>
<form class="grid grid-cols-1 sm:grid-cols-2 gap-3" id="footer-enquiry-form">
<input aria-label="Full Name" class="px-3 py-2 text-body-sm rounded border border-light-outline-variant bg-light-surface focus:outline-none focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary" name="name" placeholder="Full Name" required="" type="text"/>
<input aria-label="Phone Number" class="px-3 py-2 text-body-sm rounded border border-light-outline-variant bg-light-surface focus:outline-none focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary" name="phone" placeholder="Phone Number" required="" type="tel"/>
<input aria-label="Email Address" class="px-3 py-2 text-body-sm rounded border border-light-outline-variant bg-light-surface focus:outline-none focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary" name="email" placeholder="Email Address" required="" type="email"/>
<select aria-label="Event Type" class="px-3 py-2 text-body-sm rounded border border-light-outline-variant bg-light-surface focus:outline-none focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary" name="eventType" required="">
<option value="">Event Type</option>
<option>Wedding Catering</option>
<option>Reception / Sangeet</option>
<option>Social Event</option>
<option>Corporate Catering</option>
<option>Anniversary / Birthday</option>
</select>
<input aria-label="Message" class="sm:col-span-2 px-3 py-2 text-body-sm rounded border border-light-outline-variant bg-light-surface focus:outline-none focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary" maxlength="1000" name="notes" placeholder="Message / Event Date &amp; Guests" type="text"/>
<button class="sm:col-span-2 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors" type="submit">
            Submit Enquiry
          </button>
<p class="sm:col-span-2 font-body text-body-sm text-light-tertiary font-bold" hidden="" id="footer-enquiry-confirm">
            Your enquiry status will appear here.
          </p>
</form>
</div>
</div>
<!-- Single Horizontal Footer Navigation Line -->
<nav aria-label="Footer Navigation" class="max-w-7xl mx-auto px-6 py-5 border-b border-light-outline-variant flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-body-sm">
<a class="text-light-on-surface-variant hover:text-light-primary transition-colors" data-route="/" href="/">Home</a>
<span aria-hidden="true" class="text-light-outline-variant">|</span>
<a class="text-light-on-surface-variant hover:text-light-primary transition-colors" data-route="/about-us" href="/about-us">About Us</a>
<span aria-hidden="true" class="text-light-outline-variant">|</span>
<a class="text-light-on-surface-variant hover:text-light-primary transition-colors" data-route="/services" href="/services">Services</a>
<span aria-hidden="true" class="text-light-outline-variant">|</span>
<a class="text-light-on-surface-variant hover:text-light-primary transition-colors" data-route="/packages" href="/packages">Packages</a>
<span aria-hidden="true" class="text-light-outline-variant">|</span>
<a class="text-light-on-surface-variant hover:text-light-primary transition-colors" data-route="/menus" href="/menus">Menus</a>
<span aria-hidden="true" class="text-light-outline-variant">|</span>
<a class="text-light-on-surface-variant hover:text-light-primary transition-colors" data-route="/gallery" href="/gallery">Gallery</a>
<span aria-hidden="true" class="text-light-outline-variant">|</span>
<a class="text-light-on-surface-variant hover:text-light-primary transition-colors" data-route="/journal" href="/journal">Journal</a>
<span aria-hidden="true" class="text-light-outline-variant">|</span>
<a class="text-light-on-surface-variant hover:text-light-primary transition-colors" data-route="/contact-us" href="/contact-us">Contact Us</a>
</nav>
<div class="max-w-7xl mx-auto px-6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-body-sm text-light-on-surface-variant">
<span>© 2026 Taste Buds — Catering by Design, Kolkata. All rights reserved.</span>
<div class="flex flex-wrap items-center gap-5">
<a class="hover:text-light-primary" data-route="/privacy-policy" href="/privacy-policy">Privacy Policy</a>
<a class="hover:text-light-primary" data-route="/terms-and-conditions" href="/terms-and-conditions">Terms &amp; Conditions</a>
<a class="hover:text-light-primary" href="https://tastebuds.co.in/" rel="noopener" target="_blank">tastebuds.co.in</a>
</div>
</div>
</footer>
<div class="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
<!-- Expandable Help & Contact Panel -->
<div class="w-80 max-w-[calc(100vw-2rem)] bg-light-surface-container-lowest border border-champagne-gold/70 rounded-lg shadow-xl overflow-hidden" hidden="" id="quick-help-panel">
<div class="bg-light-primary text-light-on-primary px-4 py-3 flex items-center justify-between" style="background:#410312;color:#FFFFFF;display:flex;align-items:center;justify-content:space-between;padding:12px 16px;">
<div>
<p class="font-title text-title-md">Taste Buds Chat</p>
<p class="font-body text-body-sm text-light-on-primary-container">Your catering assistant</p>
</div>
<button aria-label="Close chatbot" id="close-help-btn" style="width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;font-size:26px;line-height:1;color:#FFFFFF;background:#5E1926;border:2px solid #C5A059;border-radius:50%;cursor:pointer;font-family:Arial,sans-serif;font-weight:bold;flex-shrink:0;" title="Close chat" type="button">×</button>
</div>
<!-- Direct Contact Channels -->
<div class="p-3 bg-light-surface-container-low border-b border-light-outline-variant grid grid-cols-1 gap-2">
<a class="flex items-center gap-2.5 px-3 py-2 rounded bg-light-tertiary text-light-on-tertiary font-label text-label-md hover:opacity-95 transition-opacity" href="https://wa.me/919830078211" rel="noopener" target="_blank">
<svg aria-hidden="true" class="w-4 h-4 fill-current shrink-0" viewbox="0 0 24 24"><path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.05L2 22l5.1-1.53A9.93 9.93 0 1 0 12.04 2Zm5.78 14.08c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.35-5.14-4.55-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.05-2.52.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.26.62.88 2.15.96 2.31.08.16.13.34.03.55-.1.2-.15.34-.3.52-.15.18-.32.4-.45.54-.15.15-.31.32-.13.63.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.31.15.49.13.67-.08.18-.21.77-.9.98-1.2.21-.31.41-.26.69-.15.28.1 1.79.84 2.1 1 .3.15.51.23.58.36.08.13.08.76-.16 1.44Z"></path></svg>
<span>WhatsApp: +91 98300 78211</span>
</a>
<div class="grid grid-cols-2 gap-2">
<a class="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm text-light-primary hover:border-light-primary transition-colors tabular-nums" href="tel:+919830078211">
<span aria-hidden="true" class="material-symbols-outlined text-title-md">call</span>
<span>+91 98300 78211</span>
</a>
<a class="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm text-light-primary hover:border-light-primary transition-colors tabular-nums" href="tel:+919831993523">
<span aria-hidden="true" class="material-symbols-outlined text-title-md">call</span>
<span>+91 98319 93523</span>
</a>
</div>
<a class="flex items-center gap-2 px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors" href="mailto:enquiry.tastebuds@gmail.com">
<span aria-hidden="true" class="material-symbols-outlined text-title-md text-light-secondary shrink-0">mail</span>
<span class="truncate">enquiry.tastebuds@gmail.com</span>
</a>
</div>
<div class="p-3.5 h-40 overflow-y-auto flex flex-col gap-2 bg-light-surface" id="help-messages">
<div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-2.5 font-body text-body-sm text-light-on-surface">
          Hello! Welcome to Taste Buds. I can help you explore our packages, food choices, event services, and menu. Choose a topic below or contact our catering team directly.
        </div>
</div>
<div class="p-3 bg-light-surface-container-low border-t border-light-outline-variant flex flex-wrap gap-1.5">
<button class="help-q px-2.5 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary" data-reply="We offer Silver, Premium, and Platinum catering packages. Each experience can be discussed according to your event, guest count, menu preferences, and service requirements." type="button">Explore Packages</button>
<button class="help-q px-2.5 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary" data-reply="Our menu includes vegetarian and non-vegetarian choices, Bengali favourites, Indian and Mughlai dishes, snacks, main courses, desserts, and live food stations." type="button">Food Options</button>
<button class="help-q px-2.5 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary" data-reply="For event availability, custom menus, service details, or a quotation, please call our catering team at +91 98300 78211 or +91 98319 93523." type="button">Talk to Catering Team</button>
</div>
<form class="p-3 flex gap-2 border-t border-light-outline-variant bg-light-surface-container-low" id="chatbot-form">
<label class="sr-only" for="chatbot-input">Ask Taste Buds a question</label>
<input class="min-w-0 flex-1 rounded border-light-outline-variant bg-light-surface-container-lowest text-sm" id="chatbot-input" maxlength="240" placeholder="Ask about menus, packages or events..." type="text"/>
<button aria-label="Send message" class="px-3 rounded bg-light-primary text-light-on-primary" type="submit"><span aria-hidden="true" class="material-symbols-outlined">send</span></button>
</form>
</div>
<div class="flex items-center gap-2.5">
<button aria-label="Open Taste Buds chatbot" class="inline-flex items-center gap-2 px-4 py-2.5 sm:py-3 rounded-full bg-light-surface-container-lowest border border-champagne-gold/80 text-light-primary shadow-lg font-label text-label-md hover:-translate-y-0.5 hover:border-light-primary transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" id="toggle-help-btn" type="button">
<span aria-hidden="true" class="material-symbols-outlined text-title-md">support_agent</span>
<span>Chat with us</span>
</button>
<a aria-label="Chat on WhatsApp (+91 98300 78211)" class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-tertiary text-light-on-tertiary shadow-lg hover:scale-105 transition-transform duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" href="https://wa.me/919830078211" rel="noopener" target="_blank" title="WhatsApp: +91 98300 78211">
<svg aria-hidden="true" class="w-6 h-6 fill-current" viewbox="0 0 24 24"><path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.05L2 22l5.1-1.53A9.93 9.93 0 1 0 12.04 2Zm5.78 14.08c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.35-5.14-4.55-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.05-2.52.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.26.62.88 2.15.96 2.31.08.16.13.34.03.55-.1.2-.15.34-.3.52-.15.18-.32.4-.45.54-.15.15-.31.32-.13.63.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.31.15.49.13.67-.08.18-.21.77-.9.98-1.2.21-.31.41-.26.69-.15.28.1 1.79.84 2.1 1 .3.15.51.23.58.36.08.13.08.76-.16 1.44Z"></path></svg>
</a>
</div>
</div>
<div class="fixed inset-0 z-50 bg-light-scrim/80 flex items-center justify-center p-6" hidden="" id="lightbox-modal">
<div class="relative max-w-4xl w-full bg-light-surface-container-lowest rounded-md overflow-hidden shadow-2xl">
<button aria-label="Close lightbox" class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface flex items-center justify-center shadow" id="lightbox-close" type="button">
<span class="material-symbols-outlined">close</span>
</button>
<img alt="" class="w-full max-h-[768px] object-cover" id="lightbox-img" src=""/>
<div class="p-4 border-t border-light-outline-variant">
<p class="font-body text-body-md text-light-on-surface" id="lightbox-caption"></p>
</div>
</div>
</div>
  
<div aria-labelledby="auth-modal-title" aria-modal="true" class="fixed inset-0 z-50 bg-light-scrim/60 flex items-center justify-center p-4" hidden="" id="auth-modal" role="dialog">
<div class="w-full max-w-md bg-light-surface-container-lowest border border-champagne-gold/80 rounded-lg shadow-2xl overflow-hidden">
<div class="bg-light-primary text-light-on-primary px-6 py-4 flex items-center justify-between">
<div>
<span class="font-label text-label-sm uppercase text-champagne-gold">Taste Buds Account</span>
<h2 class="font-display text-headline-sm text-light-on-primary" id="auth-modal-title">Welcome to Taste Buds</h2>
</div>
<button aria-label="Close popup" class="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-primary-container transition-colors" id="auth-close-btn" type="button">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<div class="p-6 flex flex-col gap-4">
<div class="grid grid-cols-2 gap-2 p-1 rounded bg-light-surface-container-low border border-light-outline-variant">
<button class="py-2 rounded font-label text-label-md bg-light-primary text-light-on-primary transition-colors" id="auth-tab-login" type="button">Login</button>
<button class="py-2 rounded font-label text-label-md text-light-on-surface transition-colors" id="auth-tab-register" type="button">Register</button>
</div>
<p class="p-3 rounded bg-light-primary-container text-light-on-primary-container font-body text-body-sm" hidden="" id="auth-msg"></p>
<form class="flex flex-col gap-3" id="auth-login-form">
<label class="flex flex-col gap-1">
<span class="font-label text-label-sm text-light-on-surface">Email or Phone</span>
<input class="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm" id="login-identifier" placeholder="you@example.com or +91 98300 00000" required="" type="text"/>
</label>
<label class="flex flex-col gap-1">
<span class="font-label text-label-sm text-light-on-surface">Password</span>
<input class="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm" id="login-password" placeholder="Enter your password" required="" type="password"/>
</label>
<button class="mt-1 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors" type="submit">Login</button>
</form>
<form class="flex flex-col gap-3" hidden="" id="auth-register-form">
<label class="flex flex-col gap-1">
<span class="font-label text-label-sm text-light-on-surface">Full Name</span>
<input class="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm" id="reg-name" placeholder="Your full name" required="" type="text"/>
</label>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
<label class="flex flex-col gap-1">
<span class="font-label text-label-sm text-light-on-surface">Email</span>
<input class="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm" id="reg-email" placeholder="you@example.com" required="" type="email"/>
</label>
<label class="flex flex-col gap-1">
<span class="font-label text-label-sm text-light-on-surface">Phone</span>
<input class="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm" id="reg-phone" placeholder="+91 98300 00000" required="" type="tel"/>
</label>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
<label class="flex flex-col gap-1">
<span class="font-label text-label-sm text-light-on-surface">Password</span>
<input class="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm" id="reg-password" placeholder="Min 6 characters" required="" type="password"/>
</label>
<label class="flex flex-col gap-1">
<span class="font-label text-label-sm text-light-on-surface">Confirm Password</span>
<input class="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm" id="reg-confirm" placeholder="Re-enter password" required="" type="password"/>
</label>
</div>
<button class="mt-1 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors" type="submit">Create Account</button>
</form>
<button class="text-center font-body text-body-sm text-light-on-surface-variant hover:text-light-primary underline pt-1" id="auth-continue-guest" type="button">
          Continue browsing without an account
        </button>
</div>
</div>
</div>
`;

export default homeMarkup;
