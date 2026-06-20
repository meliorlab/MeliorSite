/**
 * Smart home device content registry.
 * Add new devices here and create a matching HTML page via generate-pages.py
 */
window.MELIOR_SMART_DEVICES = {
  categories: [
    {
      id: 'security-access',
      name: 'Security & Access',
      devices: [
        { slug: 'smart-locks', name: 'Smart Locks', hasPage: true },
        { slug: 'door-window-sensors', name: 'Door / Window Sensors', hasPage: false },
        { slug: 'motion-sensors', name: 'Motion Sensors', hasPage: true },
        { slug: 'security-cameras', name: 'Security Cameras', hasPage: false },
        { slug: 'video-doorbells', name: 'Video Doorbells', hasPage: false }
      ]
    },
    {
      id: 'comfort-convenience',
      name: 'Comfort & Convenience',
      devices: [
        { slug: 'smart-light-switches', name: 'Smart Light Switches', hasPage: true },
        { slug: 'smart-plugs', name: 'Smart Plugs', hasPage: false },
        { slug: 'ac-controllers', name: 'AC Controllers', hasPage: true },
        { slug: 'smart-curtains-blinds', name: 'Smart Curtains / Blinds', hasPage: false },
        { slug: 'scene-buttons', name: 'Scene Buttons', hasPage: false }
      ]
    },
    {
      id: 'safety-monitoring',
      name: 'Safety & Monitoring',
      devices: [
        { slug: 'water-leak-sensors', name: 'Water Leak Sensors', hasPage: true },
        { slug: 'smart-water-valves', name: 'Smart Water Valves', hasPage: false },
        { slug: 'temperature-humidity-sensors', name: 'Temperature & Humidity Sensors', hasPage: false },
        { slug: 'smoke-co-sensors', name: 'Smoke / CO Sensors', hasPage: false }
      ]
    },
    {
      id: 'energy-operations',
      name: 'Energy & Operations',
      devices: [
        { slug: 'energy-monitoring', name: 'Energy Monitoring', hasPage: false },
        { slug: 'smart-plugs-energy', name: 'Smart Plugs with Energy Monitoring', hasPage: false },
        { slug: 'smart-breakers', name: 'Smart Breakers', hasPage: false }
      ]
    },
    {
      id: 'core-system',
      name: 'Core System',
      devices: [
        { slug: 'home-assistant-hub', name: 'Home Assistant Hub', hasPage: false },
        { slug: 'zigbee-matter-devices', name: 'Zigbee / Matter Devices', hasPage: false },
        { slug: 'network-equipment', name: 'Network Equipment', hasPage: false },
        { slug: 'smart-home-dashboard-tablets', name: 'Smart Home Dashboard Tablets', hasPage: false }
      ]
    }
  ],
  devices: {
    'smart-light-switches': {
      slug: 'smart-light-switches',
      name: 'Smart Light Switches',
      title: 'Smart Light Switch Installation in Saint Lucia | Melior',
      description: 'Control lights from your phone, automate lighting schedules, and create smart scenes for homes, villas, offices, and commercial spaces with Melior\'s smart light switch installation service.',
      h1: 'Smart Light Switch Installation',
      intro: 'Smart light switches allow users to control lights remotely, automate lighting based on time, motion, occupancy, or scenes, and improve convenience and energy efficiency across homes, villas, offices, and commercial spaces.',
      useCases: ['Living rooms', 'Bedrooms', 'Outdoor lights', 'Driveways', 'Offices', 'Villas', 'Restaurants', 'Commercial spaces'],
      automations: [
        'Turn on outdoor lights at sunset',
        'Turn off all lights when leaving home',
        'Turn on hallway lights when motion is detected',
        'Create a "Good Night" scene',
        'Turn off lights after checkout in a villa'
      ],
      worksWith: ['Motion sensors', 'Smart locks', 'Home Assistant dashboards', 'Scene buttons', 'AC controllers'],
      installation: 'Requires compatible wiring, neutral wire in most cases, and a reliable Wi-Fi or Zigbee/Matter hub. Melior assesses your existing switches, circuits, and property layout before recommending devices.',
      related: ['motion-sensors', 'smart-locks', 'ac-controllers']
    },
    'smart-locks': {
      slug: 'smart-locks',
      name: 'Smart Locks',
      title: 'Smart Lock Installation for Homes & Villas in Saint Lucia | Melior',
      description: 'Manage access to homes, villas, offices, and rental properties with smart locks, guest codes, remote access, and Home Assistant automation support.',
      h1: 'Smart Lock Installation',
      intro: 'Smart locks help manage secure access without relying only on physical keys. They are especially useful for villas, Airbnb properties, offices, and homes where guest access, staff entry, and remote management matter.',
      useCases: ['Front doors', 'Villa entrances', 'Office entrances', 'Staff access', 'Guest check-in', 'Property manager access'],
      automations: [
        'Unlock door during approved check-in window',
        'Send alert when door is unlocked',
        'Lock door automatically at night',
        'Disable guest access after checkout',
        'Notify property manager when access is used'
      ],
      worksWith: ['Motion sensors', 'Security cameras', 'Video doorbells', 'Home Assistant hub', 'WhatsApp alerts'],
      installation: 'Smart lock compatibility depends on door type, lock type, Wi-Fi/Zigbee/Z-Wave/Matter support, and installation requirements. Melior verifies fit, power options, and integration before installation.',
      related: ['motion-sensors', 'smart-light-switches', 'water-leak-sensors']
    },
    'motion-sensors': {
      slug: 'motion-sensors',
      name: 'Motion Sensors',
      title: 'Smart Motion Sensors for Homes, Offices & Villas | Melior',
      description: 'Use motion sensors to automate lights, improve security, monitor occupancy, and trigger alerts across homes, villas, offices, and commercial buildings.',
      h1: 'Smart Motion Sensors',
      intro: 'Motion sensors detect movement and can trigger lighting, security alerts, camera recordings, occupancy-based AC control, and more across indoor and outdoor areas.',
      useCases: ['Driveways', 'Hallways', 'Entrances', 'Living rooms', 'Offices', 'Storage rooms', 'Outdoor areas', 'Villas'],
      automations: [
        'Turn on lights when motion is detected at night',
        'Send alert when motion is detected while away',
        'Start camera recording when motion is detected',
        'Turn off AC or lights when no motion is detected',
        'Trigger siren if motion is detected after hours'
      ],
      worksWith: ['Smart light switches', 'Security cameras', 'AC controllers', 'Smart locks', 'Home Assistant dashboards'],
      installation: 'Placement, battery vs wired power, and detection range are assessed during site planning. Outdoor sensors require weather-rated hardware and reliable hub connectivity.',
      related: ['smart-light-switches', 'ac-controllers', 'smart-locks']
    },
    'water-leak-sensors': {
      slug: 'water-leak-sensors',
      name: 'Water Leak Sensors',
      title: 'Water Leak Sensors for Homes, Villas & Businesses | Melior',
      description: 'Detect water leaks early and reduce property damage with smart leak sensors, alerts, and optional water shutoff automations powered by Home Assistant.',
      h1: 'Water Leak Sensors',
      intro: 'Water leak sensors help detect leaks early, prevent property damage, and trigger alerts or automatic shutoff actions when connected to a smart home automation system.',
      useCases: ['Under kitchen sinks', 'Bathrooms', 'Laundry rooms', 'Pump rooms', 'Water tanks', 'Server rooms', 'Vacation villas', 'Commercial kitchens'],
      automations: [
        'Send a WhatsApp alert when water is detected',
        'Shut off a smart water valve when a leak is detected',
        'Notify the property manager',
        'Trigger an audible alarm',
        'Log the incident in a dashboard'
      ],
      worksWith: ['Smart water valves', 'Home Assistant hub', 'WhatsApp alerts', 'Security cameras', 'Dashboard tablets'],
      installation: 'Sensors are placed at high-risk water points. For automatic shutoff, a compatible smart water valve and professional plumbing assessment may be required.',
      related: ['ac-controllers', 'smart-locks', 'motion-sensors']
    },
    'ac-controllers': {
      slug: 'ac-controllers',
      name: 'AC Controllers',
      title: 'Smart AC Control for Homes, Villas & Offices | Melior',
      description: 'Control air conditioning remotely, reduce energy waste, and automate cooling based on occupancy, schedules, and guest activity with Melior\'s smart AC automation service.',
      h1: 'Smart AC Controllers',
      intro: 'Smart AC controllers help manage air conditioning more efficiently, especially in villas, offices, and commercial spaces where energy use and guest comfort both matter.',
      useCases: ['Bedrooms', 'Living rooms', 'Offices', 'Villas', 'Airbnb units', 'Meeting rooms', 'Reception areas', 'Restaurants'],
      automations: [
        'Turn off AC when no one is in the room',
        'Set AC temperature before guest arrival',
        'Turn off AC after checkout',
        'Limit AC usage during certain hours',
        'Send alert if AC is left running too long'
      ],
      worksWith: ['Motion sensors', 'Smart locks', 'Energy monitors', 'Home Assistant dashboards', 'WhatsApp alerts'],
      installation: 'Compatibility depends on AC unit type (split, central, IR-controlled). Melior confirms controller type, placement, and integration with your automation plan.',
      related: ['motion-sensors', 'smart-light-switches', 'water-leak-sensors']
    }
  }
};
