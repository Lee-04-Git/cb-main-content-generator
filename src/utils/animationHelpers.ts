// Modular animation helper functions

export function typeWriterEffect(
  element: HTMLTextAreaElement | HTMLInputElement,
  text: string,
  speed: number = 50
): Promise<void> {
  return new Promise((resolve) => {
    element.value = "";
    let currentIndex = 0;
    
    const typeChar = () => {
      if (currentIndex < text.length) {
        element.value += text[currentIndex];
        currentIndex++;
        
        // Vary the speed slightly for more natural typing
        const variance = Math.random() * 30 - 15; // -15 to +15ms variance
        const nextDelay = Math.max(speed + variance, 20);
        
        setTimeout(typeChar, nextDelay);
      } else {
        resolve();
      }
    };
    
    typeChar();
  });
}

export function slideToSection(
  currentSection: HTMLElement,
  nextSection: HTMLElement,
  direction: 'left' | 'right' = 'right'
): Promise<void> {
  return new Promise((resolve) => {
    // Set initial states
    nextSection.style.transform = direction === 'right' ? 'translateX(100%)' : 'translateX(-100%)';
    nextSection.style.opacity = '0';
    nextSection.classList.add('active');
    
    // Force reflow
    nextSection.offsetHeight;
    
    // Animate out current section
    currentSection.style.transform = direction === 'right' ? 'translateX(-100%)' : 'translateX(100%)';
    currentSection.style.opacity = '0';
    
    // Animate in next section
    nextSection.style.transform = 'translateX(0)';
    nextSection.style.opacity = '1';
    
    setTimeout(() => {
      currentSection.classList.remove('active');
      currentSection.style.transform = '';
      currentSection.style.opacity = '';
      nextSection.style.transform = '';
      nextSection.style.opacity = '';
      resolve();
    }, 400);
  });
}

export function showSpinner(overlay: HTMLElement): void {
  overlay.style.opacity = '0';
  overlay.style.visibility = 'visible';
  overlay.style.display = 'flex';
  
  // Force reflow
  overlay.offsetHeight;
  
  overlay.style.opacity = '1';
}

export function hideSpinner(overlay: HTMLElement): Promise<void> {
  return new Promise((resolve) => {
    overlay.style.opacity = '0';
    
    setTimeout(() => {
      overlay.style.visibility = 'hidden';
      overlay.style.display = 'none';
      resolve();
    }, 300);
  });
}

export function animateButton(button: HTMLElement): void {
  button.style.transform = 'translateY(-2px) scale(0.98)';
  
  setTimeout(() => {
    button.style.transform = 'translateY(-2px) scale(1)';
  }, 150);
}

export function fadeInUp(element: HTMLElement, delay: number = 0): void {
  element.style.opacity = '0';
  element.style.transform = 'translateY(30px)';
  
  setTimeout(() => {
    element.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
    element.style.opacity = '1';
    element.style.transform = 'translateY(0)';
  }, delay);
}

export function bounceIn(element: HTMLElement): void {
  element.style.animation = 'bounceGentle 0.6s ease-out';
  
  setTimeout(() => {
    element.style.animation = '';
  }, 600);
}