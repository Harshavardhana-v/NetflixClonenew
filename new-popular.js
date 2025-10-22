document.addEventListener('DOMContentLoaded', function() {
  // Initialize scroll containers
  const scrollContainers = document.querySelectorAll('.scroll-container');
  
  // Add scroll functionality to each container
  scrollContainers.forEach(container => {
    const content = container.querySelector('.scroll-content');
    const scrollLeftBtn = document.createElement('button');
    const scrollRightBtn = container.querySelector('.scroll-arrow.right');
    
    // Create left scroll button if it doesn't exist
    if (!container.querySelector('.scroll-arrow.left')) {
      scrollLeftBtn.className = 'scroll-arrow left';
      scrollLeftBtn.innerHTML = '‹';
      container.insertBefore(scrollLeftBtn, content);
    }
    
    // Update arrow visibility based on scroll position
    const updateArrows = () => {
      const scrollLeft = content.scrollLeft;
      const maxScroll = content.scrollWidth - content.clientWidth;
      
      scrollLeftBtn.style.opacity = scrollLeft > 10 ? '1' : '0';
      scrollRightBtn.style.opacity = scrollLeft < maxScroll - 10 ? '1' : '0';
    };
    
    // Scroll left
    if (scrollLeftBtn) {
      scrollLeftBtn.addEventListener('click', () => {
        content.scrollBy({
          left: -300,
          behavior: 'smooth'
        });
      });
    }
    
    // Scroll right
    if (scrollRightBtn) {
      scrollRightBtn.addEventListener('click', () => {
        content.scrollBy({
          left: 300,
          behavior: 'smooth'
        });
      });
    }
    
    // Update arrows on scroll
    content.addEventListener('scroll', updateArrows);
    
    // Initial check
    updateArrows();
  });
  
  // Make cards interactive
  const cards = document.querySelectorAll('.card');
  
  cards.forEach(card => {
    // Add keyboard navigation
    card.setAttribute('tabindex', '0');
    
    // Handle click/tap
    card.addEventListener('click', () => {
      // In a real app, this would open the movie/show details
      console.log('Selected:', card.querySelector('h3')?.textContent || 'Item');
    });
    
    // Handle keyboard navigation
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });
  
  // Back to top button
  const backToTop = document.getElementById('backToTop');
  
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTop.style.display = 'block';
      } else {
        backToTop.style.display = 'none';
      }
    });
    
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
  
  // Add hover effect for touch devices
  function handleTouch() {
    document.body.classList.add('touch-device');
  }
  
  window.addEventListener('touchstart', handleTouch, { once: true });
});

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
