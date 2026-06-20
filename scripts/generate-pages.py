#!/usr/bin/env python3
"""Generate Melior static HTML pages from templates."""

import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

def prefix(depth):
    return "../" * depth if depth else ""

def p(depth, *parts):
    return prefix(depth) + "/".join(parts)

def nav_html(depth, active=""):
    pre = prefix(depth)
    sp = pre + "services/"
    sh = pre + "smart-home-automation/"
    fm = pre + "fleet-management/"

    def ac(page):
        return ' aria-current="page" class="footer-link w--current"' if active == page else ' class="footer-link"'
    def ac_nav(page):
        return ' aria-current="page" class="individual-nav-link w-inline-block w--current"' if active == page else ' class="individual-nav-link w-inline-block"'
    def ac_nav_link(page):
        return ' aria-current="page" class="nav-link w--current"' if active == page else ' class="nav-link"'

    logo_attr = f' href="{pre}index.html" aria-current="page" class="nlogowrap w-inline-block w--current"' if active == "home" else f' href="{pre}index.html" class="nlogowrap w-inline-block"'

    return f'''    <div class="nav-bar-section">
      <div class="w-layout-blockcontainer container relative hasbgcolour w-container">
        <div class="nnavbarwrap">
          <a{logo_attr}><img src="{pre}images/Melior_2.svg" loading="lazy" alt="Melior"></a>
          <div class="nlinkswrap">
            <a href="{pre}about.html"{ac_nav("about")}>
              <div>About</div>
              <div class="div-block-3"></div>
            </a>
            <div data-w-id="5e4be822-818a-5fab-51f2-e1634c89abe3" class="individual-nav-link">
              <div class="div-block-2">
                <div>Services</div><img src="{pre}images/chevron-down.svg" loading="lazy" alt="" class="image-3">
              </div>
              <div class="div-block-3"></div>
            </div>
            <a href="{sh}index.html"{ac_nav("smart-home")}>
              <div>Smart Home</div>
              <div class="div-block-3"></div>
            </a>
            <a href="{fm}index.html"{ac_nav("fleet")}>
              <div>Fleet</div>
              <div class="div-block-3"></div>
            </a>
            <a href="{pre}portfolio.html"{ac_nav("portfolio")}>
              <div>Portfolio</div>
              <div class="div-block-3"></div>
            </a>
            <a href="{pre}blog.html"{ac_nav("blog")}>
              <div>Blog</div>
              <div class="div-block-3"></div>
            </a>
            <a href="#contact-section" class="individual-nav-link w-inline-block">
              <div>Contact</div>
              <div class="div-block-3"></div>
            </a>
          </div>
          <div class="nctawrap">
            <a href="https://calendar.app.google/mjyPcT8CxX9z1rri7" target="_blank" class="buttom-custom-wrap w-inline-block">
              <div class="button-left small">
                <div class="body bold">Schedule A Call</div>
              </div>
              <div class="button-separator"></div>
              <div class="button-right small"><img src="{pre}images/send.svg" loading="lazy" alt="A mail arrow icon."></div>
            </a>
          </div>
        </div>
        <div class="absolute">
          <div class="cta-wrap nav">
            <div class="innergrid melior-nav-expanded">
              <div class="service-heading">
                <a href="{sp}software-development.html" class="nav-link-heading">Software Development</a>
              </div>
              <div class="service-heading">
                <a href="{sp}artificial-intelligence.html" class="nav-link-heading">Artificial Intelligence</a>
              </div>
              <div class="service-heading">
                <a href="{sp}consultancy.html" class="nav-link-heading">Consultancy</a>
              </div>
              <div class="service-heading">
                <a href="{sp}home-automation.html" class="nav-link-heading">Smart Home Automation</a>
              </div>
              <div class="service-heading">
                <a href="{sp}fleet-management.html" class="nav-link-heading">Fleet Management</a>
              </div>
              <a href="{sp}software-development.html#uiux-design" class="individual-link-nav w-inline-block"><img src="{pre}images/uiux.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>UI/UX Design</div></div></a>
              <a href="{sp}artificial-intelligence.html#assessment-training-implementation-strategy" class="individual-link-nav w-inline-block"><img src="{pre}images/ai-assess-train.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Assessment, Training &amp; Implementation</div></div></a>
              <a href="{sp}consultancy.html#research" class="individual-link-nav w-inline-block"><img src="{pre}images/research.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Research</div></div></a>
              <a href="{sh}index.html" class="individual-link-nav w-inline-block"><img src="{pre}images/ai-agents.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Smart Home Hub</div></div></a>
              <a href="{fm}index.html" class="individual-link-nav w-inline-block"><img src="{pre}images/activity.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Fleet Management Hub</div></div></a>
              <a href="{sp}software-development.html#website-development" class="individual-link-nav w-inline-block"><img src="{pre}images/web-dev.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Website Development</div></div></a>
              <a href="{sp}artificial-intelligence.html#ai-app-development" class="individual-link-nav w-inline-block"><img src="{pre}images/aiapp-dev.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>AI Application Development</div></div></a>
              <a href="{sp}consultancy.html#strategy" class="individual-link-nav w-inline-block"><img src="{pre}images/strategy.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Strategy</div></div></a>
              <a href="{sh}devices/index.html" class="individual-link-nav w-inline-block"><img src="{pre}images/cpu-1.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Supported Devices</div></div></a>
              <a href="{fm}gps-vehicle-tracking.html" class="individual-link-nav w-inline-block"><img src="{pre}images/activity.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>GPS Vehicle Tracking</div></div></a>
              <a href="{sp}software-development.html#web-mobile-app-development" class="individual-link-nav w-inline-block"><img src="{pre}images/webapp-dev.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Web &amp; Mobile App Development</div></div></a>
              <a href="{sp}artificial-intelligence.html#ai-agents-automation" class="individual-link-nav w-inline-block"><img src="{pre}images/ai-agents.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>AI Agents &amp; Automations</div></div></a>
              <a href="{sp}consultancy.html#training" class="individual-link-nav w-inline-block"><img src="{pre}images/training.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Training</div></div></a>
              <a href="{sh}automation-builder.html" class="individual-link-nav w-inline-block"><img src="{pre}images/codepen.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Automation Builder</div></div></a>
              <a href="{fm}rental-car-tracking.html" class="individual-link-nav w-inline-block"><img src="{pre}images/shopping-cart-1.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Rental Car Tracking</div></div></a>
              <a href="{sp}artificial-intelligence.html#ai-chatbots" class="individual-link-nav w-inline-block"><img src="{pre}images/ai-chatbots.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>AI Chatbots</div></div></a>
              <a href="{sh}packages.html" class="individual-link-nav w-inline-block"><img src="{pre}images/mage_notion.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Smart Home Packages</div></div></a>
              <a href="{fm}business-fleet-tracking.html" class="individual-link-nav w-inline-block"><img src="{pre}images/activity.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Business Fleet Tracking</div></div></a>
            </div>
          </div>
        </div>
        <div class="nav-container">
          <div class="nav-mid-wrap">
            <a href="{pre}index.html" class="w-inline-block"><img src="{pre}images/Melior_2.svg" loading="lazy" alt="" class="logo"></a>
            <div class="hamburger-wrap">
              <div data-w-id="6342fc0f-03d4-6820-e06e-82e901091c29" data-is-ix2-target="1" class="lottie-animation" data-animation-type="lottie" data-src="{pre}documents/8161-hamburger-menu-animation.json" data-loop="0" data-direction="1" data-autoplay="0" data-renderer="svg" data-default-duration="1.5" data-duration="0" data-loading="eager"></div>
            </div>
          </div>
          <div class="nav-menu-bg">
            <div class="nav-links-wrap">
              <a href="{pre}index.html"{ac_nav_link("home")}>Home</a>
              <a href="{pre}about.html"{ac_nav_link("about")}>About</a>
              <div class="nav-link">Services</div>
              <a href="{sp}software-development.html" class="nav-link">Software Development</a>
              <a href="{sp}artificial-intelligence.html" class="nav-link">AI</a>
              <a href="{sp}consultancy.html" class="nav-link">Consultancy</a>
              <a href="{sp}home-automation.html" class="nav-link">Home Automation</a>
              <a href="{sp}fleet-management.html" class="nav-link">Fleet Management</a>
              <a href="{sh}index.html"{ac_nav_link("smart-home")}>Smart Home Automation</a>
              <a href="{fm}index.html"{ac_nav_link("fleet")}>Fleet Management Hub</a>
              <a href="{pre}portfolio.html"{ac_nav_link("portfolio")}>Portfolio</a>
              <a href="{pre}blog.html"{ac_nav_link("blog")}>Blog</a>
              <a href="#contact-section" class="nav-link">Contact</a>
            </div>
            <div class="nav-bottom-links">
              <a href="mailto:hello@meliorlab.tech" class="email-link nav">hello@meliorlab.tech</a>
              <a href="tel:17587190323" class="footer-link black">+1 758 719 0323</a>
            </div>
          </div>
        </div>
      </div>
    </div>'''


def head_html(depth, title, description, extra_css=""):
    pre = prefix(depth)
    return f'''  <meta charset="utf-8">
  <title>{title}</title>
  <meta content="{description}" name="description">
  <meta content="{title}" property="og:title">
  <meta content="{description}" property="og:description">
  <meta content="{title}" name="twitter:title">
  <meta content="{description}" name="twitter:description">
  <meta property="og:type" content="website">
  <meta content="summary_large_image" name="twitter:card">
  <meta content="width=device-width, initial-scale=1" name="viewport">
  <meta content="dtEuhz9pFfmTDyF6q5zlp7VfoW414dp6baBgco5cetQ" name="google-site-verification">
  <link href="{pre}css/normalize.css" rel="stylesheet" type="text/css">
  <link href="{pre}css/webflow.css" rel="stylesheet" type="text/css">
  <link href="{pre}css/melior-revamped.webflow.css" rel="stylesheet" type="text/css">
  <link href="{pre}css/melior-pages.css" rel="stylesheet" type="text/css">
{extra_css}  <script type="text/javascript">!function(o,c){{var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}}(window,document);</script>
  <link href="{pre}images/favicon.png" rel="shortcut icon" type="image/x-icon">
  <link href="{pre}images/webclip.svg" rel="apple-touch-icon">
  <script async src="https://www.googletagmanager.com/gtag/js?id=UA-189673365-1"></script>
  <script type="text/javascript">window.dataLayer = window.dataLayer || [];function gtag(){{dataLayer.push(arguments);}}gtag('js', new Date());gtag('config', 'UA-189673365-1', {{'anonymize_ip': false}});</script>
  <style>
[text-split] {{opacity: 0;}}
html.w-editor [text-split] {{opacity: 1;}}
.word {{overflow: hidden; padding-bottom: 0.1em; margin-bottom: -0.1em; transform-origin: bottom;}}
#home-hero-glow {{position: absolute; transform: translate(-50%, -50%); pointer-events: none;}}
.innergrid.melior-nav-expanded {{grid-template-columns: repeat(5, 1fr);}}
@media screen and (max-width: 991px) {{.innergrid.melior-nav-expanded {{grid-template-columns: repeat(2, 1fr);}}}}
  </style>
  <script type="text/javascript">(function(c,l,a,r,i,t,y){{c[a]=c[a]||function(){{(c[a].q=c[a].q||[]).push(arguments)}};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);}})(window, document, "clarity", "script", "i1w4odyfxg");</script>'''


def contact_footer(depth, active="", wf_page="6393ec83fcb10453aceaf8c8"):
    pre = prefix(depth)
    sp = pre + "services/"

    def ac(page):
        return ' aria-current="page" class="footer-link w--current"' if active == page else ' class="footer-link"'

    return f'''      <div class="pre-footer-cta">
        <div class="section">
          <div class="container w-container">
            <div id="contact-section" class="cta-wrap">
              <div class="contact-left">
                <div class="contact-option-wrap">
                  <div class="contact-icon"><img src="{pre}images/mail-2.svg" loading="lazy" alt="" class="contact-sub-icon"></div>
                  <div class="contact-option-text">
                    <div class="body bold">Send us an email</div>
                    <div>Shoot us a direct email text here</div>
                    <a href="mailto:hello@meliorlab.tech?subject=Website%20Inquiry" class="email-link">hello@meliorlab.tech</a>
                  </div>
                </div>
                <div class="contact-option-wrap">
                  <div class="contact-icon"><img src="{pre}images/phone-call.svg" loading="lazy" alt="" class="contact-sub-icon"></div>
                  <div class="contact-option-text">
                    <div class="body bold">Call us directly</div>
                    <div>Mon - Fri 9AM - 5PM</div>
                    <a href="tel:17587339797" class="email-link">+1 (758) 733 9797</a>
                    <a href="tel:17587190323" class="email-link">+1 (758) 719 0323</a>
                  </div>
                </div>
                <div class="contact-option-wrap">
                  <div class="contact-icon"><img src="{pre}images/calendar-2.svg" loading="lazy" alt="" class="contact-sub-icon"></div>
                  <div class="contact-option-text">
                    <div class="body bold">Schedule a call</div>
                    <div>Schedule a meeting with us below</div>
                    <a href="https://calendar.app.google/mjyPcT8CxX9z1rri7" target="_blank" class="email-link">Click here to schedule a call</a>
                  </div>
                </div>
              </div>
              <div class="contact-right">
                <div class="contact-heading-wrap">
                  <h4 class="form-h4">Let&#x27;s Talk</h4>
                  <div class="body medium">Please fill out the form below to inquire about commencing a project with us. Alternatively, feel free to email us directly via <a href="mailto:hello@meliorlab.tech" class="email-link">hello@meliorlab.tech</a> or schedule a free 30-minute discovery call.</div>
                </div>
                <div class="form-block w-form">
                  <form id="email-form" name="email-form" data-name="Email Form" method="get" class="form" data-wf-page-id="{wf_page}" data-wf-element-id="dad62502-2800-057a-6067-b240aeb1e067">
                    <input class="form-input w-input" maxlength="256" name="Full-Name" placeholder="Full Name" type="text" required>
                    <input class="form-input w-input" maxlength="256" name="Email-Address" placeholder="Email Address" type="email" required>
                    <textarea placeholder="Tell us about your inquiry" maxlength="5000" name="field" class="form-input variable w-input"></textarea>
                    <input type="submit" class="form-submit-button w-button" value="Submit">
                  </form>
                  <div class="success-message w-form-done"><div class="form-success-text">Thank you for your submission! We will be in touch within the next 24 hours.</div></div>
                  <div class="w-form-fail"><div>Oops! Something went wrong while submitting the form.</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    <div class="footer-wrap">
      <div class="section">
        <div class="container w-container">
          <div class="footer-wrap-bottom">
            <div class="left-foot-wrap">
              <div class="top-link-wrap">
                <a href="{pre}index.html"{ac("home")}>Home</a>
                <a href="{pre}about.html"{ac("about")}>About</a>
                <a href="{sp}software-development.html" class="footer-link">Software Development</a>
                <a href="{sp}artificial-intelligence.html" class="footer-link">AI</a>
                <a href="{sp}consultancy.html" class="footer-link">Consultancy</a>
                <a href="{sp}home-automation.html" class="footer-link">Home Automation</a>
                <a href="{sp}fleet-management.html" class="footer-link">Fleet Management</a>
                <a href="{pre}portfolio.html" class="footer-link">Portfolio</a>
                <a href="{pre}blog.html" class="footer-link">Blog</a>
              </div>
              <div class="bottom-link-wrap">
                <a href="https://www.linkedin.com/company/meliorlab/" target="_blank" class="footer-link">LinkedIn</a>
                <a href="https://dribbble.com/meliorlab" target="_blank" class="footer-link">Dribbble</a>
                <a href="https://www.instagram.com/meliorlab/" target="_blank" class="footer-link">Instagram</a>
              </div>
            </div>
            <div class="footer-links">
              <a href="mailto:hello@meliorlab.tech?subject=Website%20Inquiry" class="blue">hello@meliorlab.tech</a>
              <a href="tel:17587339797" class="foot-links-wrap">+1 (758) 733-9797</a>
              <a href="tel:17587190323" class="foot-links-wrap">+1 (758) 719-0323</a>
              <div class="footer-location">44 Orchard Park, <br>Rodney Heights, St Lucia</div>
            </div>
          </div>
        </div>
      </div>
    </div>'''


def scripts_html(depth, extra=""):
    pre = prefix(depth)
    return f'''  <script src="https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=6393ec83fcb10405c3eaf8c7" type="text/javascript" crossorigin="anonymous"></script>
  <script src="{pre}js/webflow.js" type="text/javascript"></script>
  <script src="https://unpkg.com/split-type"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.3/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.3/ScrollTrigger.min.js"></script>
{extra}  <script>
window.addEventListener("DOMContentLoaded", function() {{
  if (typeof SplitType !== "undefined") {{
    new SplitType("[text-split]", {{ types: "words, chars", tagName: "span" }});
    gsap.set("[text-split]", {{ opacity: 1 }});
  }}
  var circle = document.getElementById('home-hero-glow');
  if (circle) {{
    document.addEventListener('mousemove', function(e) {{
      var vw = window.innerWidth, vh = window.innerHeight;
      var cx = Math.max(0, Math.min(e.pageX - circle.offsetWidth/2, vw - circle.offsetWidth));
      var cy = Math.max(0, Math.min(e.pageY - circle.offsetHeight/2, vh - circle.offsetHeight));
      circle.style.left = cx + 'px'; circle.style.top = cy + 'px';
    }});
  }}
}});
  </script>'''


def hero_section(pre, h1, intro, primary_cta=None, primary_href="#", secondary_cta=None, secondary_href="#"):
    primary = ""
    if primary_cta:
        primary = f'''<a href="{primary_href}" class="buttom-custom-wrap w-inline-block"><div class="button-left"><div class="body bold">{primary_cta}</div></div><div class="button-separator"></div><div class="button-right"><img src="{pre}images/send.svg" loading="lazy" alt=""></div></a>'''
    secondary = ""
    if secondary_cta:
        secondary = f'''<a href="{secondary_href}" class="buttom-custom-wrap white w-inline-block"><div class="button-left"><div class="body bold black">{secondary_cta}</div></div></a>'''
    ctas = f'<div class="melior-hero-dual-cta">{primary}{secondary}</div>' if primary or secondary else ""
    return f'''      <div class="section_hero">
        <div class="hero-bg">
          <div class="hero-contents">
            <div class="w-layout-blockcontainer container w-container">
              <div class="hero-heading">
                <h1><strong>{h1}</strong></h1>
                <div>{intro}</div>
                {ctas}
              </div>
            </div>
          </div>
        </div>
        <div id="home-hero-glow" class="hero-glow"></div>
      </div>'''


def page_wrapper_open(nav, active):
    return f'''<!DOCTYPE html>
<html data-wf-page="6393ec83fcb10453aceaf8c8" data-wf-site="6393ec83fcb10405c3eaf8c7" lang="en">
<head>
{{head}}
</head>
<body>
  <div class="page-wrapper">
{nav}
    <div class="main-wrapper">
{{content}}
{{contact_footer}}
  </div>
{{scripts}}
</body>
</html>'''


def write_page(path, head, nav, content, contact, scripts):
    html = page_wrapper_open(nav, "")
    html = html.replace("{head}", head).replace("{content}", content).replace("{contact_footer}", contact).replace("{scripts}", scripts)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(html, encoding="utf-8")
    print(f"Created {path.relative_to(ROOT)}")


def service_section(title, body, use_cases, section_id):
    tabs = ""
    tab_menu = ""
    for i, uc in enumerate(use_cases[:3], 1):
        current = " w--current" if i == 1 else ""
        active = " w--tab-active" if i == 1 else ""
        tab_menu += f'<a data-w-tab="Tab {i}" class="tab white w-inline-block w-tab-link{current}"><div>{uc["label"]}</div></a>'
        tabs += f'<div data-w-tab="Tab {i}" class="tab-content w-tab-pane{active}"><p>{uc["text"]}</p></div>'
    return f'''      <div id="{section_id}">
        <section class="section gr2">
          <div class="w-layout-blockcontainer container w-container">
            <h3 class="text-align-center">{title}</h3>
            <div class="service-wrap">
              <div class="services-cards-broad">
                <div>{body}</div>
                <div class="extra-bold">Use Cases</div>
                <div class="tab-selector-wrap">
                  <div data-current="Tab 1" class="w-tabs">
                    <div class="tabs-menu w-tab-menu">{tab_menu}</div>
                    <div class="tabs-wrap-parent w-tab-content">{tabs}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>'''


def generate_service_home_automation():
    depth = 1
    pre = prefix(depth)
    sh = pre + "smart-home-automation/"
    sp = pre + "services/"
    nav = nav_html(depth, "smart-home")
    head = head_html(depth,
        "Smart Home Automation Services in Saint Lucia | Melior",
        "Design, install, and support smart home and smart building automation using Home Assistant for homes, villas, offices, and commercial spaces in Saint Lucia and the Caribbean.")
    content = hero_section(pre,
        "Smart Home &amp; Building Automation",
        "Smart automation for homes, villas, offices, and commercial spaces using reliable, privacy-conscious systems powered by Home Assistant. Melior helps clients design, install, configure, automate, and support connected environments.",
        "Build Your Smart Automation Plan", sh + "automation-builder.html",
        "View Supported Devices", sh + "devices/index.html")
    content += service_section("What We Automate",
        "From smart lighting and access control to leak detection, climate control, and custom dashboards—we connect devices into practical automations that improve security, comfort, and energy efficiency.",
        [{"label": "Residential", "text": "Homes and apartments with lighting, access, and comfort automations."},
         {"label": "Villas & Rentals", "text": "Guest access, checkout routines, leak alerts, and property manager notifications."},
         {"label": "Commercial", "text": "Offices, schools, restaurants, and small buildings with staff-friendly dashboards."}],
        "what-we-automate")
    content += f'''      <section class="section gr3">
        <div class="w-layout-blockcontainer container w-container">
          <h3 class="text-align-center">Service Areas</h3>
          <div class="melior-section-intro body">Smart lighting, plugs, locks, cameras, doorbells, motion and door/window sensors, leak detection, smart water valves, AC control, energy monitoring, voice control, curtains, dashboards, alerts, and ongoing support.</div>
          <div class="melior-internal-links">
            <a href="{sh}index.html">Smart Home Automation Hub</a>
            <a href="{sh}devices/index.html">Supported Devices</a>
            <a href="{sh}automation-builder.html">Automation Builder</a>
            <a href="{sh}packages.html">Smart Home Packages</a>
          </div>
        </div>
      </section>'''
    write_page(ROOT / "services/home-automation.html", head, nav, content, contact_footer(depth), scripts_html(depth))


def generate_service_fleet_management():
    depth = 1
    pre = prefix(depth)
    fm = pre + "fleet-management/"
    nav = nav_html(depth, "fleet")
    head = head_html(depth,
        "Fleet Management & GPS Vehicle Tracking | Melior",
        "Vehicle tracking and fleet visibility for Caribbean businesses. Real-time GPS tracking, geofencing, alerts, and reporting with installation and support from Melior.")
    content = hero_section(pre,
        "Fleet Management &amp; Vehicle Tracking",
        "Vehicle tracking and fleet visibility for businesses that need to monitor vehicles, reduce misuse, improve accountability, and manage operations more efficiently across Saint Lucia and the Caribbean.",
        "Request a Fleet Tracking Consultation", "#contact-section",
        "Explore Fleet Management Solutions", fm + "index.html")
    content += service_section("Core Capabilities",
        "Melior helps businesses implement GPS vehicle tracking with route history, geofencing, driver behaviour alerts, fleet reports, maintenance reminders, and optional remote immobilisation, where legally and safely appropriate.",
        [{"label": "Rental Fleets", "text": "Monitor rental vehicles, geofencing, and misuse alerts for operators."},
         {"label": "Field Teams", "text": "Track delivery, security, construction, and sales vehicles in real time."},
         {"label": "Asset Protection", "text": "Improve accountability with alerts, reports, and installation support."}],
        "fleet-capabilities")
    content += f'''      <section class="section gr3">
        <div class="container w-container">
          <h3 class="text-align-center">Explore Fleet Solutions</h3>
          <div class="melior-internal-links">
            <a href="{fm}index.html">Fleet Management Hub</a>
            <a href="{fm}gps-vehicle-tracking.html">GPS Vehicle Tracking</a>
            <a href="{fm}rental-car-tracking.html">Rental Car Tracking</a>
            <a href="{fm}business-fleet-tracking.html">Business Fleet Tracking</a>
          </div>
        </div>
      </section>'''
    write_page(ROOT / "services/fleet-management.html", head, nav, content, contact_footer(depth), scripts_html(depth))


def generate_smart_home_hub():
    depth = 1
    pre = prefix(depth)
    sh = "smart-home-automation/"
    nav = nav_html(depth, "smart-home")
    head = head_html(depth,
        "Smart Home & Building Automation Powered by Home Assistant | Melior",
        "Smart Home Automation in Saint Lucia. Connect devices, automate routines, improve security, and manage homes, villas, and commercial properties from one dashboard with Melior.")
    content = hero_section(pre,
        "Smart Home &amp; Building Automation Powered by Home Assistant",
        "We help homeowners, villas, offices, and commercial properties connect their devices, automate routines, improve security, monitor energy use, and manage everything from one simple dashboard.",
        "Build Your Smart Automation Plan", "automation-builder.html",
        "View Supported Devices", "devices/index.html")
    sections = [
        ("What Smart Home Automation Is", "Smart home automation connects lights, locks, sensors, cameras, AC, and other devices into one coordinated system—so your property responds automatically based on schedules, occupancy, security events, and custom rules.", "gr2"),
        ("Who It Is For", "Homeowners, villas, Airbnb properties, property managers, offices, schools, restaurants, and small commercial buildings across the Caribbean.", "gr3"),
        ("What Melior Can Automate", "Smart lighting, access control, security alerts, leak detection, AC control, energy monitoring, guest routines, dashboards, and WhatsApp notifications.", "gr2"),
        ("Why Home Assistant", "Home Assistant is a powerful, privacy-conscious platform that keeps your automations under your control—without locking you into a single device brand.", "gr4"),
    ]
    for title, body, gr in sections:
        content += f'''      <section class="section {gr}">
        <div class="w-layout-blockcontainer container w-container">
          <h3 class="text-align-center">{title}</h3>
          <div class="melior-section-intro body">{body}</div>
        </div>
      </section>'''
    content += f'''      <section class="section gr2">
        <div class="container w-container">
          <h3 class="text-align-center">Popular Resources</h3>
          <div class="melior-internal-links" style="justify-content:center">
            <a href="devices/index.html">Devices We Work With</a>
            <a href="automation-templates.html">Automation Templates</a>
            <a href="packages.html">Smart Home Packages</a>
            <a href="automation-builder.html">Automation Builder</a>
            <a href="../services/home-automation.html">Home Automation Service</a>
          </div>
        </div>
      </section>
      <section class="section gr3">
        <div class="container w-container">
          <h3 class="text-align-center">Installation &amp; Support Process</h3>
          <div class="melior-process-steps">
            <div class="melior-process-step"><div class="step-num">01</div><h4>Discovery</h4><div class="body">Understand your property, goals, and existing devices.</div></div>
            <div class="melior-process-step"><div class="step-num">02</div><h4>Plan</h4><div class="body">Design device selection, automations, and dashboard layout.</div></div>
            <div class="melior-process-step"><div class="step-num">03</div><h4>Install</h4><div class="body">Configure Home Assistant, devices, and integrations.</div></div>
            <div class="melior-process-step"><div class="step-num">04</div><h4>Support</h4><div class="body">Training, adjustments, and ongoing support as needed.</div></div>
          </div>
        </div>
      </section>'''
    write_page(ROOT / "smart-home-automation/index.html", head, nav, content, contact_footer(depth), scripts_html(depth))


def generate_fleet_hub():
    depth = 1
    pre = prefix(depth)
    nav = nav_html(depth, "fleet")
    head = head_html(depth,
        "Vehicle Fleet Management & GPS Tracking for Caribbean Businesses | Melior",
        "Fleet Management in Saint Lucia. Monitor vehicles, improve accountability, reduce misuse, and manage your fleet with real-time GPS tracking, alerts, and reporting.")
    content = hero_section(pre,
        "Vehicle Fleet Management &amp; GPS Tracking for Caribbean Businesses",
        "Monitor vehicles, improve accountability, reduce misuse, and manage your fleet with real-time tracking, alerts, route history, and reporting.",
        "Request a Fleet Tracking Consultation", "#contact-section")
    for title, body, gr in [
        ("Who This Is For", "Car rental companies, delivery companies, construction companies, security companies, taxi and tour operators, government agencies, and businesses with field staff.", "gr2"),
        ("What Fleet Tracking Helps Solve", "Unauthorized use, poor visibility, inefficient dispatch, weak accountability, and delayed response to incidents.", "gr3"),
        ("Core Features", "Real-time vehicle tracking, route history, geofencing, driver behaviour alerts, vehicle misuse alerts, rental vehicle monitoring, fleet reports, maintenance reminders, and optional remote immobilisation, where legally and safely appropriate.", "gr2"),
        ("Why Work With Melior", "Melior combines software, automation, and connected systems expertise to implement fleet tracking as part of a broader operational improvement plan—not just as a standalone gadget install.", "gr4"),
        ("Installation & Support", "We help with device selection, installation coordination, dashboard setup, alert configuration, and ongoing support.", "gr3"),
    ]:
        content += f'<section class="section {gr}"><div class="container w-container"><h3 class="text-align-center">{title}</h3><div class="melior-section-intro body">{body}</div></div></section>'
    content += '''<section class="section gr2"><div class="container w-container"><h3 class="text-align-center">Fleet Solutions</h3><div class="melior-internal-links" style="justify-content:center">
      <a href="gps-vehicle-tracking.html">GPS Vehicle Tracking</a>
      <a href="rental-car-tracking.html">Rental Car Tracking</a>
      <a href="business-fleet-tracking.html">Business Fleet Tracking</a>
      <a href="fleet-management-dashboard.html">Fleet Dashboard</a>
      <a href="vehicle-security.html">Vehicle Security</a>
      <a href="../services/fleet-management.html">Fleet Management Service</a>
    </div></div></section>'''
    write_page(ROOT / "fleet-management/index.html", head, nav, content, contact_footer(depth), scripts_html(depth))


def generate_device_directory():
    depth = 2
    pre = prefix(depth)
    nav = nav_html(depth, "smart-home")
    head = head_html(depth,
        "Supported Smart Home Devices | Melior",
        "Browse smart home devices supported by Melior for Home Assistant automation in Saint Lucia—locks, sensors, switches, AC controllers, and more.")
    content = hero_section(pre, "Supported Smart Home Devices",
        "An overview of device categories we work with for smart home and smart building automation. Explore available device guides or mark your plan with devices you are interested in.")
    content += '''      <section class="section gr2">
        <div class="container w-container">
          <div id="melior-device-directory"></div>
        </div>
      </section>'''
    extra = f'''  <script src="{pre}js/data/smart-devices.js"></script>
  <script>
document.addEventListener("DOMContentLoaded", function() {{
  var root = document.getElementById("melior-device-directory");
  if (!root || !window.MELIOR_SMART_DEVICES) return;
  var html = "";
  window.MELIOR_SMART_DEVICES.categories.forEach(function(cat) {{
    html += '<h3 class="melior-category-heading">' + cat.name + '</h3><div class="melior-device-grid">';
    cat.devices.forEach(function(d) {{
      if (d.hasPage) {{
        html += '<a href="' + d.slug + '.html" class="melior-service-card-link"><div class="melior-device-card"><h4>' + d.name + '</h4><div class="body small">View guide</div></div></a>';
      }} else {{
        html += '<div class="melior-device-card coming-soon"><h4>' + d.name + '</h4><span class="melior-badge">Coming Soon</span></div>';
      }}
    }});
    html += '</div>';
  }});
  html += '<div class="melior-hero-dual-cta" style="margin-top:32px"><a href="../automation-builder.html" class="buttom-custom-wrap w-inline-block"><div class="button-left"><div class="body bold">Build Your Automation Plan</div></div></a></div>';
  root.innerHTML = html;
}});
  </script>'''
    write_page(ROOT / "smart-home-automation/devices/index.html", head, nav, content, contact_footer(depth), scripts_html(depth, extra))


DEVICES = {
    "smart-light-switches": {"file": "smart-light-switches.html"},
    "smart-locks": {"file": "smart-locks.html"},
    "motion-sensors": {"file": "motion-sensors.html"},
    "water-leak-sensors": {"file": "water-leak-sensors.html"},
    "ac-controllers": {"file": "ac-controllers.html"},
}


def generate_device_page(slug):
    depth = 2
    pre = prefix(depth)
    nav = nav_html(depth, "smart-home")
    extra_scripts = f'''  <script src="{pre}js/data/smart-devices.js"></script>
  <script>
document.addEventListener("DOMContentLoaded", function() {{
  var d = window.MELIOR_SMART_DEVICES && window.MELIOR_SMART_DEVICES.devices["{slug}"];
  if (!d) return;
  document.title = d.title;
  var root = document.getElementById("melior-device-content");
  function list(items) {{ return '<ul class="melior-list-check">' + items.map(function(i) {{ return '<li>' + i + '</li>'; }}).join('') + '</ul>'; }}
  var related = (d.related || []).map(function(r) {{
    var rd = window.MELIOR_SMART_DEVICES.devices[r];
    return rd ? '<a href="' + r + '.html">' + rd.name + '</a>' : '';
  }}).filter(Boolean).join(' · ');
  root.innerHTML =
    '<section class="section gr2"><div class="container w-container"><h3 class="text-align-center">What This Device Does</h3><div class="melior-section-intro body">' + d.intro + '</div></div></section>' +
    '<section class="section gr3"><div class="container w-container"><h3 class="text-align-center">Best Use Cases</h3>' + list(d.useCases) + '</div></section>' +
    '<section class="section gr2"><div class="container w-container"><h3 class="text-align-center">Common Automations</h3>' + list(d.automations) + '</div></section>' +
    '<section class="section gr4"><div class="container w-container"><h3 class="text-align-center">Works Well With</h3><div class="melior-section-intro body">' + d.worksWith.join(', ') + '</div></div></section>' +
    '<section class="section gr3"><div class="container w-container"><h3 class="text-align-center">Installation Requirements</h3><div class="melior-section-intro body">' + d.installation + '</div></div></section>' +
    '<section class="section gr2"><div class="container w-container"><h3 class="text-align-center">Related Devices</h3><div class="melior-internal-links" style="justify-content:center">' + related + '</div>' +
    '<div class="melior-hero-dual-cta" style="justify-content:center;margin-top:24px">' +
    '<a href="../automation-builder.html?device={slug}" class="buttom-custom-wrap w-inline-block"><div class="button-left"><div class="body bold">Add This Device to My Automation Plan</div></div></a>' +
    '<a href="index.html" class="buttom-custom-wrap white w-inline-block"><div class="button-left"><div class="body bold black">Back to Devices</div></div></a>' +
    '</div></div></section>';
}});
  </script>'''
    # Static SEO in head - use placeholder titles from data
    titles = {
        "smart-light-switches": ("Smart Light Switch Installation in Saint Lucia | Melior", "Control lights from your phone, automate lighting schedules, and create smart scenes for homes, villas, offices, and commercial spaces with Melior's smart light switch installation service.", "Smart Light Switch Installation"),
        "smart-locks": ("Smart Lock Installation for Homes & Villas in Saint Lucia | Melior", "Manage access to homes, villas, offices, and rental properties with smart locks, guest codes, remote access, and Home Assistant automation support.", "Smart Lock Installation"),
        "motion-sensors": ("Smart Motion Sensors for Homes, Offices & Villas | Melior", "Use motion sensors to automate lights, improve security, monitor occupancy, and trigger alerts across homes, villas, offices, and commercial buildings.", "Smart Motion Sensors"),
        "water-leak-sensors": ("Water Leak Sensors for Homes, Villas & Businesses | Melior", "Detect water leaks early and reduce property damage with smart leak sensors, alerts, and optional water shutoff automations powered by Home Assistant.", "Water Leak Sensors"),
        "ac-controllers": ("Smart AC Control for Homes, Villas & Offices | Melior", "Control air conditioning remotely, reduce energy waste, and automate cooling based on occupancy, schedules, and guest activity with Melior's smart AC automation service.", "Smart AC Controllers"),
    }
    title, desc, h1 = titles[slug]
    head = head_html(depth, title, desc)
    content = hero_section(pre, h1, desc.split('.')[0] + '.', "Add This Device to My Automation Plan", f"../automation-builder.html?device={slug}")
    content += '      <div id="melior-device-content"></div>'
    content += f'''      <div class="melior-internal-links" style="justify-content:center;padding-bottom:32px">
        <a href="../services/home-automation.html">Home Automation Service</a>
        <a href="../automation-builder.html">Automation Builder</a>
      </div>'''
    write_page(ROOT / f"smart-home-automation/devices/{DEVICES[slug]['file']}", head, nav, content, contact_footer(depth), scripts_html(depth, extra_scripts))


def generate_automation_builder():
    depth = 1
    pre = prefix(depth)
    nav = nav_html(depth, "smart-home")
    head = head_html(depth,
        "Smart Home Automation Builder | Melior",
        "Build a custom smart home automation plan for your property in Saint Lucia. Select devices, rooms, goals, and automation templates—then submit for a quote from Melior.")
    content = hero_section(pre, "Build Your Smart Automation Plan",
        "When this happens, and these conditions are true, do this. Use this simple wizard to outline your automation goals and submit a structured plan to Melior for a custom quote.")
    content += '''      <section class="section gr2">
        <div class="container w-container">
          <div id="melior-automation-builder" class="melior-builder-wrap">
            <div class="melior-builder-progress"></div>
            <div class="melior-builder-panel"></div>
            <div class="melior-builder-actions"></div>
          </div>
        </div>
      </section>'''
    extra = f'''  <script src="{pre}js/data/smart-devices.js"></script>
  <script src="{pre}js/data/automation-templates.js"></script>
  <script src="{pre}js/automation-builder.js"></script>'''
    write_page(ROOT / "smart-home-automation/automation-builder.html", head, nav, content, contact_footer(depth), scripts_html(depth, extra))


def generate_automation_templates():
    depth = 1
    pre = prefix(depth)
    nav = nav_html(depth, "smart-home")
    head = head_html(depth,
        "Smart Home Automation Templates | Melior",
        "Browse smart home automation ideas for security, villas, energy saving, and safety. Use templates in your automation plan with Melior's Home Assistant services in Saint Lucia.")
    content = hero_section(pre, "Automation Templates",
        "Choose from practical automation ideas for security, villa management, energy saving, and safety. Each template can be added to your automation plan.")
    content += '''      <section class="section gr2"><div class="container w-container"><div id="melior-templates-page"></div></div></section>'''
    extra = f'''  <script src="{pre}js/data/automation-templates.js"></script>
  <script>
document.addEventListener("DOMContentLoaded", function() {{
  var root = document.getElementById("melior-templates-page");
  if (!root || !window.MELIOR_AUTOMATION_TEMPLATES) return;
  var html = "";
  window.MELIOR_AUTOMATION_TEMPLATES.categories.forEach(function(cat) {{
    html += '<div class="melior-template-category"><h3>' + cat.name + '</h3>';
    cat.templates.forEach(function(t) {{
      html += '<div class="melior-template-item"><div class="body">' + t.name + '</div>' +
        '<a href="automation-builder.html?template=' + t.id + '" class="buttom-custom-wrap w-inline-block"><div class="button-left"><div class="body bold small">Use This Automation in My Plan</div></div></a></div>';
    }});
    html += '</div>';
  }});
  root.innerHTML = html;
}});
  </script>'''
    write_page(ROOT / "smart-home-automation/automation-templates.html", head, nav, content, contact_footer(depth), scripts_html(depth, extra))


def generate_packages():
    depth = 1
    pre = prefix(depth)
    nav = nav_html(depth, "smart-home")
    head = head_html(depth,
        "Smart Home Automation Packages | Melior",
        "Smart home packages for starter setups, security, villas, and custom commercial buildings in Saint Lucia. Custom quotes based on property size and automation complexity.")
    content = hero_section(pre, "Smart Home Packages",
        "Custom quote based on property size, device selection, wiring requirements, and automation complexity.")
    content += '''      <section class="section gr2"><div class="container w-container"><div id="melior-packages-page" class="melior-package-grid"></div></div></section>'''
    extra = f'''  <script src="{pre}js/data/smart-home-packages.js"></script>
  <script>
document.addEventListener("DOMContentLoaded", function() {{
  var root = document.getElementById("melior-packages-page");
  if (!root || !window.MELIOR_SMART_HOME_PACKAGES) return;
  root.innerHTML = window.MELIOR_SMART_HOME_PACKAGES.map(function(pkg) {{
    return '<div class="melior-package-card"><h4>' + pkg.name + '</h4><div class="body">' + pkg.description + '</div><ul>' +
      pkg.includes.map(function(i) {{ return '<li>' + i + '</li>'; }}).join('') +
      '</ul><a href="automation-builder.html?package=' + pkg.id + '#contact-section" class="buttom-custom-wrap w-inline-block"><div class="button-left"><div class="body bold">' + pkg.cta + '</div></div></a></div>';
  }}).join('');
}});
  </script>'''
    write_page(ROOT / "smart-home-automation/packages.html", head, nav, content, contact_footer(depth), scripts_html(depth, extra))


def generate_fleet_seo_page(slug):
    depth = 1
    pre = prefix(depth)
    nav = nav_html(depth, "fleet")
    extra = f'''  <script src="{pre}js/data/fleet-pages.js"></script>
  <script>
document.addEventListener("DOMContentLoaded", function() {{
  var d = window.MELIOR_FLEET_PAGES && window.MELIOR_FLEET_PAGES["{slug}"];
  if (!d) return;
  var root = document.getElementById("melior-fleet-seo-content");
  function list(items) {{ return '<ul class="melior-list-check">' + items.map(function(i) {{ return '<li>' + i + '</li>'; }}).join('') + '</ul>'; }}
  var related = (d.related || []).map(function(r) {{
    var rd = window.MELIOR_FLEET_PAGES[r];
    return rd ? '<a href="' + r + '.html">' + rd.h1 + '</a>' : '';
  }}).filter(Boolean).join(' · ');
  root.innerHTML =
    '<section class="section gr2"><div class="container w-container"><div class="melior-section-intro body">' + d.intro + '</div></div></section>' +
    '<section class="section gr3"><div class="container w-container"><h3 class="text-align-center">Who It Is For</h3>' + list(d.audience) + '</div></section>' +
    '<section class="section gr2"><div class="container w-container"><h3 class="text-align-center">Key Benefits</h3>' + list(d.benefits) + '</div></section>' +
    '<section class="section gr4"><div class="container w-container"><h3 class="text-align-center">Features</h3>' + list(d.features) + '</div></section>' +
    '<section class="section gr3"><div class="container w-container"><h3 class="text-align-center">Related Services</h3><div class="melior-internal-links" style="justify-content:center">' + related +
    ' · <a href="../services/fleet-management.html">Fleet Management Service</a> · <a href="index.html">Fleet Hub</a></div>' +
    '<div class="melior-hero-dual-cta" style="justify-content:center;margin-top:24px"><a href="#contact-section" class="buttom-custom-wrap w-inline-block"><div class="button-left"><div class="body bold">Request a Fleet Tracking Consultation</div></div></a></div></div></section>';
}});
  </script>'''
    meta = {
        "gps-vehicle-tracking": ("GPS Vehicle Tracking in Saint Lucia | Melior", "Real-time GPS vehicle tracking for Caribbean businesses."),
        "rental-car-tracking": ("Rental Car Tracking for Fleet Operators | Melior", "Monitor rental vehicles and improve accountability with GPS tracking."),
        "business-fleet-tracking": ("Business Fleet Tracking for Caribbean Companies | Melior", "Fleet tracking for delivery, construction, and field teams."),
        "fleet-management-dashboard": ("Fleet Management Dashboard & Reporting | Melior", "Centralised fleet dashboards with live tracking and reporting."),
        "vehicle-security": ("Vehicle Security & Misuse Alerts | Melior", "Improve vehicle security with GPS tracking and geofencing alerts."),
    }
    title, intro = meta[slug]
    h1_map = {
        "gps-vehicle-tracking": "GPS Vehicle Tracking",
        "rental-car-tracking": "Rental Car Tracking",
        "business-fleet-tracking": "Business Fleet Tracking",
        "fleet-management-dashboard": "Fleet Management Dashboard",
        "vehicle-security": "Vehicle Security & Monitoring",
    }
    head = head_html(depth, title, intro)
    content = hero_section(pre, h1_map[slug], intro)
    content += '      <div id="melior-fleet-seo-content"></div>'
    write_page(ROOT / f"fleet-management/{slug}.html", head, nav, content, contact_footer(depth), scripts_html(depth, extra))


def generate_sitemap():
    routes = [
        "", "about.html", "portfolio.html", "blog.html",
        "services/software-development.html", "services/artificial-intelligence.html", "services/consultancy.html",
        "services/home-automation.html", "services/fleet-management.html",
        "smart-home-automation/index.html", "smart-home-automation/devices/index.html",
        "smart-home-automation/devices/smart-light-switches.html", "smart-home-automation/devices/smart-locks.html",
        "smart-home-automation/devices/motion-sensors.html", "smart-home-automation/devices/water-leak-sensors.html",
        "smart-home-automation/devices/ac-controllers.html",
        "smart-home-automation/automation-builder.html", "smart-home-automation/automation-templates.html",
        "smart-home-automation/packages.html",
        "fleet-management/index.html", "fleet-management/gps-vehicle-tracking.html",
        "fleet-management/rental-car-tracking.html", "fleet-management/business-fleet-tracking.html",
        "fleet-management/fleet-management-dashboard.html", "fleet-management/vehicle-security.html",
    ]
    base = "https://www.meliorlab.tech/"
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    for r in routes:
        loc = base + ("index.html" if r == "" else r)
        xml += f"  <url><loc>{loc}</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>\n"
    xml += "</urlset>\n"
    (ROOT / "sitemap.xml").write_text(xml, encoding="utf-8")
    print("Created sitemap.xml")


def main():
    generate_service_home_automation()
    generate_service_fleet_management()
    generate_smart_home_hub()
    generate_fleet_hub()
    generate_device_directory()
    for slug in DEVICES:
        generate_device_page(slug)
    generate_automation_builder()
    generate_automation_templates()
    generate_packages()
    for slug in ["gps-vehicle-tracking", "rental-car-tracking", "business-fleet-tracking", "fleet-management-dashboard", "vehicle-security"]:
        generate_fleet_seo_page(slug)
    generate_sitemap()
    print("Done.")


if __name__ == "__main__":
    main()
