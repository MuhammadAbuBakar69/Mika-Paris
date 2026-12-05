/**
 * MIKA PARIS • LUXURY SKINCARE
 * Complete Product Catalog, Responsive Alignment & Interactive State
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. Complete Product & Facial Kit Catalog (All 28 Studio Assets)
  // =========================================================================
  const CATEGORY_GROUPS = [
    {
      key: 'serums',
      title: 'Bio-Active Serums',
      subtitle: 'Targeted 30ml dropper concentrates for daily skin renewal',
      gridClass: 'products-grid--4col',
      mediaClass: 'media-portrait'
    },
    {
      key: 'cleansers',
      title: 'Face Wash & Gel Cleansers',
      subtitle: 'pH-balanced purifying washes & crystal exfoliating cleansers',
      gridClass: 'products-grid--3col',
      mediaClass: ''
    },
    {
      key: 'treatments',
      title: 'Masks, Scrubs & Massage Creams',
      subtitle: 'Botanical polishes, soothing massage creams & kojic enzyme masks',
      gridClass: 'products-grid--3col',
      mediaClass: ''
    },
    {
      key: 'bodycare',
      title: 'Body Care & SPF 30 Hydration',
      subtitle: 'Daily sun-shielding lotions, cooling body gel & sulfate-free AHA wash',
      gridClass: 'products-grid--3col',
      mediaClass: ''
    }
  ];

  const PRODUCTS = {
    // --- SERUMS (8) ---
    s1: {
      id: 's1',
      name: 'Vitamin C 10% Serum',
      shortSub: '10% Hydrating Water-Based',
      badge: '10% Vit C',
      price: 38.0,
      size: '30ml / 1.0 fl.oz',
      category: 'serums',
      rating: '4.9',
      reviews: 412,
      image: 'img/35087.png',
      bg: '#F4C9A9',
      benefits: 'Brightens dull tone, boosts radiance & protects with water-based hydration',
      skinType: 'All skin types • Daily morning glow',
      description: 'Mika Paris 10% Vitamin C Hydrating Water-Based Serum delivers stabilized antioxidant brightness in a featherlight, non-sticky drop that absorbs instantly.'
    },
    s2: {
      id: 's2',
      name: 'Glycolic Acid 5% Serum',
      shortSub: '5% AHA Skin Renewal',
      badge: '5% AHA',
      price: 36.0,
      size: '30ml / 1.0 fl.oz',
      category: 'serums',
      rating: '4.8',
      reviews: 284,
      image: 'img/35091.png',
      bg: '#E8D8C6',
      benefits: 'Resurfaces rough texture, refines pores & lifts dull surface cells',
      skinType: 'Normal, combination & uneven texture',
      description: 'Formulated with 5% Glycolic AHA to gently accelerate cellular turnover, smooth uneven texture, and restore luminous clarity without harshness.'
    },
    s3: {
      id: 's3',
      name: 'Glutathione 3% Serum',
      shortSub: '3% Radiance Antioxidant',
      badge: '3% Glutathione',
      price: 42.0,
      size: '30ml / 1.0 fl.oz',
      category: 'serums',
      rating: '5.0',
      reviews: 365,
      image: 'img/35093.png',
      bg: '#E1CBB6',
      benefits: 'Master antioxidant luminosity, combats oxidative stress & revives clarity',
      skinType: 'Dull, fatigued or hyperpigmented skin',
      description: 'Concentrated 3% Glutathione serum engineered for radiance-boosting antioxidant care, visibly brightening tired complexions and restoring suppleness.'
    },
    s4: {
      id: 's4',
      name: 'Salicylic Acid 2% Serum',
      shortSub: '2% Deep Pore Exfoliation',
      badge: '2% BHA',
      price: 34.0,
      size: '30ml / 1.0 fl.oz',
      category: 'serums',
      rating: '4.9',
      reviews: 319,
      image: 'img/35098.png',
      bg: '#DCE8C4',
      benefits: 'Unclogs deep pores, calms blemishes & balances excess sebum',
      skinType: 'Oily, acne-prone & congested skin',
      description: 'Oil-soluble 2% Salicylic Acid penetrates deep within congested pores to dissolve buildup, calm active breakouts, and promote a clearer finish.'
    },
    s5: {
      id: 's5',
      name: 'Alpha Arbutin 1% Serum',
      shortSub: '1% Tone & Brightness',
      badge: '1% Arbutin',
      price: 40.0,
      size: '30ml / 1.0 fl.oz',
      category: 'serums',
      rating: '4.9',
      reviews: 247,
      image: 'img/35352.png',
      bg: '#CC9D9A',
      benefits: 'Evens complexion, softens dark marks & fights visible dullness',
      skinType: 'Uneven tone & post-blemish marks',
      description: 'Purified 1% Alpha Arbutin targets stubborn uneven pigmentation while keeping the moisture barrier calm, soft, and balanced.'
    },
    s6: {
      id: 's6',
      name: 'Hyaluronic 2% Serum',
      shortSub: '2% Deep Hydration',
      badge: '2% HA',
      price: 36.0,
      size: '30ml / 1.0 fl.oz',
      category: 'serums',
      rating: '4.9',
      reviews: 430,
      image: 'img/35381.png',
      bg: '#E5D9CC',
      benefits: 'Multi-depth moisture binding, plumps fine lines & relieves tightness',
      skinType: 'All skin types including sensitive & dehydrated',
      description: '2% Pure Hyaluronic Acid hydrating formula draws lasting moisture into skin layers for a bouncy, dewy finish all day.'
    },
    s7: {
      id: 's7',
      name: 'Niacinamide 5% Serum',
      shortSub: '5% Brightening & Oil Control',
      badge: '5% Vit B3',
      price: 34.0,
      size: '30ml / 1.0 fl.oz',
      category: 'serums',
      rating: '4.8',
      reviews: 392,
      image: 'img/35382.png',
      bg: '#C9E5E2',
      benefits: 'Refines pore appearance, regulates shine & reinforces barrier lipids',
      skinType: 'Combination, oily & sensitive skin',
      description: 'Balanced 5% Niacinamide strengthens skin resilience while visibly minimizing enlarged pores and balancing T-zone oil.'
    },
    s8: {
      id: 's8',
      name: 'Kojic Acid 2% Serum',
      shortSub: '2% Spot Correction',
      badge: '2% Kojic',
      price: 39.0,
      size: '30ml / 1.0 fl.oz',
      category: 'serums',
      rating: '4.9',
      reviews: 276,
      image: 'img/35384.png',
      bg: '#C89D9F',
      benefits: 'Advanced dark spot correction, clarifies uneven patches & illuminates',
      skinType: 'Pigmentation & sun-spot concerns',
      description: '2% Kojic Acid Advanced Spot Correction Serum selectively targets localized discoloration for a smoother, more uniform complexion.'
    },

    // --- FACE WASH & CLEANSERS (6) ---
    c1: {
      id: 'c1',
      name: 'Glycolic Acid 5% Face Wash',
      shortSub: '5% AHA Skin Renewal Wash',
      badge: '5% AHA Wash',
      price: 28.0,
      size: '150ml / 5.0 fl.oz',
      category: 'cleansers',
      rating: '4.8',
      reviews: 194,
      image: 'img/35081.png',
      bg: '#FCF6F0',
      benefits: 'Gently exfoliates dead cells, supports even skin tone & refines texture',
      skinType: 'Dull & textured skin',
      description: 'Daily 5% Glycolic Acid exfoliating gel face wash removes dulling surface buildup while keeping skin soft and radiant.'
    },
    c2: {
      id: 'c2',
      name: 'Vitamin C 10% Face Wash',
      shortSub: '10% pH-Stable Radiance Wash',
      badge: '10% Vit C',
      price: 28.0,
      size: '150ml / 5.0 fl.oz',
      category: 'cleansers',
      rating: '4.9',
      reviews: 268,
      image: 'img/35082.png',
      bg: '#FCF5EE',
      benefits: 'Brightens & revives complexion, helps fade spots & delivers antioxidant defense',
      skinType: 'All skin types • Morning cleanse',
      description: '10% pH-stabilized Vitamin C face wash energizes morning cleansing, lifting daily grime while boosting natural glow.'
    },
    c3: {
      id: 'c3',
      name: 'Salicylic Acid 2% Face Wash',
      shortSub: '2% Deep Pore Acne Wash',
      badge: '2% BHA Wash',
      price: 28.0,
      size: '150ml / 5.0 fl.oz',
      category: 'cleansers',
      rating: '4.9',
      reviews: 312,
      image: 'img/35083.png',
      bg: '#E1E4DC',
      benefits: 'Fights acne & pimples, reduces blackheads & controls excess oil',
      skinType: 'Blemish-prone & oily skin',
      description: 'Deep-pore purifying 2% Salicylic Acid cleanser sweeps away excess sebum and impurities without leaving skin tight.'
    },
    c4: {
      id: 'c4',
      name: 'Glutathione 3% Face Wash',
      shortSub: '3% Radiance Hydrating Wash',
      badge: '3% Radiance',
      price: 30.0,
      size: '150ml / 5.0 fl.oz',
      category: 'cleansers',
      rating: '4.9',
      reviews: 230,
      image: 'img/35084.png',
      bg: '#FCEFEE',
      benefits: 'Brightens skin, removes dirt & oil while leaving a hydrated fresh glow',
      skinType: 'All skin types • Daily radiance',
      description: '3% Glutathione antioxidant facial wash cleanses impurities effortlessly while preserving hydration for a luminous dewy finish.'
    },
    c5: {
      id: 'c5',
      name: 'Diamond Crystal Cleanser',
      shortSub: 'With Blueberry Extract',
      badge: 'Blueberry',
      price: 32.0,
      size: '200g / 7.0 oz',
      category: 'cleansers',
      rating: '4.8',
      reviews: 175,
      image: 'img/35361.png',
      bg: '#EAC8AF',
      benefits: 'Removes pollutants, unclogs pores & prepares skin for treatment steps',
      skinType: 'All skin types • Prep cleanse',
      description: 'Antioxidant blueberry extract crystal cleanser lifts urban pollutants and unclogs pores for a visibly clearer canvas.'
    },
    c6: {
      id: 'c6',
      name: 'Special Gel Cleanser',
      shortSub: 'Deep Pore & Pollutant Removal',
      badge: '100ml Pro',
      price: 26.0,
      size: '100ml / 3.4 fl.oz',
      category: 'cleansers',
      rating: '4.8',
      reviews: 162,
      image: 'img/35654.png',
      bg: '#F3E8D8',
      benefits: 'Dissolves pollutants, decongests pores & leaves skin flawlessly balanced',
      skinType: 'Normal to combination skin',
      description: 'Refreshing salon-grade gel cleanser crafted to remove everyday impurities and prep skin seamlessly for serums or masks.'
    },

    // --- MASKS, SCRUBS & MASSAGE CREAMS (6) ---
    t1: {
      id: 't1',
      name: 'Cooling Massage Cream',
      shortSub: 'With Niacinamide & Mint',
      badge: 'Mint + B3',
      price: 34.0,
      size: '200g / 7.0 oz',
      category: 'treatments',
      rating: '4.9',
      reviews: 186,
      image: 'img/35379.png',
      bg: '#C7DFEA',
      benefits: 'Fights free radicals, cools & hydrates while supporting healthy cell renewal',
      skinType: 'All skin types • Spa massage',
      description: 'Botanical Mint and Niacinamide massage cream cools on contact, replenishes hydration, and encourages vibrant cellular turnover.'
    },
    t2: {
      id: 't2',
      name: 'Sweet Guava Scrub',
      shortSub: 'Glossy Dewy Exfoliator',
      badge: 'Sweet Guava',
      price: 32.0,
      size: '200g / 7.0 oz',
      category: 'treatments',
      rating: '4.9',
      reviews: 214,
      image: 'img/35358.png',
      bg: '#D3E8C6',
      benefits: 'Removes dead skin cells, softens rough patches & imparts a glossy dewy look',
      skinType: 'Normal, dry & dull skin',
      description: 'Rich guava-infused exfoliating scrub gently polishes away dead skin cells and draws out impurities for a silky, radiant finish.'
    },
    t3: {
      id: 't3',
      name: 'Enzyme Mask With Kojic Acid',
      shortSub: 'Elasticity & Soothing Care',
      badge: 'Kojic Mask',
      price: 36.0,
      size: '200g / 7.0 oz',
      category: 'treatments',
      rating: '5.0',
      reviews: 251,
      image: 'img/35359.png',
      bg: '#E1BFBF',
      benefits: 'Restores moisture, improves skin elasticity & provides soothing relaxation',
      skinType: 'All skin types • Brightening ritual',
      description: 'Kojic Acid enzyme treatment mask intensely hydrates, boosts elasticity, and brings calm luminosity after exfoliation.'
    },
    t4: {
      id: 't4',
      name: 'Skin Smooth Massage Cream',
      shortSub: 'Antioxidant Cell Renewal',
      badge: 'Cell Renewal',
      price: 34.0,
      size: '200g / 7.0 oz',
      category: 'treatments',
      rating: '4.8',
      reviews: 158,
      image: 'img/35651.png',
      bg: '#F3E3D2',
      benefits: 'Defends against free radicals, heals moisture barrier & softens skin',
      skinType: 'Dry, normal & mature skin',
      description: 'Velvety salon-grade massage cream engineered to nourish deeply, cushion facial massage, and encourage healthy cell turnover.'
    },
    t5: {
      id: 't5',
      name: 'Skin Prep Scrub',
      shortSub: 'Smoothing & Pore Refining',
      badge: 'Prep Scrub',
      price: 30.0,
      size: '200g / 7.0 oz',
      category: 'treatments',
      rating: '4.8',
      reviews: 171,
      image: 'img/35652.png',
      bg: '#F7EDDF',
      benefits: 'Hydrates while polishing dead cells, draws out impurities & softens texture',
      skinType: 'All skin types',
      description: 'Balanced exfoliating prep scrub leaves skin glass-smooth, dewy, and primed to absorb restorative masks and serums.'
    },
    t6: {
      id: 't6',
      name: 'Multivitamin Power Mask',
      shortSub: 'Restorative Elasticity Mask',
      badge: 'Multivitamin',
      price: 35.0,
      size: '200g / 7.0 oz',
      category: 'treatments',
      rating: '4.9',
      reviews: 203,
      image: 'img/35653.png',
      bg: '#F5ECDE',
      benefits: 'Restores moisture balance, firms elasticity & calms stressed skin',
      skinType: 'All skin types • Weekly mask',
      description: 'Vitamin-rich nourishing facial mask restores vitality and deep comfort while leaving skin noticeably bouncy and calm.'
    },

    // --- BODY CARE & SPF 30 HYDRATION (6) ---
    b1: {
      id: 'b1',
      name: 'Glycerine Face & Body Lotion',
      shortSub: 'SPF 30 • Long-Lasting Smoothness',
      badge: 'SPF 30',
      price: 36.0,
      size: '250ml / 8.45 fl.oz',
      category: 'bodycare',
      rating: '4.9',
      reviews: 328,
      image: 'img/35079.png',
      bg: '#E2D5CB',
      benefits: 'Replenishes moisture, relieves dryness & shields daily with broad SPF 30',
      skinType: 'Dry to very dry skin',
      description: 'Lightweight, fast-absorbing SPF 30 glycerine lotion locks in lasting smoothness and protects both face and body against daily UV exposure.'
    },
    b2: {
      id: 'b2',
      name: 'Deep Nourishment Lotion',
      shortSub: 'SPF 30 • Non-Greasy Daily Moisture',
      badge: 'SPF 30',
      price: 36.0,
      size: '250ml / 8.45 fl.oz',
      category: 'bodycare',
      rating: '4.9',
      reviews: 289,
      image: 'img/35080.png',
      bg: '#E2EBF7',
      benefits: 'Deeply hydrates rough skin, maintains natural barrier & protects with SPF 30',
      skinType: 'All skin types • Non-greasy',
      description: 'Non-greasy SPF 30 Face & Body Moisturizing Lotion delivers intensive hydration that leaves skin smooth, supple, and shield-protected.'
    },
    b3: {
      id: 'b3',
      name: 'Deep Nourishment Cream',
      shortSub: 'SPF 30 • Whipped Barrier Jar',
      badge: 'SPF 30 Jar',
      price: 32.0,
      size: '150g / 5.3 oz',
      category: 'bodycare',
      rating: '4.8',
      reviews: 197,
      image: 'img/35357.png',
      bg: '#D1E4F3',
      benefits: 'Long-lasting non-greasy hydration with everyday SPF 30 defense',
      skinType: 'Normal to dry skin',
      description: 'Rich yet breathable SPF 30 Face and Body Moisturizing Cream melts effortlessly into skin for lasting comfort and healthy softness.'
    },
    b4: {
      id: 'b4',
      name: 'Hydrated Skin Polisher',
      shortSub: 'Calming Brightening Polisher',
      badge: 'Skin Polisher',
      price: 34.0,
      size: '200g / 7.0 oz',
      category: 'bodycare',
      rating: '4.9',
      reviews: 184,
      image: 'img/35666.png',
      bg: '#F6E8D7',
      benefits: 'Brightens complexion, calms skin, helps reduce pigmentation & dullness',
      skinType: 'All skin types • Face & body polish',
      description: 'Soothing skin polisher brightens dull areas and helps minimize visible uneven pigmentation while preserving calm hydration.'
    },
    b5: {
      id: 'b5',
      name: 'Daily Moisturize Body Gel',
      shortSub: 'Instant Cooling Non-Sticky Gel',
      badge: 'Cooling Gel',
      price: 29.0,
      size: '200ml / 6.8 fl.oz',
      category: 'bodycare',
      rating: '4.8',
      reviews: 210,
      image: 'img/35667.png',
      bg: 'linear-gradient(90deg, #F0DCC8 0%, #FAE9D7 50%, #F2DEC8 100%)',
      mediaClass: 'media-feathered',
      benefits: 'Instant moisture burst, lightweight cooling feel & non-sticky absorption',
      skinType: 'All skin types • Daily body hydration',
      description: 'Refreshing violet-tinted botanical body gel cools on contact and delivers deep, weightless moisture with a clean non-sticky finish.'
    },
    b6: {
      id: 'b6',
      name: 'Glycolic Acid 5% Body Wash',
      shortSub: '5% AHA • 0% Sulfate-Free',
      badge: '0% Sulfate',
      price: 31.0,
      size: '250ml / 8.45 fl.oz',
      category: 'bodycare',
      rating: '4.9',
      reviews: 243,
      image: 'img/35671.png',
      bg: '#F5E4CA',
      benefits: 'Removes dead skin cells, smooths rough bumps & brightens overall body tone',
      skinType: 'All skin types • Rough or dull body skin',
      description: 'Sulfate-free 5% Glycolic AHA Body Wash gently renews body texture, clarifies uneven areas, and leaves skin noticeably soft and glowing.'
    },

    // --- SIGNATURE FACIAL KITS (2) ---
    kit1: {
      id: 'kit1',
      name: 'Botanical Glow 4-Step Facial Kit',
      shortSub: '4 × 200g Pastel Treatment Jars',
      badge: '4-Piece Kit',
      price: 118.0,
      size: '4 × 200g Full Jars',
      category: 'kits',
      rating: '5.0',
      reviews: 152,
      image: 'img/35085.png',
      bg: '#F5EFE9',
      benefits: 'Complete 4-step cleansing, scrubbing, cooling massage & kojic enzyme masking',
      skinType: 'All skin types • Home or salon facial',
      description: 'Includes Cooling Massage Cream (Mint & Niacinamide), Diamond Crystal Cleanser (Blueberry Extract), Enzyme Mask (Kojic Acid), and Sweet Guava Scrub.'
    },
    kit2: {
      id: 'kit2',
      name: 'Essential Spa 5-Step Facial Kit',
      shortSub: '5-Piece Complete Pro System',
      badge: '5-Piece Kit',
      price: 142.0,
      size: '5 Full-Size Jars',
      category: 'kits',
      rating: '5.0',
      reviews: 189,
      image: 'img/35086.png',
      bg: '#F7F7F8',
      benefits: 'Full 5-stage purification, prep exfoliation, soothing massage, multivitamin mask & polish',
      skinType: 'All skin types • Complete salon treatment',
      description: 'Includes Special Gel Cleanser, Skin Prep Scrub, Skin Smooth Massage Cream, Multivitamin Power Mask, and Hydrated Skin Polisher.'
    }
  };

  // State
  const state = {
    cart: [
      { id: 's1', qty: 1 },
      { id: 'c1', qty: 1 }
    ],
    wishlist: new Set(),
    freeShippingThreshold: 100.0,
    activeFilter: 'all',
    currentCategoryIdx: 1,
    carouselOffset: 0
  };

  // DOM Elements
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const btnMockup = document.getElementById('btn-mockup');
  const cartTrigger = document.getElementById('cart-trigger');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartClose = document.getElementById('cart-close');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartBadge = document.getElementById('cart-badge');
  const cartDrawerCount = document.getElementById('cart-drawer-count');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const shippingMsgEl = document.getElementById('shipping-msg');
  const shippingProgressEl = document.getElementById('shipping-progress');
  const wishlistBadge = document.getElementById('wishlist-badge');
  const wishlistTrigger = document.getElementById('wishlist-trigger');
  const searchTrigger = document.getElementById('search-trigger');
  const searchOverlay = document.getElementById('search-overlay');
  const searchClose = document.getElementById('search-close');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  const quickViewDialog = document.getElementById('quick-view-dialog');
  const quickViewClose = document.getElementById('quick-view-close');
  const backToTopBtn = document.getElementById('back-to-top');
  const newsletterForm = document.getElementById('newsletter-form');
  const toastStack = document.getElementById('toast-stack');
  const catPrevBtn = document.getElementById('cat-prev-btn');
  const catNextBtn = document.getElementById('cat-next-btn');
  const catTrack = document.getElementById('category-cards-track');
  const catCards = document.querySelectorAll('.category-card');
  const filterTabs = document.querySelectorAll('.filter-tab-pill');
  const catalogDots = document.querySelectorAll('#catalog-dots .page-dot');
  const productsCatalog = document.getElementById('products-catalog');
  const bentoBestSelling = document.getElementById('bento-best-selling');
  const btnSeeAll = document.getElementById('btn-see-all');
  const navPills = document.querySelectorAll('.nav-pill-item');

  // =========================================================================
  // 2. Presentation Mode: Full Web View vs Video Mockup Frame
  // =========================================================================
  function setViewMode(mode) {
    if (mode === 'mockup') {
      document.body.classList.remove('mode-fullscreen');
      document.body.classList.add('mode-mockup');
      btnMockup.classList.add('active');
      btnFullscreen.classList.remove('active');
      showToast('Switched to Video Mockup View');
    } else {
      document.body.classList.remove('mode-mockup');
      document.body.classList.add('mode-fullscreen');
      btnFullscreen.classList.add('active');
      btnMockup.classList.remove('active');
      showToast('Switched to Full Web View');
    }
    requestAnimationFrame(updateCarouselTransform);
  }

  btnFullscreen.addEventListener('click', () => setViewMode('fullscreen'));
  btnMockup.addEventListener('click', () => setViewMode('mockup'));

  // =========================================================================
  // 3. Header Navigation Active State
  // =========================================================================
  navPills.forEach(pill => {
    pill.addEventListener('click', () => {
      navPills.forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');
    });
  });

  // =========================================================================
  // 4. Toast Notifications
  // =========================================================================
  function showToast(message, icon = '✦') {
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
    toastStack.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 400);
    }, 2800);
  }

  // =========================================================================
  // 5. Render Product Catalog Groups with Aligned Aspect Framing
  // =========================================================================
  function createProductCardHTML(product, groupMediaClass) {
    const isLiked = state.wishlist.has(product.id);
    const mediaClasses = ['card-media-wrap'];
    if (groupMediaClass) mediaClasses.push(groupMediaClass);
    if (product.mediaClass) mediaClasses.push(product.mediaClass);

    return `
      <article class="product-card" data-category="${product.category}" data-id="${product.id}">
        <div class="${mediaClasses.join(' ')}" style="background: ${product.bg};">
          <img 
            src="${product.image}" 
            alt="Mika Paris ${product.name}" 
            class="product-thumb"
            loading="lazy"
          >
          <span class="card-badge-tag">${product.badge}</span>
          <button type="button" class="btn-wishlist-heart${isLiked ? ' active' : ''}" aria-label="Save ${product.name} to Wishlist" data-id="${product.id}">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <button type="button" class="btn-quick-view" data-product="${product.id}">Quick View</button>
        </div>
        <div class="product-info-bar">
          <div class="product-meta">
            <h3 class="product-title">${product.name}</h3>
            <span class="product-sub">${product.shortSub} • ${product.size}</span>
            <span class="product-price">$${product.price.toFixed(2)}</span>
          </div>
          <button type="button" class="btn-add-cart-pill" data-id="${product.id}" aria-label="Add ${product.name} to cart">
            <span>Add</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </button>
        </div>
      </article>
    `;
  }

  function renderCatalog(filter) {
    state.activeFilter = filter;
    const allProducts = Object.values(PRODUCTS);
    const groupsToRender = filter === 'all'
      ? CATEGORY_GROUPS
      : CATEGORY_GROUPS.filter(g => g.key === filter);

    productsCatalog.innerHTML = groupsToRender.map(group => {
      const items = allProducts.filter(p => p.category === group.key);
      return `
        <div class="catalog-group" data-group="${group.key}">
          <div class="catalog-group-header">
            <div class="catalog-group-title-wrap">
              <h3 class="catalog-group-title">${group.title}</h3>
              <span class="catalog-group-sub">${group.subtitle}</span>
            </div>
            <span class="catalog-group-badge">${items.length} Products</span>
          </div>
          <div class="products-grid ${group.gridClass}">
            ${items.map(item => createProductCardHTML(item, group.mediaClass)).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  function setActiveCategoryFilter(filter, shouldScroll = false) {
    filterTabs.forEach(tab => {
      const isMatch = tab.dataset.filter === filter;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    catalogDots.forEach(dot => {
      dot.classList.toggle('active', dot.dataset.target === filter);
    });

    renderCatalog(filter);

    if (shouldScroll) {
      document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' });
    }
  }

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      setActiveCategoryFilter(tab.dataset.filter, false);
    });
  });

  catalogDots.forEach(dot => {
    dot.addEventListener('click', () => {
      setActiveCategoryFilter(dot.dataset.target, true);
    });
  });

  if (bentoBestSelling) {
    bentoBestSelling.addEventListener('click', () => {
      setActiveCategoryFilter('serums', true);
      showToast('Showing Mika Paris Best-Selling Bio-Active Serums', '✨');
    });
  }

  if (btnSeeAll) {
    btnSeeAll.addEventListener('click', () => {
      setActiveCategoryFilter('all', true);
      showToast('Showing all 26 individual Mika Paris formulations', '✦');
    });
  }

  // =========================================================================
  // 6. Category Carousel Controls (4 Categories, 3 Visible Window)
  // =========================================================================
  function updateCarouselTransform() {
    if (!catTrack || catCards.length === 0) return;
    if (window.innerWidth <= 820) {
      catTrack.style.transform = 'none';
      return;
    }
    const cardWidth = catCards[0].getBoundingClientRect().width;
    const gap = 28;
    const shift = state.carouselOffset * (cardWidth + gap);
    catTrack.style.transform = `translateX(-${shift}px)`;
  }

  function updateCategoryHighlight(index) {
    state.currentCategoryIdx = index;
    // Slide 3-card window so active card stays comfortably visible
    if (index <= 1) {
      state.carouselOffset = 0;
    } else {
      state.carouselOffset = Math.min(catCards.length - 3, index - 1);
    }

    catCards.forEach((card, idx) => {
      const isActive = idx === index;
      card.classList.toggle('active-featured', isActive);
      const shopBtn = card.querySelector('.btn-cat-shop');
      if (shopBtn) shopBtn.classList.toggle('active', isActive);
    });

    updateCarouselTransform();
  }

  catPrevBtn.addEventListener('click', () => {
    const newIdx = (state.currentCategoryIdx - 1 + catCards.length) % catCards.length;
    updateCategoryHighlight(newIdx);
  });

  catNextBtn.addEventListener('click', () => {
    const newIdx = (state.currentCategoryIdx + 1) % catCards.length;
    updateCategoryHighlight(newIdx);
  });

  catCards.forEach((card, idx) => {
    card.addEventListener('click', (e) => {
      const shopLink = e.target.closest('.btn-cat-shop');
      if (shopLink) {
        e.preventDefault();
      }
      updateCategoryHighlight(idx);
      const targetFilter = card.dataset.category;
      if (targetFilter) {
        setActiveCategoryFilter(targetFilter, true);
      }
    });
  });

  window.addEventListener('resize', updateCarouselTransform);

  // =========================================================================
  // 7. Cart Drawer Operations
  // =========================================================================
  function openCart() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
    cartOverlay.setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
    cartOverlay.setAttribute('aria-hidden', 'true');
  }

  cartTrigger.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  function renderCart() {
    cartItemsContainer.innerHTML = '';
    let totalItems = 0;
    let subtotal = 0;

    if (state.cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div style="text-align: center; padding: 48px 0; color: #71717A;">
          <p style="font-size: 1.1rem; margin-bottom: 8px;">Your cart is empty</p>
          <p style="font-size: 0.85rem;">Explore Mika Paris serums, cleansers &amp; SPF 30 care.</p>
        </div>
      `;
    } else {
      state.cart.forEach(item => {
        const product = PRODUCTS[item.id];
        if (!product) return;

        totalItems += item.qty;
        subtotal += product.price * item.qty;

        const row = document.createElement('div');
        row.className = 'cart-item-row';
        row.dataset.id = item.id;
        row.innerHTML = `
          <img src="${product.image}" alt="${product.name}" class="cart-thumb" style="background: ${product.bg};">
          <div class="cart-details">
            <h4 class="cart-name">${product.name}</h4>
            <span class="cart-size">${product.size}</span>
            <div class="cart-pricing-row">
              <div class="qty-stepper">
                <button type="button" class="qty-btn btn-dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
                <span class="qty-num">${item.qty}</span>
                <button type="button" class="qty-btn btn-inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
              </div>
              <span class="cart-price">$${(product.price * item.qty).toFixed(2)}</span>
            </div>
          </div>
          <button type="button" class="btn-remove-item" data-id="${item.id}" aria-label="Remove item">×</button>
        `;
        cartItemsContainer.appendChild(row);
      });
    }

    cartBadge.textContent = totalItems;
    cartDrawerCount.textContent = `(${totalItems} item${totalItems === 1 ? '' : 's'})`;
    cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;

    if (subtotal >= state.freeShippingThreshold) {
      shippingMsgEl.innerHTML = '🎉 You unlocked <strong>Free Worldwide Shipping!</strong>';
      shippingProgressEl.style.width = '100%';
    } else {
      const remaining = (state.freeShippingThreshold - subtotal).toFixed(2);
      shippingMsgEl.innerHTML = `You are $${remaining} away from <strong>Free Shipping!</strong>`;
      const pct = Math.min(100, Math.max(10, (subtotal / state.freeShippingThreshold) * 100));
      shippingProgressEl.style.width = `${pct}%`;
    }
  }

  cartItemsContainer.addEventListener('click', (e) => {
    const decBtn = e.target.closest('.btn-dec');
    const incBtn = e.target.closest('.btn-inc');
    const removeBtn = e.target.closest('.btn-remove-item');

    if (decBtn) {
      const id = decBtn.dataset.id;
      const item = state.cart.find(i => i.id === id);
      if (item) {
        if (item.qty > 1) {
          item.qty -= 1;
        } else {
          state.cart = state.cart.filter(i => i.id !== id);
        }
        renderCart();
      }
    } else if (incBtn) {
      const id = incBtn.dataset.id;
      const item = state.cart.find(i => i.id === id);
      if (item) {
        item.qty += 1;
        renderCart();
      }
    } else if (removeBtn) {
      const id = removeBtn.dataset.id;
      state.cart = state.cart.filter(i => i.id !== id);
      renderCart();
      showToast('Item removed from cart');
    }
  });

  function addToCart(productId) {
    const item = state.cart.find(i => i.id === productId);
    if (item) {
      item.qty += 1;
    } else {
      state.cart.push({ id: productId, qty: 1 });
    }
    renderCart();
    openCart();
    const product = PRODUCTS[productId];
    showToast(`Added ${product ? product.name : 'product'} to your bag!`, '🛍️');
  }

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.btn-add-cart-pill, .kit-add-btn');
    if (addBtn) {
      const id = addBtn.dataset.id;
      if (id) addToCart(id);
    }
  });

  document.getElementById('btn-checkout').addEventListener('click', () => {
    if (state.cart.length === 0) {
      showToast('Your cart is empty! Please add a product first.');
      return;
    }
    showToast('Redirecting to 256-bit Secure Checkout...', '🔒');
  });

  // =========================================================================
  // 8. Wishlist Operations
  // =========================================================================
  function toggleWishlist(productId, btnElement) {
    if (state.wishlist.has(productId)) {
      state.wishlist.delete(productId);
      if (btnElement) btnElement.classList.remove('active');
      showToast('Removed from wishlist');
    } else {
      state.wishlist.add(productId);
      if (btnElement) btnElement.classList.add('active');
      showToast('Saved to your wishlist! ♥', '❤️');
    }
    wishlistBadge.textContent = state.wishlist.size;
    wishlistTrigger.classList.toggle('has-items', state.wishlist.size > 0);
  }

  document.addEventListener('click', (e) => {
    const heartBtn = e.target.closest('.btn-wishlist-heart');
    if (heartBtn) {
      e.preventDefault();
      toggleWishlist(heartBtn.dataset.id, heartBtn);
    }
  });

  wishlistTrigger.addEventListener('click', () => {
    if (state.wishlist.size === 0) {
      showToast('Your wishlist is empty. Tap any heart ♡ on a product to save favorites!');
    } else {
      const saved = Array.from(state.wishlist).map(id => PRODUCTS[id]).filter(Boolean);
      renderSearchResultsList(saved, 'Your Saved Wishlist');
      searchInput.value = '';
      searchOverlay.classList.add('active');
      searchOverlay.setAttribute('aria-hidden', 'false');
    }
  });

  // =========================================================================
  // 9. Quick View Dialog Modal
  // =========================================================================
  let currentModalProductId = null;

  function openQuickView(productId) {
    const product = PRODUCTS[productId];
    if (!product) return;

    currentModalProductId = productId;
    document.getElementById('dialog-img-col').style.background = product.bg;
    document.getElementById('dialog-img').src = product.image;
    document.getElementById('dialog-img').alt = `Mika Paris ${product.name}`;
    document.getElementById('dialog-tag').textContent = `Mika Paris • ${product.badge}`;
    document.getElementById('dialog-title').textContent = product.name;
    document.getElementById('dialog-rating').innerHTML = `★★★★★ <span>(${product.rating} / 5 from ${product.reviews} reviews)</span>`;
    document.getElementById('dialog-price').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('dialog-size').textContent = product.size;
    document.getElementById('dialog-desc').textContent = product.description;
    document.getElementById('dialog-benefits').textContent = product.benefits;
    document.getElementById('dialog-skintype').textContent = product.skinType;

    if (typeof quickViewDialog.showModal === 'function') {
      quickViewDialog.showModal();
    } else {
      quickViewDialog.setAttribute('open', '');
    }
  }

  function closeQuickView() {
    if (typeof quickViewDialog.close === 'function') {
      quickViewDialog.close();
    } else {
      quickViewDialog.removeAttribute('open');
    }
    currentModalProductId = null;
  }

  document.addEventListener('click', (e) => {
    const qvBtn = e.target.closest('.btn-quick-view');
    if (qvBtn) {
      openQuickView(qvBtn.dataset.product);
    }
  });

  quickViewClose.addEventListener('click', closeQuickView);
  quickViewDialog.addEventListener('click', (e) => {
    if (e.target === quickViewDialog) {
      closeQuickView();
    }
  });

  document.getElementById('dialog-add-btn').addEventListener('click', () => {
    if (currentModalProductId) {
      addToCart(currentModalProductId);
      closeQuickView();
    }
  });

  // =========================================================================
  // 10. Live Product Search Overlay
  // =========================================================================
  function renderSearchResultsList(items, headingText = '') {
    if (items.length === 0) {
      searchResults.innerHTML = `<span class="search-hint">No matching Mika Paris formulations found. Try "Vitamin C", "SPF 30", "Salicylic", or "Mask".</span>`;
      return;
    }

    const headerHtml = headingText
      ? `<span class="search-hint" style="font-weight:700;color:#18181B;">${headingText}</span>`
      : '';

    searchResults.innerHTML = headerHtml + items.slice(0, 8).map(item => `
      <div class="search-result-row" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" class="search-result-thumb" style="background: ${item.bg};">
        <div class="search-result-meta">
          <span class="search-result-name">${item.name}</span>
          <span class="search-result-sub">${item.shortSub} • ${item.size}</span>
        </div>
        <span class="search-result-price">$${item.price.toFixed(2)}</span>
        <button type="button" class="btn-add-cart-pill search-add-btn" data-id="${item.id}">Add</button>
      </div>
    `).join('');
  }

  function closeSearch() {
    searchOverlay.classList.remove('active');
    searchOverlay.setAttribute('aria-hidden', 'true');
  }

  searchTrigger.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    searchOverlay.setAttribute('aria-hidden', 'false');
    if (!searchInput.value.trim()) {
      renderSearchResultsList([PRODUCTS.s1, PRODUCTS.s4, PRODUCTS.c2, PRODUCTS.b1, PRODUCTS.kit1], 'Popular Formulations');
    }
    searchInput.focus();
  });

  searchClose.addEventListener('click', closeSearch);
  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) closeSearch();
  });

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      renderSearchResultsList([PRODUCTS.s1, PRODUCTS.s4, PRODUCTS.c2, PRODUCTS.b1, PRODUCTS.kit1], 'Popular Formulations');
      return;
    }
    const matches = Object.values(PRODUCTS).filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.shortSub.toLowerCase().includes(q) ||
      p.benefits.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
    renderSearchResultsList(matches);
  });

  searchResults.addEventListener('click', (e) => {
    if (e.target.closest('.search-add-btn')) {
      closeSearch();
      return;
    }
    const row = e.target.closest('.search-result-row');
    if (row) {
      closeSearch();
      openQuickView(row.dataset.id);
    }
  });

  // =========================================================================
  // 11. Back To Top & Newsletter
  // =========================================================================
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('.newsletter-input');
    if (input.value.trim()) {
      input.value = '';
      showToast('Thank you for subscribing to Mika Paris Skincare.', '💌');
    }
  });

  // =========================================================================
  // 12. Mobile Drawer Navigation
  // =========================================================================
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

  if (menuToggle && mobileNavDrawer) {
    menuToggle.addEventListener('click', () => {
      mobileNavDrawer.classList.toggle('active');
    });

    mobileNavDrawer.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileNavDrawer.classList.remove('active');
      });
    });
  }

  // =========================================================================
  // 13. Initial Render
  // =========================================================================
  setActiveCategoryFilter('all', false);
  updateCategoryHighlight(1);
  renderCart();

})();
