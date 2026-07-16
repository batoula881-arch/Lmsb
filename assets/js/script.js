
    // On page load or when changing themes, best to add inline in `head` to avoid FOUC
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark')
    }




    var themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
var themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

// Change the icons inside the button based on previous settings
if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    themeToggleLightIcon.classList.remove('hidden');
} else {
    themeToggleDarkIcon.classList.remove('hidden');
}

var themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', function() {

    // toggle icons inside button
    themeToggleDarkIcon.classList.toggle('hidden');
    themeToggleLightIcon.classList.toggle('hidden');

    // if set via local storage previously
    if (localStorage.getItem('color-theme')) {
        if (localStorage.getItem('color-theme') === 'light') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        }

    // if NOT set via local storage previously
    } else {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        }
    }
    
});



ScrollReveal().reveal('.hero',
    {
        delete: 400,
        durration: 800,
        distance: '50px',
        origin: 'right',
        easing: 'ease-in-out',
    }
);



ScrollReveal().reveal('.boxes',
    {
        delete: 400,
        durration: 800,
        distance: '50px',
        origin: 'bottom',
        easing: 'ease-in-out',
    }
);


ScrollReveal().reveal('.categoris',
    {
        delete: 400,
        durration: 800,
        distance: '50px',
        origin: 'bottom',
        easing: 'ease-in-out',
    }
);

ScrollReveal().reveal('.about',
    {
        delete: 400,
        durration: 800,
        distance: '50px',
        origin: 'bottom',
        easing: 'ease-in-out',
    }
);

ScrollReveal().reveal('.courses',
    {
        delete: 400,
        durration: 800,
        distance: '50px',
        origin: 'left',
        easing: 'ease-in-out',
    }
);

ScrollReveal().reveal('.main-faq',
    {
        delete: 400,
        durration: 800,
        distance: '50px',
        origin: 'top',
        easing: 'ease-in-out',
    }
);

ScrollReveal().reveal('.blogs',
    {
        delete: 400,
        durration: 800,
        distance: '50px',
        origin: 'bottom',
        easing: 'ease-in-out',
    }
);


const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.btn-next',
    prevEl: '.btn-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
   breakpoints: {
    // when window width is >= 320px
    320: {
      slidesPerView: 2,
      spaceBetween: 20
    },
    // when window width is >= 480px
    570: {
      slidesPerView: 3,
      spaceBetween: 30
    },
    // when window width is >= 640px
    768: {
      slidesPerView: 4,
      spaceBetween: 10
    }
  }

});