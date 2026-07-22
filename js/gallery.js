/* ==========================================
   BMW APEX - PORTFOLIO GALLERY FILTERS & LIGHTBOX
   ========================================== */

class PortfolioGallery {
  constructor() {
    this.filterButtons = document.querySelectorAll('.filter-btn');
    this.portfolioItems = document.querySelectorAll('.portfolio-item');
    this.lightbox = document.getElementById('lightbox');
    this.lightboxImg = document.querySelector('.lightbox-img');
    this.lightboxClose = document.querySelector('.lightbox-close');
    this.viewButtons = document.querySelectorAll('.portfolio-view-btn');
    
    if (this.portfolioItems.length === 0) return;
    
    this.init();
  }
  
  init() {
    // Filter click events
    this.filterButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const filterValue = e.target.getAttribute('data-filter');
        this.filterItems(filterValue);
        
        // Update active class
        this.filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    
    // Lightbox open events
    this.viewButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const img = btn.closest('.portfolio-item').querySelector('.portfolio-img');
        if (img) {
          this.openLightbox(img.src);
        }
      });
    });
    
    // Lightbox close events
    if (this.lightboxClose) {
      this.lightboxClose.addEventListener('click', () => this.closeLightbox());
    }
    
    if (this.lightbox) {
      this.lightbox.addEventListener('click', (e) => {
        if (e.target === this.lightbox) {
          this.closeLightbox();
        }
      });
    }
    
    // ESC key close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.lightbox.classList.contains('active')) {
        this.closeLightbox();
      }
    });
  }
  
  filterItems(category) {
    this.portfolioItems.forEach(item => {
      const itemCategory = item.getAttribute('data-category');
      
      // Hide or show with a smooth scale animation
      if (category === 'all' || itemCategory === category) {
        item.style.display = 'flex';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
        }, 50);
      } else {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.85)';
        setTimeout(() => {
          item.style.display = 'none';
        }, 400); // matching transition timing
      }
    });
  }
  
  openLightbox(imageSrc) {
    if (!this.lightbox || !this.lightboxImg) return;
    this.lightboxImg.src = imageSrc;
    this.lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // prevent scroll
    
    // Trigger paint before transition active
    setTimeout(() => {
      this.lightbox.classList.add('active');
    }, 10);
  }
  
  closeLightbox() {
    if (!this.lightbox) return;
    this.lightbox.classList.remove('active');
    document.body.style.overflow = ''; // restore scroll
    
    setTimeout(() => {
      this.lightbox.style.display = 'none';
    }, 400);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new PortfolioGallery();
});
