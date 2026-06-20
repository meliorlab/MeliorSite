/**
 * Home Assistant–style visual automation builder (UI MVP)
 * Trigger → Action flow
 */
(function () {
  'use strict';

  var LIBRARY = {
    triggers: [
      { id: 'motion', label: 'Motion detected', icon: '👁', summary: 'When motion is detected in an area', tip: 'Great for hallway and outdoor lights, or security alerts when nobody should be home.' },
      { id: 'door', label: 'Door opens', icon: '🚪', summary: 'When a door or gate opens', tip: 'Use entry doors, gates, or the garage — pair it with a notification or lights.' },
      { id: 'time', label: 'At a specific time', icon: '🕐', summary: 'At a set time each day', tip: 'Run something on a daily schedule, like turning off all lights at midnight.' },
      { id: 'sunset', label: 'Sunset / Sunrise', icon: '🌅', summary: 'When the sun rises or sets', tip: 'Home Assistant tracks your exact local sunrise/sunset, so lights adapt all year.' },
      { id: 'leak', label: 'Water leak detected', icon: '💧', summary: 'When a leak sensor is triggered', tip: 'Catch leaks under sinks, near the water heater, or the laundry area early.' },
      { id: 'temperature', label: 'Temperature changes', icon: '🌡', summary: 'When temperature crosses a threshold', tip: 'Trigger cooling or an alert when a room gets too hot or a fridge too warm.' },
      { id: 'lock', label: 'Lock used', icon: '🔐', summary: 'When a smart lock is unlocked', tip: 'Know when a smart lock is used, and by which code, to log family or staff entry.' },
      { id: 'presence-arrive', label: 'Person arrives / leaves', icon: '📍', summary: 'Based on phone location', tip: 'Home Assistant uses your phone’s GPS or Wi-Fi to know who is home — perfect for welcome-home scenes.', more: true },
      { id: 'humidity', label: 'Humidity threshold', icon: '💦', summary: 'When humidity is high or low', tip: 'Run a dehumidifier or bathroom fan automatically when humidity climbs.', more: true },
      { id: 'power', label: 'Power usage spike', icon: '⚡', summary: 'From energy monitoring', tip: 'Detect when an appliance turns on or draws unusual power using smart plugs or energy meters.', more: true },
      { id: 'button', label: 'Button / switch pressed', icon: '🔘', summary: 'Physical or smart button', tip: 'One button can run a whole scene — single, double, and long-press can each do something different.', more: true },
      { id: 'smoke', label: 'Smoke / CO detected', icon: '🔥', summary: 'From safety sensors', tip: 'Sound alarms, unlock doors, and turn on lights automatically during an emergency.', more: true },
      { id: 'window', label: 'Window opens', icon: '🪟', summary: 'Contact sensor', tip: 'Pause the AC when a window opens, or alert you if one is left open at night.', more: true },
      { id: 'doorbell', label: 'Doorbell pressed', icon: '🔔', summary: 'Smart doorbell', tip: 'Announce visitors on speakers, snapshot the camera, and send a phone notification.', more: true },
      { id: 'device-online', label: 'Device online / offline', icon: '📶', summary: 'Connectivity change', tip: 'Get alerted if a critical device like a camera or router drops offline.', more: true },
      { id: 'weather', label: 'Weather changes', icon: '🌧', summary: 'Forecast or conditions', tip: 'Close blinds before a storm or get reminded to bring in cushions when rain is forecast.', more: true },
      { id: 'media-start', label: 'Media starts playing', icon: '🎬', summary: 'TV or speaker activity', tip: 'Dim the lights automatically when you start a movie on the TV.', more: true }
    ],
    actions: [
      { id: 'light-on', label: 'Turn on lights', icon: '💡', summary: 'Switch lights on in selected rooms', tip: 'Pick rooms and even set brightness or color in the next step.' },
      { id: 'light-off', label: 'Turn off lights', icon: '🔅', summary: 'Switch lights off', tip: 'Turn off one room or the whole house in a single step.' },
      { id: 'lock', label: 'Lock / Unlock door', icon: '🔒', summary: 'Control a smart lock', tip: 'Auto-lock doors at night or unlock for arriving family.' },
      { id: 'ac', label: 'Set AC temperature', icon: '❄', summary: 'Adjust air conditioning', tip: 'Set a target temperature, or change mode between cool, fan, and off.' },
      { id: 'notify', label: 'Send notification', icon: '📱', summary: 'WhatsApp or phone alert', tip: 'Send a WhatsApp or phone alert with a custom message.' },
      { id: 'camera', label: 'Start camera recording', icon: '📷', summary: 'Record or snapshot from camera', tip: 'Record a clip or grab a snapshot and attach it to a notification.' },
      { id: 'valve', label: 'Close water valve', icon: '🚰', summary: 'Shut off water supply', tip: 'Shut off the main water supply instantly when a leak is found.' },
      { id: 'scene', label: 'Activate scene', icon: '✨', summary: 'Run a preset scene like Good Night', tip: 'Run a saved scene like “Good Night” or “Movie Time” that sets many devices at once.' },
      { id: 'light-color', label: 'Set light color / brightness', icon: '🎨', summary: 'Dim or change color', tip: 'Set warm dim light in the evening or bright white for cleaning — automatically.', more: true },
      { id: 'speaker-tts', label: 'Announce on speaker', icon: '🔊', summary: 'Text-to-speech', tip: 'Home Assistant can speak announcements like “The laundry is done” on any smart speaker.', more: true },
      { id: 'blinds', label: 'Open / close blinds', icon: '🧵', summary: 'Motorized shades', tip: 'Open blinds at sunrise and close them at sunset for privacy and energy savings.', more: true },
      { id: 'thermostat-mode', label: 'Change thermostat mode', icon: '🔵', summary: 'Cool / heat / eco', tip: 'Switch to eco mode when everyone leaves and comfort mode when someone returns.', more: true },
      { id: 'alarm', label: 'Arm / disarm alarm', icon: '🛡', summary: 'Security system', tip: 'Arm the alarm automatically at night or when the last person leaves home.', more: true },
      { id: 'run-script', label: 'Run a script', icon: '📜', summary: 'Custom sequence', tip: 'Scripts chain several steps together — like a “Leaving Home” routine with one tap.', more: true },
      { id: 'delay', label: 'Wait / delay', icon: '⏳', summary: 'Pause between steps', tip: 'Wait a few minutes before turning lights back off, e.g. after motion stops.', more: true },
      { id: 'outlet', label: 'Toggle outlet / switch', icon: '🔌', summary: 'Smart plug', tip: 'Cut power to devices like a water heater or coffee maker on a schedule.', more: true },
      { id: 'vacuum', label: 'Start robot vacuum', icon: '🤖', summary: 'Cleaning routine', tip: 'Send the vacuum out while you’re away, then dock automatically when done.', more: true },
      { id: 'email', label: 'Send email / log', icon: '✉', summary: 'Record an event', tip: 'Keep a log or email a record — useful for rentals and property managers.', more: true }
    ]
  };

  var ROOMS = ['Entrance', 'Living Room', 'Kitchen', 'Bedroom', 'Bathroom', 'Garage', 'Driveway', 'Outdoor', 'Office', 'Pool Area'];

  var state = {
    automations: [],
    selectedAutomationId: null,
    selectedNode: null,
    addMode: null,
    zoom: 100,
    showMore: { triggers: false, actions: false }
  };

  function uid() {
    return 'ha-' + Math.random().toString(36).slice(2, 9);
  }

  function qs(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function createAutomation(name) {
    var auto = {
      id: uid(),
      name: name || 'My Automation ' + (state.automations.length + 1),
      trigger: null,
      actions: []
    };
    state.automations.push(auto);
    state.selectedAutomationId = auto.id;
    return auto;
  }

  function getAutomation(id) {
    return state.automations.find(function (a) { return a.id === id; });
  }

  function createNode(type, libItem) {
    return {
      id: uid(),
      type: type,
      libId: libItem.id,
      label: libItem.label,
      summary: libItem.summary,
      room: '',
      time: '',
      value: '',
      notifyVia: 'WhatsApp'
    };
  }

  function prefillFromQuery() {
    var template = qs('template');
    if (template === 'exterior-lights-motion' || template === 'exterior-lights-motion') {
      var a = createAutomation('Exterior lights on motion');
      a.trigger = createNode('trigger', LIBRARY.triggers[0]);
      a.trigger.room = 'Driveway';
      a.actions.push(createNode('action', LIBRARY.actions[0]));
      a.actions[0].room = 'Outdoor';
    } else if (template === 'valve-shutoff-leak' || template === 'leak-alert-manager') {
      var b = createAutomation('Leak alert & shutoff');
      b.trigger = createNode('trigger', LIBRARY.triggers[4]);
      b.actions.push(createNode('action', LIBRARY.actions[4]));
      b.actions.push(createNode('action', LIBRARY.actions[6]));
    } else if (qs('device')) {
      createAutomation('Device automation plan');
    } else if (state.automations.length === 0) {
      createAutomation('My first automation');
    }
  }

  function esc(s) {
    var d = document.createElement('div');
    d.textContent = s || '';
    return d.innerHTML;
  }

  function libItemHtml(type, item) {
    return '<button type="button" class="ha-library-item" data-lib-type="' + type + '" data-lib-id="' + item.id + '"' +
      ' data-tip-title="' + esc(item.label) + '" data-tip="' + esc(item.tip || item.summary) + '">' +
      '<span class="ha-library-icon ' + type.slice(0, -1) + '">' + item.icon + '</span>' +
      '<span class="ha-library-item-text">' +
      '<span class="ha-library-item-label">' + esc(item.label) + '</span>' +
      '<span class="ha-library-item-sub">' + esc(item.summary) + '</span>' +
      '</span></button>';
  }

  function renderLibrary(filter) {
    var q = (filter || '').toLowerCase();

    function matches(item) {
      return !q || item.label.toLowerCase().indexOf(q) !== -1 ||
        (item.summary && item.summary.toLowerCase().indexOf(q) !== -1);
    }

    function category(type, list, title, moreLabel) {
      if (q) {
        var found = list.filter(matches);
        if (!found.length) return '';
        return '<div class="ha-library-category"><div class="ha-library-category-title">' + title + '</div>' +
          found.map(function (i) { return libItemHtml(type, i); }).join('') + '</div>';
      }

      var core = list.filter(function (i) { return !i.more; });
      var more = list.filter(function (i) { return i.more; });
      var html = '<div class="ha-library-category"><div class="ha-library-category-title">' + title + '</div>' +
        core.map(function (i) { return libItemHtml(type, i); }).join('');

      if (more.length) {
        var expanded = state.showMore[type];
        html += '<button type="button" class="ha-library-more" data-more-toggle="' + type + '" aria-expanded="' + expanded + '"' +
          ' data-tip="Browse more examples of what Home Assistant can do, then click one to add it.">' +
          (expanded ? '− Hide examples' : '+ ' + moreLabel) + '</button>';
        if (expanded) {
          html += '<div class="ha-library-more-items">' +
            '<p class="ha-library-more-note">Examples of what\u2019s possible with Home Assistant</p>' +
            more.map(function (i) { return libItemHtml(type, i); }).join('') + '</div>';
        }
      }

      html += '</div>';
      return html;
    }

    return category('triggers', LIBRARY.triggers, 'Triggers — When', 'More Triggers') +
      category('actions', LIBRARY.actions, 'Actions — Then do', 'More Actions');
  }

  function nodeHtml(node) {
    if (!node) return '';
    var sel = state.selectedNode && state.selectedNode.id === node.id ? ' selected' : '';
    return '<div class="ha-flow-node ' + node.type + sel + '" data-node-id="' + node.id + '">' +
      '<div class="ha-node-type ' + node.type + '">' + node.type + '</div>' +
      '<div class="ha-node-title">' + esc(node.label) + '</div>' +
      '<div class="ha-node-summary">' + esc(buildNodeSummary(node)) + '</div></div>';
  }

  function buildNodeSummary(node) {
    var parts = [];
    if (node.room) parts.push(node.room);
    if (node.time) parts.push(node.time);
    if (node.value) parts.push(node.value);
    if (node.notifyVia && node.libId === 'notify') parts.push('via ' + node.notifyVia);
    return parts.length ? parts.join(' · ') : node.summary;
  }

  function renderAutomationCard(auto) {
    var sel = state.selectedAutomationId === auto.id ? ' selected' : '';

    var actionsHtml = auto.actions.length
      ? auto.actions.map(function (n, i) {
          return (i > 0 ? '<div class="ha-flow-connector"></div>' : '') + nodeHtml(n);
        }).join('')
      : '';

    return '<div class="ha-automation-card' + sel + '" data-auto-id="' + auto.id + '">' +
      '<div class="ha-automation-card-header">' +
      '<input type="text" value="' + esc(auto.name) + '" data-auto-name="' + auto.id + '" aria-label="Automation name" data-tip="Give this automation a clear name, like ‘Porch lights at night’.">' +
      '<button type="button" class="ha-card-delete" data-delete-auto="' + auto.id + '" title="Delete automation">&times;</button></div>' +
      '<div class="ha-flow-column">' +
      '<div class="ha-flow-section-label" data-tip="The event that starts this automation. Pick one trigger.">When</div>' +
      (auto.trigger ? nodeHtml(auto.trigger) : '<button type="button" class="ha-add-node-btn" data-add="trigger" data-auto="' + auto.id + '" data-tip="Choose what kicks things off — like motion, a time, or a door opening.">+ Add trigger</button>') +
      '<div class="ha-flow-connector"></div>' +
      '<div class="ha-flow-section-label" data-tip="What should happen when the trigger fires. Add as many actions as you like.">Then do</div>' +
      actionsHtml +
      '<button type="button" class="ha-add-node-btn" data-add="action" data-auto="' + auto.id + '" data-tip="Add what the automation should do — turn on lights, send an alert, lock a door, and more.">+ Add action</button>' +
      '</div></div>';
  }

  function renderCanvas() {
    if (!state.automations.length) {
      return '<div class="ha-canvas-empty"><h4>Build your first automation</h4><p class="body">Click a block on the left, or add a new automation to get started.<br>When something happens → then do something.</p></div>';
    }
    return state.automations.map(renderAutomationCard).join('') +
      '<div class="ha-canvas-controls">' +
      '<button type="button" class="ha-toolbar-btn" id="ha-zoom-out">−</button>' +
      '<span class="ha-zoom-label" id="ha-zoom-label">' + state.zoom + '%</span>' +
      '<button type="button" class="ha-toolbar-btn" id="ha-zoom-in">+</button>' +
      '<button type="button" class="ha-toolbar-btn primary ha-add-automation-btn">+ New Automation</button></div>';
  }

  function renderInspector() {
    if (!state.selectedNode) {
      return '<div class="ha-inspector-empty"><p>Select a trigger or action on the canvas to configure it.</p></div>';
    }
    var n = state.selectedNode;
    var roomField = '<div class="ha-field"><label>Room / Zone</label><select data-field="room">' +
      '<option value="">Select room...</option>' +
      ROOMS.map(function (r) { return '<option value="' + r + '"' + (n.room === r ? ' selected' : '') + '>' + r + '</option>'; }).join('') +
      '</select></div>';

    var timeField = '<div class="ha-field"><label>Time</label><input type="time" data-field="time" value="' + esc(n.time) + '"></div>';
    var valueField = '<div class="ha-field"><label>Details</label><input type="text" data-field="value" value="' + esc(n.value) + '" placeholder="e.g. 22°C, after 10 PM"></div>';

    var notifyField = n.libId === 'notify'
      ? '<div class="ha-field"><label>Notify via</label><select data-field="notifyVia"><option' + (n.notifyVia === 'WhatsApp' ? ' selected' : '') + '>WhatsApp</option><option' + (n.notifyVia === 'Phone' ? ' selected' : '') + '>Phone</option><option' + (n.notifyVia === 'Dashboard' ? ' selected' : '') + '>Dashboard</option></select></div>'
      : '';

    return '<div class="ha-inspector-form">' +
      '<h4>' + esc(n.label) + '</h4>' +
      '<p class="ha-inspector-desc">' + esc(n.summary) + '</p>' +
      roomField + timeField + valueField + notifyField +
      '</div>' +
      '<div class="ha-inspector-actions">' +
      '<button type="button" class="ha-toolbar-btn" id="ha-delete-node" style="color:#f84343;border-color:#f8434366">Remove block</button></div>';
  }

  function render() {
    var root = document.getElementById('ha-automation-builder');
    if (!root) return;

    var library = root.querySelector('.ha-library-scroll');
    var canvas = root.querySelector('.ha-builder-canvas');
    var inspector = root.querySelector('.ha-builder-inspector');
    var count = root.querySelector('#ha-auto-count');

    var searchInput = root.querySelector('.ha-panel-search input');
    if (library) library.innerHTML = renderLibrary(searchInput ? searchInput.value : '');
    if (canvas) {
      canvas.innerHTML = renderCanvas();
      canvas.style.transform = 'scale(' + (state.zoom / 100) + ')';
      canvas.style.transformOrigin = 'top center';
    }
    if (inspector) inspector.innerHTML = renderInspector();
    if (count) count.textContent = state.automations.length + ' automation' + (state.automations.length !== 1 ? 's' : '');

    var libHeader = root.querySelector('.ha-builder-library .ha-panel-header');
    if (libHeader) {
      libHeader.textContent = state.addMode
        ? 'Choose a ' + state.addMode.type + ' block'
        : 'Block Library';
    }

    var status = root.querySelector('#ha-save-status');
    if (status) status.textContent = 'Draft saved locally';
  }

  function findNodeById(nodeId) {
    for (var i = 0; i < state.automations.length; i++) {
      var a = state.automations[i];
      if (a.trigger && a.trigger.id === nodeId) return { auto: a, node: a.trigger, list: 'trigger' };
      for (var j = 0; j < a.actions.length; j++) {
        if (a.actions[j].id === nodeId) return { auto: a, node: a.actions[j], list: 'actions', index: j };
      }
    }
    return null;
  }

  function addLibraryItem(type, libId, autoId) {
    var list = LIBRARY[type];
    var item = list.find(function (i) { return i.id === libId; });
    if (!item) return;
    var auto = getAutomation(autoId || state.selectedAutomationId);
    if (!auto) {
      auto = createAutomation();
    }
    var node = createNode(type === 'triggers' ? 'trigger' : 'action', item);
    if (type === 'triggers') auto.trigger = node;
    else auto.actions.push(node);
    state.selectedAutomationId = auto.id;
    state.selectedNode = node;
    state.addMode = null;
    saveDraft();
    render();
  }

  function saveDraft() {
    try {
      localStorage.setItem('melior_ha_builder_draft', JSON.stringify(state.automations));
    } catch (e) { /* ignore */ }
  }

  function loadDraft() {
    try {
      var raw = localStorage.getItem('melior_ha_builder_draft');
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) state.automations = parsed;
      }
    } catch (e) { /* ignore */ }
  }

  function buildQuotePayload(formData) {
    return {
      customer: {
        name: formData.get('name'),
        email: formData.get('email'),
        whatsapp: formData.get('whatsapp'),
        location: formData.get('location')
      },
      automations: state.automations.map(function (a) {
        return {
          name: a.name,
          trigger: a.trigger ? { label: a.trigger.label, room: a.trigger.room, time: a.trigger.time, value: a.trigger.value } : null,
          actions: a.actions.map(function (act) { return { label: act.label, room: act.room, time: act.time, value: act.value, notifyVia: act.notifyVia }; })
        };
      }),
      notes: formData.get('notes') || '',
      preferredTimeline: formData.get('preferredTimeline') || '',
      existingSmartDevices: formData.get('existingSmartDevices') || '',
      createdAt: new Date().toISOString(),
      status: 'New'
    };
  }

  function submitQuote(payload) {
    console.log('[Melior HA Builder] Quote request:', payload);
    try {
      var stored = JSON.parse(localStorage.getItem('melior_quote_requests') || '[]');
      stored.push(payload);
      localStorage.setItem('melior_quote_requests', JSON.stringify(stored));
    } catch (e) { /* ignore */ }
    return Promise.resolve({ success: true });
  }

  function showSubmitModal() {
    var overlay = document.getElementById('ha-submit-modal');
    if (overlay) overlay.classList.remove('hidden');
  }

  function hideSubmitModal() {
    var overlay = document.getElementById('ha-submit-modal');
    if (overlay) overlay.classList.add('hidden');
  }

  function setupTooltips() {
    var tip = document.createElement('div');
    tip.className = 'ha-tooltip';
    tip.setAttribute('role', 'tooltip');
    document.body.appendChild(tip);
    var current = null;

    function position(el) {
      var r = el.getBoundingClientRect();
      var tr = tip.getBoundingClientRect();
      var top = r.top - tr.height - 10;
      var left = r.left + r.width / 2 - tr.width / 2;
      if (top < 8) top = r.bottom + 10;
      if (left < 8) left = 8;
      if (left + tr.width > window.innerWidth - 8) left = window.innerWidth - tr.width - 8;
      tip.style.top = top + 'px';
      tip.style.left = left + 'px';
    }

    function show(el) {
      var text = el.getAttribute('data-tip');
      if (!text) return;
      var title = el.getAttribute('data-tip-title');
      tip.innerHTML = (title ? '<span class="ha-tooltip-title">' + esc(title) + '</span>' : '') +
        '<span class="ha-tooltip-text">' + esc(text) + '</span>';
      tip.classList.add('visible');
      current = el;
      position(el);
    }

    function hide() {
      tip.classList.remove('visible');
      current = null;
    }

    document.addEventListener('mouseover', function (e) {
      var el = e.target.closest('[data-tip]');
      if (el && el !== current) show(el);
    });
    document.addEventListener('mouseout', function (e) {
      var el = e.target.closest('[data-tip]');
      if (el && (!e.relatedTarget || !el.contains(e.relatedTarget))) hide();
    });
    document.addEventListener('focusin', function (e) {
      var el = e.target.closest('[data-tip]');
      if (el) show(el);
    });
    document.addEventListener('focusout', hide);
    window.addEventListener('scroll', function () { if (current) position(current); }, true);
  }

  function init() {
    loadDraft();
    if (!state.automations.length) prefillFromQuery();
    if (state.automations.length && !state.selectedAutomationId) {
      state.selectedAutomationId = state.automations[0].id;
    }
    render();
    setupTooltips();

    var root = document.getElementById('ha-automation-builder');
    if (!root) return;

    root.addEventListener('input', function (e) {
      if (e.target.matches('[data-auto-name]')) {
        var auto = getAutomation(e.target.getAttribute('data-auto-name'));
        if (auto) { auto.name = e.target.value; saveDraft(); }
      }
      if (e.target.closest('.ha-inspector-form') && state.selectedNode) {
        var field = e.target.getAttribute('data-field');
        if (field) {
          state.selectedNode[field] = e.target.value;
          saveDraft();
          render();
        }
      }
      if (e.target.closest('.ha-panel-search')) render();
    });

    root.addEventListener('click', function (e) {
      var moreToggle = e.target.closest('[data-more-toggle]');
      if (moreToggle) {
        var mt = moreToggle.getAttribute('data-more-toggle');
        state.showMore[mt] = !state.showMore[mt];
        render();
        return;
      }

      var libBtn = e.target.closest('[data-lib-type]');
      if (libBtn) {
        var mode = state.addMode;
        addLibraryItem(libBtn.getAttribute('data-lib-type'), libBtn.getAttribute('data-lib-id'), mode ? mode.autoId : null);
        return;
      }

      var addBtn = e.target.closest('[data-add]');
      if (addBtn) {
        state.addMode = { type: addBtn.getAttribute('data-add'), autoId: addBtn.getAttribute('data-auto') };
        state.selectedAutomationId = addBtn.getAttribute('data-auto');
        var libHeader = root.querySelector('.ha-builder-library .ha-panel-header');
        if (libHeader) {
          libHeader.textContent = 'Choose a ' + addBtn.getAttribute('data-add') + ' block';
          libHeader.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        render();
        return;
      }

      var nodeEl = e.target.closest('[data-node-id]');
      if (nodeEl) {
        var found = findNodeById(nodeEl.getAttribute('data-node-id'));
        if (found) {
          state.selectedNode = found.node;
          state.selectedAutomationId = found.auto.id;
          render();
        }
        return;
      }

      var cardEl = e.target.closest('[data-auto-id]');
      if (cardEl && !e.target.closest('[data-node-id]') && !e.target.matches('input')) {
        state.selectedAutomationId = cardEl.getAttribute('data-auto-id');
        state.selectedNode = null;
        render();
        return;
      }

      if (e.target.closest('[data-delete-auto]')) {
        var delId = e.target.closest('[data-delete-auto]').getAttribute('data-delete-auto');
        state.automations = state.automations.filter(function (a) { return a.id !== delId; });
        if (state.selectedAutomationId === delId) {
          state.selectedAutomationId = state.automations[0] ? state.automations[0].id : null;
          state.selectedNode = null;
        }
        saveDraft();
        render();
        return;
      }

      if (e.target.closest('.ha-add-automation-btn')) {
        createAutomation();
        saveDraft();
        render();
        return;
      }

      if (e.target.id === 'ha-zoom-in') {
        state.zoom = Math.min(120, state.zoom + 10);
        render();
        return;
      }

      if (e.target.id === 'ha-zoom-out') {
        state.zoom = Math.max(70, state.zoom - 10);
        render();
        return;
      }

      if (e.target.id === 'ha-delete-node' && state.selectedNode) {
        var info = findNodeById(state.selectedNode.id);
        if (info) {
          if (info.list === 'trigger') info.auto.trigger = null;
          else info.auto.actions.splice(info.index, 1);
          state.selectedNode = null;
          saveDraft();
          render();
        }
        return;
      }

      if (e.target.id === 'ha-submit-plan') {
        if (!state.automations.length || !state.automations.some(function (a) { return a.trigger && a.actions.length; })) {
          alert('Add at least one automation with a trigger and one action before submitting.');
          return;
        }
        showSubmitModal();
        return;
      }
    });

    var modal = document.getElementById('ha-submit-modal');
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal || e.target.id === 'ha-modal-cancel') hideSubmitModal();
      });

      var form = document.getElementById('ha-submit-form');
      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          if (!form.checkValidity()) { form.reportValidity(); return; }
          var payload = buildQuotePayload(new FormData(form));
          submitQuote(payload).then(function () {
            hideSubmitModal();
            form.reset();
            document.getElementById('ha-submit-success').classList.remove('hidden');
          });
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
