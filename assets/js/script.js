var clientSlider = new Swiper(".clients__slider", {
  loop: true,
  speed: 800,
  autoplay: {
    delay: 3000,
  },
  breakpoints: {
    300: {
      slidesPerView: 2,
    },
    767.98: {
      slidesPerView: 3,
    },
    991.98: {
      slidesPerView: 4,
    },
  }
});

function heightFix() {
  var biggestHeight = 0;
  // Loop through elements children to find & set the biggest height
  $(".height-fix *").each(function () {
    // If this elements height is bigger than the biggestHeight
    if ($(this).height() > biggestHeight) {
      // Set the biggestHeight to this Height
      biggestHeight = $(this).height();
    }
  });

  // Set the container height
  $(".height-fix").height(biggestHeight);
}

heightFix();

$(window).on('resize', function () {
  heightFix();
});

$(".up-button").on('click', function (e) {
  e.preventDefault();
  this.parentNode.querySelector('#counter').stepUp()
});
$(".down-button").on('click', function (e) {
  e.preventDefault();
  this.parentNode.querySelector('#counter').stepDown()
});

$('.card').on('hide.bs.collapse', function (e) {
  console.log("Hidden");
  var parentId = $(e.target).parent().attr('id');
  $(`#${parentId} > .card-header > h5`).addClass('hidden');
});

$('.card').on('show.bs.collapse', function (e) {
  console.log("Shown");
  var parentId = $(e.target).parent().attr('id');
  $(`#${parentId} > .card-header > h5`).removeClass('hidden');
});

$(window).on('load', function () {
  heightFix();
});

const productsData = [
  {
    id: 1,
    name: "Sérum Éclat Intense",
    description: "Un sérum revitalisant pour une peau lumineuse et hydratée.",
    price: 15000,
    image: "imgCos1.jpg",
    category: "soins"
  },
  {
    id: 2,
    name: "Crème Hydratante Jour",
    description: "Protection et hydratation profonde tout au long de la journée.",
    price: 12000,
    image: "imgCos2.jpg",
    category: "soins"
  },
  {
    id: 3,
    name: "Savon Naturel",
    description: "Nettoie en douceur et purifie pour une peau éclatante de santé.",
    price: 18000,
    image: "imgCos3.jpg",
    category: "soins"
  },
  {
    id: 4,
    name: "Mascara Volume",
    description: "Cils démultipliés et volume intense pour un regard captivant.",
    price: 8000,
    image: "imgCos4.jpg",
    category: "maquillage"
  }
];

const phoneNumber = "24174337542";

function generateWhatsAppLink(product) {
  const message = `Bonjour, je souhaite commander ce produit :\nNom : ${product.name}\nDescription : ${product.description}\nPrix : ${product.price} FCFA`;
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

function renderProducts(category = 'all') {
  const productList = $("#product-list");
  productList.empty();

  const filtered = category === 'all' ? productsData : productsData.filter(p => p.category === category);

  filtered.forEach((product, index) => {
    const card = $(`
      <div class="col-md-6 col-lg-3 mb-4">
        <div class="product-card">
          <img src="${product.image}" alt="${product.name}">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="price">${product.price} FCFA</div>
          <a href="${generateWhatsAppLink(product)}" target="_blank" class="whatsapp-btn">
            <i class="fab fa-whatsapp"></i> Commander
          </a>
        </div>
      </div>
    `);
    productList.append(card);
    
    // Animate products when they render/filter
    if (window.gsap) {
      gsap.from(card, {
        y: 40,
        opacity: 0,
        duration: 0.6,
        delay: index * 0.1,
        ease: "power2.out"
      });
    }
  });
}

$(window).on('load', function () {
  if (typeof gsap !== 'undefined' && typeof SplitType !== 'undefined') {
    // 1. Text Animation using SplitType
    const heroTitle = new SplitType('.hero__info .h1-heading', { types: 'words, chars' });
    const heroText = new SplitType('.hero__info .paragraph', { types: 'lines' });

    const tl = gsap.timeline();

    tl.from(heroTitle.chars, {
      y: 50, opacity: 0, stagger: 0.03, duration: 0.8, ease: "back.out(1.7)", delay: 0.5
    })
    .from(heroText.lines, {
      y: 20, opacity: 0, stagger: 0.1, duration: 0.6, ease: "power2.out"
    }, "-=0.4")
    .from('.hero__info .button', {
      y: 20, opacity: 0, duration: 0.5, ease: "power2.out"
    }, "-=0.3");

    // Floating Hero Assets
    gsap.from('.hero__img .cone', { y: 100, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.6 });
    gsap.from('.hero__img .bottle', { y: -100, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.8 });
    gsap.from('.hero__img .bottle-1', { x: 100, opacity: 0, duration: 1, ease: 'power3.out', delay: 1 });
    gsap.from('.hero__img .leaf', { scale: 0, opacity: 0, duration: 1.2, ease: 'elastic.out(1, 0.3)', delay: 1.2 });

    // Infinite slow float animations
    gsap.to('.hero__img .bottle', { y: '+=15', yoyo: true, repeat: -1, duration: 2.5, ease: 'sine.inOut' });
    gsap.to('.hero__img .bottle-1', { y: '-=15', yoyo: true, repeat: -1, duration: 2, ease: 'sine.inOut' });
    gsap.to('.hero__img .cone', { rotate: 8, yoyo: true, repeat: -1, duration: 3, ease: 'sine.inOut' });
  }
});

$(document).ready(function () {
  if ($("#product-list").length) {
    renderProducts();

    $('.filter-btn').on('click', function () {
      $('.filter-btn').removeClass('active');
      $(this).addClass('active');
      renderProducts($(this).data('filter'));
    });
  }

  // --- SCROLLTRIGGER ANIMATIONS ---
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    
    // Inside Section
    gsap.from('.inside__bg img', {
      scrollTrigger: { trigger: '.inside', start: 'top 70%' },
      x: -50, opacity: 0, duration: 1, ease: "power3.out"
    });
    
    if (typeof SplitType !== 'undefined') {
      const insideTitle = new SplitType('.inside__info .h2-heading', { types: 'words, chars' });
      gsap.from(insideTitle.chars, {
        scrollTrigger: { trigger: '.inside', start: 'top 80%' },
        y: 30, opacity: 0, stagger: 0.05, duration: 0.5, ease: "back.out(1.7)"
      });
    }

    gsap.from('.inside__boxes-single', {
      scrollTrigger: { trigger: '.inside__boxes', start: 'top 85%' },
      y: 60, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out"
    });

    // Promise Section List
    gsap.from('.promise__info li', {
      scrollTrigger: { trigger: '.promise__info', start: 'top 80%' },
      x: -50, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out"
    });

    // CTA Section Images Pop-up
    gsap.from('.cta__img img', {
      scrollTrigger: { trigger: '.cta', start: 'top 75%' },
      y: 50, scale: 0.9, opacity: 0, duration: 1, stagger: 0.15, ease: "back.out(1.2)"
    });
  }
});