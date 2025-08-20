import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'

export function useAnimations() {
  const isAnimationReady = ref(false)

  onMounted(async () => {
    // Dynamically import ScrollTrigger to avoid SSR issues
    const { ScrollTrigger } = await import('gsap/ScrollTrigger')
    gsap.registerPlugin(ScrollTrigger)
    isAnimationReady.value = true
  })

  // Typing animation
  const typeText = (element, text, speed = 50) => {
    if (!element) return
    
    element.textContent = ''
    const characters = text.split('')
    
    const tl = gsap.timeline()
    
    characters.forEach((char, index) => {
      tl.to({}, { duration: speed / 1000 })
        .call(() => {
          element.textContent += char
        })
    })
    
    return tl
  }

  // Fade in animation with scroll trigger
  const fadeInOnScroll = async (elements, options = {}) => {
    if (!elements) return
    
    const { ScrollTrigger } = await import('gsap/ScrollTrigger')
    gsap.registerPlugin(ScrollTrigger)
    
    const defaultOptions = {
      duration: 1,
      y: 50,
      opacity: 0,
      stagger: 0.2,
      ...options
    }

    gsap.fromTo(elements, 
      { 
        y: defaultOptions.y, 
        opacity: defaultOptions.opacity 
      },
      {
        y: 0,
        opacity: 1,
        duration: defaultOptions.duration,
        stagger: defaultOptions.stagger,
        scrollTrigger: {
          trigger: elements,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  }

  // Slide in from direction
  const slideInOnScroll = async (elements, direction = 'left', options = {}) => {
    if (!elements) return
    
    const { ScrollTrigger } = await import('gsap/ScrollTrigger')
    gsap.registerPlugin(ScrollTrigger)
    
    const defaultOptions = {
      duration: 1,
      distance: 100,
      stagger: 0.1,
      ...options
    }

    const fromProps = { opacity: 0 }
    const toProps = { opacity: 1, duration: defaultOptions.duration, stagger: defaultOptions.stagger }

    switch (direction) {
      case 'left':
        fromProps.x = -defaultOptions.distance
        toProps.x = 0
        break
      case 'right':
        fromProps.x = defaultOptions.distance
        toProps.x = 0
        break
      case 'up':
        fromProps.y = defaultOptions.distance
        toProps.y = 0
        break
      case 'down':
        fromProps.y = -defaultOptions.distance
        toProps.y = 0
        break
    }

    toProps.scrollTrigger = {
      trigger: elements,
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    }

    gsap.fromTo(elements, fromProps, toProps)
  }

  // Scale animation
  const scaleOnHover = (element, scale = 1.05) => {
    const tl = gsap.timeline({ paused: true })
    
    tl.to(element, {
      scale: scale,
      duration: 0.3,
      ease: 'power2.out'
    })

    element.addEventListener('mouseenter', () => tl.play())
    element.addEventListener('mouseleave', () => tl.reverse())

    return tl
  }

  // Card tilt effect
  const cardTilt = (element, options = {}) => {
    const defaultOptions = {
      maxTilt: 10,
      perspective: 1000,
      scale: 1.02,
      ...options
    }

    element.style.transformStyle = 'preserve-3d'
    element.style.perspective = `${defaultOptions.perspective}px`

    const handleMouseMove = (e) => {
      const rect = element.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      
      const deltaX = (e.clientX - centerX) / (rect.width / 2)
      const deltaY = (e.clientY - centerY) / (rect.height / 2)
      
      const rotateX = deltaY * defaultOptions.maxTilt
      const rotateY = deltaX * defaultOptions.maxTilt

      gsap.to(element, {
        duration: 0.3,
        rotateX: -rotateX,
        rotateY: rotateY,
        scale: defaultOptions.scale,
        ease: 'power2.out'
      })
    }

    const handleMouseLeave = () => {
      gsap.to(element, {
        duration: 0.5,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        ease: 'power2.out'
      })
    }

    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
    }
  }

  // Smooth scroll to element
  const scrollTo = (target, options = {}) => {
    const defaultOptions = {
      duration: 1.5,
      ease: 'power2.inOut',
      offsetY: -80,
      ...options
    }

    // Simple scroll to implementation
    const element = typeof target === 'string' ? document.querySelector(target) : target
    if (element) {
      const offsetTop = element.offsetTop + defaultOptions.offsetY
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      })
    }
  }

  return {
    isAnimationReady,
    typeText,
    fadeInOnScroll,
    slideInOnScroll,
    scaleOnHover,
    cardTilt,
    scrollTo,
    gsap
  }
}