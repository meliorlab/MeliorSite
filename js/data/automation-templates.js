/**
 * Automation template ideas for smart home pages and builder.
 */
window.MELIOR_AUTOMATION_TEMPLATES = {
  categories: [
    {
      id: 'security',
      name: 'Security',
      templates: [
        { id: 'exterior-lights-motion', name: 'Turn on exterior lights when motion is detected at night' },
        { id: 'door-opens-after-hours', name: 'Send alert when a front door opens after hours' },
        { id: 'gate-opens-notify', name: 'Notify owner when gate opens' },
        { id: 'siren-motion-away', name: 'Trigger siren if motion is detected while away' },
        { id: 'doorbell-snapshot', name: 'Record camera snapshot when doorbell is pressed' }
      ]
    },
    {
      id: 'villa-airbnb',
      name: 'Villa / Airbnb',
      templates: [
        { id: 'ac-off-checkout', name: 'Turn off AC when guests leave' },
        { id: 'checkin-instructions', name: 'Send check-in instructions when guest arrives' },
        { id: 'unlock-checkin-window', name: 'Unlock smart lock during approved check-in window' },
        { id: 'leak-alert-manager', name: 'Alert property manager if water leak is detected' },
        { id: 'lights-off-checkout', name: 'Turn off all lights after checkout' }
      ]
    },
    {
      id: 'energy-saving',
      name: 'Energy Saving',
      templates: [
        { id: 'ac-off-no-motion', name: 'Turn off AC when no motion is detected' },
        { id: 'outdoor-lights-sunrise', name: 'Turn off outdoor lights after sunrise' },
        { id: 'energy-usage-high', name: 'Notify when energy usage is unusually high' },
        { id: 'plugs-off-night', name: 'Turn off selected plugs at night' }
      ]
    },
    {
      id: 'safety',
      name: 'Safety',
      templates: [
        { id: 'valve-shutoff-leak', name: 'Shut off water valve when leak is detected' },
        { id: 'freezer-temp-alert', name: 'Send alert if freezer temperature rises' },
        { id: 'elderly-no-motion', name: 'Notify if no motion is detected in an elderly person\'s home for a set period' },
        { id: 'smoke-co-alert', name: 'Alert if smoke or CO is detected' }
      ]
    }
  ],
  builderTemplates: {
    security: [
      'Turn on exterior lights when motion is detected at night',
      'Send alert when a front door opens after hours',
      'Trigger siren if motion is detected while away'
    ],
    'villa-airbnb': [
      'Turn off AC after checkout',
      'Unlock smart lock during approved check-in window',
      'Alert property manager if water leak is detected'
    ],
    'energy-saving': [
      'Turn off AC when no motion is detected',
      'Turn off outdoor lights after sunrise',
      'Notify when energy usage is unusually high'
    ],
    safety: [
      'Shut off water valve when leak is detected',
      'Send alert if temperature rises in a selected area',
      'Trigger alarm when water is detected'
    ]
  }
};
