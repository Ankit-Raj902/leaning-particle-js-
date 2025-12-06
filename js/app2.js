particlesJS("particles-snow", {
  "particles": {
    "number": {
      "value": 200,
      "density": {
        "enable": true,
        "value_area": 800
      }
    },
    "color": { "value": "#ffffff" },
    "shape": { "type": "circle" },
    "opacity": {
      "value": 0.8,
      "random": true
    },
    "size": {
      "value": 4,
      "random": true
    },
    "line_linked": {
      "enable": false
    },
    "move": {
      "enable": true,
      "speed": 1,
      "direction": "bottom",
      "straight": false,
      "out_mode": "out",
      "random": true
    }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": { "enable": false },
      "onclick": { 
        "enable": true,
        "mode": "push" 
      }
    },
    "modes": {
      "push": {
        "particles_nb": 7,      // 7 snowflakes per click
        "quantity": 4            // Extra particles
      },
      "bubble": {
        "distance": 200,
        "size": 0,
        "duration": 0.4
      }
    }
  },
  "retina_detect": true
});