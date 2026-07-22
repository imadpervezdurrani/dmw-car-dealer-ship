/* ==========================================
   BMW APEX - IMAGE SLIDER
   ========================================== */

class HeroSlider {
  constructor() {
    this.slides = document.querySelectorAll('.hero-slider .slide');
    this.dotsContainer = document.querySelector('.hero-slider .slider-dots');
    this.prevBtn = document.querySelector('.hero-slider .slider-prev');
    this.nextBtn = document.querySelector('.hero-slider .slider-next');
    
    if (this.slides.length === 0) return;
    
    this.currentIndex = 0;
    this.slideInterval = 6000; // 6 seconds
    this.timer = null;
    
    this.init();
  }
  
  init() {
    // Generate dots
    this.slides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (idx === 0) dot.classList.add('active');
      dot.addEventListener('click', () => this.goToSlide(idx));
      this.dotsContainer.appendChild(dot);
    });
    
    this.dots = this.dotsContainer.querySelectorAll('.dot');
    
    // Add Event Listeners
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => {
        this.prevSlide();
        this.resetTimer();
      });
    }
    
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => {
        this.nextSlide();
        this.resetTimer();
      });
    }
    
    // Auto transition starting
    this.startTimer();
  }
  
  goToSlide(index) {
    this.slides[this.currentIndex].classList.remove('active');
    this.dots[this.currentIndex].classList.remove('active');
    
    this.currentIndex = (index + this.slides.length) % this.slides.length;
    
    this.slides[this.currentIndex].classList.add('active');
    this.dots[this.currentIndex].classList.add('active');
    
    this.resetTimer();
  }
  
  nextSlide() {
    this.goToSlide(this.currentIndex + 1);
  }
  
  prevSlide() {
    this.goToSlide(this.currentIndex - 1);
  }
  
  startTimer() {
    this.timer = setInterval(() => this.nextSlide(), this.slideInterval);
  }
  
  resetTimer() {
    clearInterval(this.timer);
    this.startTimer();
  }
}

// Initialise when DOM is fully ready
document.addEventListener('DOMContentLoaded', () => {
  new HeroSlider();
});
