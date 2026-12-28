/* ==========================================================================
   uniimize — Interactive Orbit Hero & Agency Site Logic (INR Plans + Brief)
   ========================================================================== */

(() => {
  const ASSETS = window.UNIIMIZE_ASSETS || {
    man: "assets/hero-center.webp",
    m: "assets/case-solis.jpg",
    n: "assets/case-verve.jpg",
    h: "assets/case-kora.jpg",
    cardAvatars: [],
    trustAvatars: []
  };

  /* ------------------------------------------------------------------------
     1. 3D Cylindrical Orbit Ring (Hero) — zero blank panels, unique icons, no overflow
     ------------------------------------------------------------------------ */
  const ICONS = {
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    mega: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11v2a4 4 0 0 0 4 4h1l4 4V3L9 7H8a4 4 0 0 0-4 4Z"/><path d="M17.5 8.5a5 5 0 0 1 0 7"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    msg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.86.32 1.7.59 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.8.27 1.64.47 2.5.59A2 2 0 0 1 22 16.92z"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>'
  };

  // [angle, arc, y, height, kind, extra] — every panel sized so text never overflows
  const PANELS = [
    [-18.1, 36, -34.3, 84, "card", ["ic-g", "Content", "Shoots & reels.", "play", "h"]],
    [-4.9, 32, 102, 76, "card", ["ic-p", "Branding", "Identity & design.", "layers"]],
    [47.3, 38, 43.6, 76, "card", ["ic-o", "Digital", "Social & strategy.", "share"]],
    [-41.5, 29, 86.4, 88, "tile", "assets/case-solis.jpg"],
    [44.3, 29, 157.6, 76, "tile", "assets/case-verve.jpg"],
    [-103.8, 30, -30, 88, "card", ["ic-b", "Meta Ads", "Leads & ROI.", "trend"]],
    [112.6, 28, -22, 86, "drkCard", ["PR & Press", "Media outreach.", "mega"]],
    [-105.2, 24, 90.9, 73, "tile", "assets/case-kora.jpg"],
    [-138, 28, 72.5, 78, "card", ["ic-p", "Scripts", "Copy & stories.", "pen"]],
    [115.5, 31, 120, 74, "card", ["ic-k", "Bulk SMS", "Direct outreach.", "msg"]],
    [152, 28, -30, 88, "card", ["ic-t", "Calling", "Lead follow-up.", "phone"]],
    [182, 26, 70, 82, "tile", "assets/studio-culture.jpg"],
    [-160, 30, -25, 86, "card", ["ic-g", "Strategy", "Brand growth.", "target"]],
    [-180, 28, 148, 70, "drkCard", ["Analytics", "Weekly reviews.", "chart"]]
  ];

  function panelInner(kind, extra, W, H) {
    if (kind === "card") {
      const [icClass, title, subtitle, iconKey, hasBg] = extra;
      const hz = hasBg
        ? `background:linear-gradient(95deg,rgba(255,249,241,.97) 52%,rgba(255,240,220,.45)),url(${ASSETS.h}) center/cover;`
        : "";
      return (
        `<div class="pn glass" style="width:${W}px;height:${H}px;${hz}">` +
        `<div class="ct"><i class="${icClass}">${ICONS[iconKey]}</i>` +
        `<div class="pn-txt"><b>${title}</b><small>${subtitle}</small></div></div></div>`
      );
    }
    if (kind === "drkCard") {
      const [title, subtitle, iconKey] = extra;
      return (
        `<div class="pn drk" style="width:${W}px;height:${H}px">` +
        `<div class="ct"><i class="ic-dk">${ICONS[iconKey]}</i>` +
        `<div class="pn-txt"><b>${title}</b><small>${subtitle}</small></div></div></div>`
      );
    }
    if (kind === "tile") {
      return `<div class="pn tile" style="width:${W}px;height:${H}px;background-image:url(${extra});background-position:50% 45%"></div>`;
    }
    return `<div class="pn glass" style="width:${W}px;height:${H}px"></div>`;
  }

  function initOrbitHero() {
    const hero = document.getElementById("orbitHero");
    const spin = document.getElementById("orbitSpin");
    const toggleBtn = document.getElementById("orbitToggle");
    const toggleLabel = document.getElementById("orbitToggleLabel");
    if (!hero || !spin) return;

    const cardStack = document.getElementById("heroCardAvatars");
    if (cardStack && ASSETS.cardAvatars.length) {
      cardStack.innerHTML =
        ASSETS.cardAvatars.map((src) => `<i style="background-image:url(${src})"></i>`).join("") +
        '<i class="plus">+</i>';
    }
    const trustStack = document.getElementById("heroTrustAvatars");
    if (trustStack && ASSETS.trustAvatars.length) {
      trustStack.innerHTML =
        ASSETS.trustAvatars.map((src) => `<i style="background-image:url(${src})"></i>`).join("") +
        '<i class="plus">+</i>';
    }

    const setScale = () => {
      const w = hero.getBoundingClientRect().width;
      if (w > 0) hero.style.setProperty("--oh-s", String(Math.min(w / 1440, 1.06)));
    };
    setScale();
    if ("ResizeObserver" in window) {
      new ResizeObserver(setScale).observe(hero);
    } else {
      window.addEventListener("resize", setScale);
    }

    const prefersStill =
      /[?&]still/.test(location.search) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersStill) hero.classList.add("still");

    const R = 339;
    const MAXSTEP = 3.4;
    const SPEED = 360 / 46;

    spin.innerHTML = "";
    const existingPath = spin.parentNode.querySelector(".path");
    if (existingPath) existingPath.remove();

    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText =
      `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;` +
      `left:${-(R + 3)}px;top:${-(R + 3)}px;` +
      `transform:translateY(-52px) rotateX(90deg)`;
    spin.parentNode.insertBefore(path, spin);

    const panels = PANELS.map((p) => {
      const [phi, arc, y, H, kind, extra] = p;
      const n = Math.ceil(arc / MAXSTEP);
      const d = arc / n;
      const rad = Math.PI / 180;
      const W = R * arc * rad;
      const slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;
      const el = document.createElement("div");
      el.className = "pnl";
      let html = "";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html +=
          `<div class="st" style="width:${chord.toFixed(2)}px;height:${H}px;` +
          `left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;` +
          `transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)">` +
          `<div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">` +
          panelInner(kind, extra, W.toFixed(1), H) +
          `</div></div>`;
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null };
    });

    const place = (deg) => {
      spin.style.transform = `rotateY(${deg.toFixed(2)}deg)`;
      panels.forEach((panel) => {
        const isBack = Math.cos(((panel.phi + deg) * Math.PI) / 180) < 0.02;
        if (isBack !== panel.back) {
          panel.back = isBack;
          panel.el.classList.toggle("bk", isBack);
        }
      });
    };

    place(0);

    let angle = 0;
    let last = performance.now();
    let paused = prefersStill;

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!paused) {
        angle = (angle + dt * SPEED) % 360;
        place(angle);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    if (toggleBtn && toggleLabel) {
      if (paused) {
        hero.classList.add("paused");
        toggleLabel.textContent = "Paused";
      }
      toggleBtn.addEventListener("click", () => {
        paused = !paused;
        hero.classList.toggle("paused", paused);
        toggleLabel.textContent = paused ? "Paused" : "Orbiting";
        toggleBtn.setAttribute("aria-label", paused ? "Resume orbit animation" : "Pause orbit animation");
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Agency Data — 3 INR Plans, Services, Process & Case Proof
     ------------------------------------------------------------------------ */
  const PLANS = [
    {
      id: "basic",
      num: "01",
      name: "Basic",
      price: "₹30,000",
      period: "/ month",
      short: "Build Your Presence.",
      badge: "",
      featured: false,
      features: [
        "15 Professional Reels",
        "20 Graphic Creatives",
        "2 Monthly Shoot",
        "Scriptwriting & Caption Writing",
        "Instagram & YouTube Management",
        "Content Calendar & Scheduling",
        "Basic Meta Ads Management",
        "Monthly Performance Report"
      ]
    },
    {
      id: "growth",
      num: "02",
      name: "Growth",
      price: "₹60,000",
      period: "/ month",
      short: "Scale Your Brand.",
      badge: "Popular",
      featured: true,
      features: [
        "20 Professional Reels",
        "25 Premium Graphic Creatives",
        "3 Monthly Shoot",
        "Advanced Scripting & Creative Direction",
        "Content Strategy & Scheduling",
        "Meta Ads & Lead Generation Management",
        "Bulk SMS Campaign Management",
        "Basic PR & Brand Outreach",
        "Monthly Strategy Meeting",
        "Dedicated Account Manager"
      ]
    },
    {
      id: "dominance",
      num: "03",
      name: "Dominance",
      price: "₹1,20,000",
      period: "/ month",
      short: "Build Influence. Dominate Your Market.",
      badge: "",
      featured: false,
      features: [
        "30 Professional Reels",
        "30 Premium Graphic Creatives",
        "4 Monthly Shoot",
        "Advanced Brand Positioning",
        "Instagram, YouTube, Facebook & LinkedIn Management",
        "Advanced Meta Ads & Lead Generation",
        "Bulk SMS & Outbound Calling Campaign Management",
        "PR Strategy & Media Outreach",
        "Monthly Brand Growth Analysis",
        "Weekly Performance Reviews",
        "Priority Support & Dedicated Growth Team"
      ]
    }
  ];

  const SERVICES = [
    {
      idx: "01",
      iconClass: "ic-g",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
      title: "Content Production",
      short: "Professional shoots, reels, photography and video production.",
      copy: "From conceptualising ideas to shooting and post-production, we produce high-impact visual content that commands attention across every platform.",
      deliverables: ["Commercial Shoots", "Reels & Short-Form", "Brand Photography", "Video Production", "Product Styling", "Editing & Grading"],
      tag: "Production"
    },
    {
      idx: "02",
      iconClass: "ic-p",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 15l5-5 4 4 3-3 6 6"/></svg>',
      title: "Creative & Branding",
      short: "Brand identity, graphic design, scripts, copywriting and creative campaigns.",
      copy: "We shape cohesive identities and sharp campaign concepts that differentiate your business, clarify your message, and build immediate trust.",
      deliverables: ["Brand Identity", "Graphic Design", "Scripts & Storyboards", "Copywriting", "Creative Campaigns", "Brand Guidelines"],
      tag: "Identity"
    },
    {
      idx: "03",
      iconClass: "ic-o",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
      title: "Digital Presence",
      short: "Social media management, content strategy, publishing and audience building.",
      copy: "Going beyond posting for numbers — we run consistent, strategic digital channels engineered to earn meaningful engagement and build loyal audiences.",
      deliverables: ["Social Media Management", "Content Strategy", "Publishing Calendars", "Audience Building", "Community Engagement", "Performance Insights"],
      tag: "Digital"
    },
    {
      idx: "04",
      iconClass: "ic-k",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/></svg>',
      title: "Performance Marketing",
      short: "Meta Ads, paid campaigns, lead generation and conversion optimisation.",
      copy: "Targeted paid advertising built to reach the right buyers, lower acquisition costs, and convert attention directly into qualified business enquiries.",
      deliverables: ["Meta Ads Management", "Paid Campaign Strategy", "Lead Generation", "Conversion Optimisation", "Retargeting Funnels", "ROAS Reporting"],
      tag: "Growth"
    },
    {
      idx: "05",
      iconClass: "ic-b",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.86.32 1.7.59 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.8.27 1.64.47 2.5.59A2 2 0 0 1 22 16.92z"/></svg>',
      title: "Direct Communications",
      short: "Bulk SMS, business calling campaigns and customer outreach.",
      copy: "Put your offers and updates straight into your customers' hands through targeted bulk SMS, structured calling campaigns, and timely follow-up.",
      deliverables: ["Bulk SMS Campaigns", "Business Calling", "Customer Outreach", "Follow-Up Sequences", "Lead Qualification", "Campaign Tracking"],
      tag: "Outreach"
    },
    {
      idx: "06",
      iconClass: "ic-t",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11v2a4 4 0 0 0 4 4h1l4 4V3L9 7H8a4 4 0 0 0-4 4Z"/><path d="M17.5 8.5a5 5 0 0 1 0 7"/></svg>',
      title: "Public Relations & Comms",
      short: "Brand communications, visibility, press outreach and reputation management.",
      copy: "Strengthen authority and public trust with clear brand messaging, targeted media visibility, and strategic communications for key milestones.",
      deliverables: ["Brand Communications", "Press & Media Outreach", "Launch Announcements", "Founder Positioning", "Reputation Building", "PR Strategy"],
      tag: "PR & Comms"
    }
  ];

  const WORK = [
    {
      id: "solis",
      category: "growth",
      label: "Growth",
      img: "assets/case-solis.jpg",
      title: "Solis Botanicals",
      summary: "Repositioning an indie botanical skincare house into an editorial category staple.",
      stat1: "+240%",
      stat1Label: "DTC Revenue",
      stat2: "₹14Cr",
      stat2Label: "Annual Run-Rate",
      tags: ["Growth", "Brand Strategy", "Visual Identity"],
      lead: "Solis had strong formulation efficacy but blended into a crowded skincare shelf. We unified its positioning, art direction, and launch growth engine.",
      kpis: [
        { val: "+240%", lbl: "Year-over-year DTC revenue" },
        { val: "₹14Cr", lbl: "Scaled annual run-rate" },
        { val: "4.1×", lbl: "Return on blended ad spend" }
      ],
      challenge: "Rising CAC and fragmented agency handoffs left Solis sounding clinical on paid channels and overly poetic in press, eroding buyer trust.",
      solution: "We built one calm, tactile narrative backed by medium-format campaign visuals and synchronized PR seeding across top lifestyle titles."
    },
    {
      id: "verve",
      category: "comms",
      label: "PR & Comms",
      img: "assets/case-verve.jpg",
      title: "Verve & Co.",
      summary: "Launching a modern capital platform through earned authority and editorial print.",
      stat1: "₹12Cr",
      stat1Label: "Earned Media Value",
      stat2: "3.1×",
      stat2Label: "Inbound Velocity",
      tags: ["PR & Comms", "Brand Strategy", "Content Studio"],
      lead: "In a noisy financial category driven by hype cycles, Verve & Co. needed quiet institutional gravity to win tier-one founders and LPs.",
      kpis: [
        { val: "₹12Cr", lbl: "Attributed earned media value" },
        { val: "3.1×", lbl: "Qualified inbound deal flow" },
        { val: "19", lbl: "Keynote & podcast features" }
      ],
      challenge: "Competitors dominated headlines with loud performance claims while Verve’s sharp research remained buried in dense internal PDFs.",
      solution: "We turned their thesis into a hardcover monograph, a disciplined founder op-ed cadence, and embargoed launch briefings across Mumbai and London."
    },
    {
      id: "kora",
      category: "campaigns",
      label: "Campaigns",
      img: "assets/case-kora.jpg",
      title: "Kora Atelier",
      summary: "Architectural sustainable fashion launch across Mumbai, Bengaluru & London.",
      stat1: "14.2M",
      stat1Label: "Organic Reach",
      stat2: "6 days",
      stat2Label: "Capsule Sell-Out",
      tags: ["Campaigns", "Social & Culture", "Content Studio"],
      lead: "For Kora’s debut architectural outerwear capsule, we turned minimalism itself into an unmistakable cultural launch event.",
      kpis: [
        { val: "14.2M", lbl: "Organic campaign impressions" },
        { val: "6 days", lbl: "Full capsule sell-out window" },
        { val: "₹3.8Cr", lbl: "Launch week sales volume" }
      ],
      challenge: "Introducing a zero-logo luxury label in three markets simultaneously without leaning on discount-led performance ads.",
      solution: "Shot at golden hour in stark concrete courtyards, the launch paired intimate salon previews, micro-editorial creators, and high-taste social storytelling."
    }
  ];

  const PROCESS = [
    {
      num: "01",
      title: "Build Identity",
      sub: "Positioning, branding & creative foundation",
      time: "Step 01",
      headline: "Build a brand identity people immediately remember.",
      body: "We define your positioning, graphic identity, messaging and copywriting so every ad, reel and customer interaction feels sharp and consistent.",
      artifacts: ["Brand Identity", "Graphic Design", "Messaging & Copy", "Creative Direction"]
    },
    {
      num: "02",
      title: "Create Attention",
      sub: "Concepts, shoots, reels & video production",
      time: "Step 02",
      headline: "Produce scroll-stopping content with real purpose.",
      body: "From scripting concepts to executing commercial shoots, reels and brand photography, we craft assets designed to stand out in crowded feeds.",
      artifacts: ["Concept & Scripts", "Commercial Shoots", "Reels & Video", "Photography"]
    },
    {
      num: "03",
      title: "Reach Audience",
      sub: "Social publishing, PR, Meta Ads & direct outreach",
      time: "Step 03",
      headline: "Put your brand directly in front of the right buyers.",
      body: "We manage your digital platforms, run targeted Meta Ads, drive PR visibility and execute bulk SMS and business calling outreach — all coordinated under one roof.",
      artifacts: ["Social Management", "Meta Ads", "PR Communications", "Bulk SMS & Calling"]
    },
    {
      num: "04",
      title: "Convert Growth",
      sub: "Lead generation & conversion optimisation",
      time: "Step 04",
      headline: "Turn visibility into real business opportunities.",
      body: "We track engagement, refine creatives, optimise lead funnels and scale winning campaigns so every rupee drives measurable business growth.",
      artifacts: ["Lead Generation", "Conversion Optimisation", "Audience Insights", "Growth Scaling"]
    }
  ];

  const VOICES = [
    {
      quote: "“uniimize didn’t just rewrite our messaging — they reshaped how investors, editors, and buyers spoke about our entire category within ninety days.”",
      initials: "EM",
      name: "Elena Moreau",
      role: "Co-Founder & CEO, Solis Botanicals"
    },
    {
      quote: "“Working with one calm senior pod across PR, brand, and paid eliminated six months of agency friction. Every launch now lands like an event.”",
      initials: "AR",
      name: "Arjun Rao",
      role: "Managing Partner, Verve & Co."
    },
    {
      quote: "“Rarely do you find a team with editorial taste this sharp that is equally fluent in commercial pipeline and sell-through velocity.”",
      initials: "HL",
      name: "Hana Lindholm",
      role: "Creative Director, Kora Atelier"
    }
  ];

  /* ------------------------------------------------------------------------
     3. Render Sections
     ------------------------------------------------------------------------ */
  function renderServices() {
    const grid = document.getElementById("capGrid");
    if (!grid) return;

    const arrowSvg =
      '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9L9 3M4 3h5v5" /></svg>';

    grid.innerHTML = SERVICES.map(
      (c, i) => `
      <button type="button" class="cap-card reveal ${i === 0 ? "selected" : ""}" data-cap-index="${i}">
        <div>
          <div class="cap-top">
            <span class="cap-icon ${c.iconClass}">${c.icon}</span>
            <span class="cap-idx">${c.idx}</span>
          </div>
          <h3 class="cap-title">${c.title}</h3>
          <p class="cap-desc">${c.short}</p>
        </div>
        <div class="cap-foot">
          <span>${c.tag}</span>
          <span class="cap-arrow">${arrowSvg}</span>
        </div>
      </button>`
    ).join("");

    const kicker = document.getElementById("capDetailKicker");
    const title = document.getElementById("capDetailTitle");
    const copy = document.getElementById("capDetailCopy");
    const list = document.getElementById("capDetailList");
    const cta = document.getElementById("capDetailCta");

    const selectCap = (idx) => {
      const s = SERVICES[idx];
      grid.querySelectorAll(".cap-card").forEach((el, i) => {
        el.classList.toggle("selected", i === idx);
      });
      kicker.textContent = `${s.idx} · ${s.tag}`;
      title.textContent = s.title;
      copy.textContent = s.copy;
      list.innerHTML = s.deliverables.map((d) => `<li>${d}</li>`).join("");
    };

    selectCap(0);
    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".cap-card");
      if (!card) return;
      selectCap(Number(card.dataset.capIndex));
    });
    if (cta) cta.addEventListener("click", () => openBriefModal("growth"));
  }

  function renderPlans() {
    const grid = document.getElementById("plansGrid");
    if (grid) {
      grid.innerHTML = PLANS.map(
        (p) => `
        <article class="plan-card ${p.featured ? "featured" : ""}">
          ${p.badge ? `<span class="plan-badge">${p.badge}</span>` : ""}
          <div class="plan-num">${p.num}</div>
          <h4 class="plan-name">${p.name}</h4>
          <p class="plan-tag">${p.short}</p>
          <div class="plan-price"><strong>${p.price}</strong><span>${p.period}</span></div>
          <ul class="plan-features">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
          <button type="button" class="pill-btn ${p.featured ? "pill-btn-accent" : "pill-btn-dark"}" style="width:100%" data-select-plan="${p.id}">
            Choose ${p.name}
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 6h9M7 2.5L10.5 6 7 9.5" /></svg>
          </button>
        </article>`
      ).join("");

      grid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-select-plan]");
        if (!btn) return;
        openBriefModal(btn.dataset.selectPlan);
      });
    }

    // Render 3 selectable plan cards inside the Start a Brief modal
    const modalGrid = document.getElementById("modalPlanGrid");
    const planInput = document.getElementById("selectedPlanInput");
    if (modalGrid && planInput) {
      modalGrid.innerHTML = PLANS.map(
        (p) => `
        <button type="button" class="modal-plan-option ${p.id === "growth" ? "selected" : ""}" data-plan-id="${p.id}" role="radio" aria-checked="${p.id === "growth"}">
          ${p.badge ? `<span class="mpo-tag">${p.badge}</span>` : ""}
          <div class="mpo-head">
            <span class="mpo-name">${p.name}</span>
            <span class="mpo-radio" aria-hidden="true"></span>
          </div>
          <div class="mpo-price">${p.price}<small> /mo</small></div>
          <p class="mpo-note">${p.short}</p>
        </button>`
      ).join("");

      modalGrid.addEventListener("click", (e) => {
        const opt = e.target.closest(".modal-plan-option");
        if (!opt) return;
        setModalPlan(opt.dataset.planId);
      });
    }
  }

  function setModalPlan(planId) {
    const planInput = document.getElementById("selectedPlanInput");
    const valid = PLANS.some((p) => p.id === planId) ? planId : "growth";
    if (planInput) planInput.value = valid;
    document.querySelectorAll(".modal-plan-option").forEach((el) => {
      const selected = el.dataset.planId === valid;
      el.classList.toggle("selected", selected);
      el.setAttribute("aria-checked", String(selected));
    });
  }

  function renderWork() {
    const grid = document.getElementById("workGrid");
    if (!grid) return;

    const arrowSvg =
      '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9L9 3M4 3h5v5" /></svg>';

    grid.innerHTML = WORK.map(
      (w) => `
      <button type="button" class="work-card" data-category="${w.category}" data-work-id="${w.id}">
        <div class="work-media">
          <img src="${w.img}" alt="${w.title} case study" loading="lazy" />
          <span class="work-badge">${w.label}</span>
        </div>
        <div class="work-body">
          <h3 class="work-title">${w.title}</h3>
          <p class="work-summary">${w.summary}</p>
          <div class="work-stats">
            <div class="work-stat-item"><b>${w.stat1}</b><span>${w.stat1Label}</span></div>
            <div class="work-stat-item"><b>${w.stat2}</b><span>${w.stat2Label}</span></div>
            <span class="work-open-dot">${arrowSvg}</span>
          </div>
        </div>
      </button>`
    ).join("");

    const pills = document.querySelectorAll(".filter-pill");
    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const filter = pill.dataset.filter;
        pills.forEach((p) => {
          const active = p === pill;
          p.classList.toggle("active", active);
          p.setAttribute("aria-selected", String(active));
        });
        grid.querySelectorAll(".work-card").forEach((card) => {
          card.classList.toggle("hidden", !(filter === "all" || card.dataset.category === filter));
        });
      });
    });

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".work-card");
      if (!card) return;
      const item = WORK.find((w) => w.id === card.dataset.workId);
      if (item) openCaseModal(item);
    });
  }

  function renderProcess() {
    const stepsEl = document.getElementById("methodSteps");
    if (!stepsEl) return;

    stepsEl.innerHTML = PROCESS.map(
      (m, i) => `
      <button type="button" class="method-step ${i === 0 ? "active" : ""}" data-step="${i}" role="tab" aria-selected="${i === 0}">
        <span class="method-step-num">${m.num}</span>
        <div>
          <h3 class="method-step-title">${m.title}</h3>
          <p class="method-step-sub">${m.sub}</p>
        </div>
        <span class="method-step-time">${m.time}</span>
      </button>`
    ).join("");

    const phase = document.getElementById("methodPhase");
    const headline = document.getElementById("methodHeadline");
    const body = document.getElementById("methodBody");
    const artifacts = document.getElementById("methodArtifacts");

    const setStep = (idx) => {
      const m = PROCESS[idx];
      stepsEl.querySelectorAll(".method-step").forEach((el, i) => {
        const active = i === idx;
        el.classList.toggle("active", active);
        el.setAttribute("aria-selected", String(active));
      });
      phase.textContent = `Phase ${m.num} · ${m.time}`;
      headline.textContent = m.headline;
      body.textContent = m.body;
      artifacts.innerHTML = m.artifacts.map((a) => `<span class="artifact-chip">${a}</span>`).join("");
    };

    setStep(0);
    stepsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".method-step");
      if (!btn) return;
      setStep(Number(btn.dataset.step));
    });
  }

  function initVoices() {
    const quote = document.getElementById("voiceQuote");
    const avatar = document.getElementById("voiceAvatar");
    const name = document.getElementById("voiceName");
    const role = document.getElementById("voiceRole");
    const prev = document.getElementById("voicePrev");
    const next = document.getElementById("voiceNext");
    if (!quote || !prev || !next) return;

    let idx = 0;
    const show = (nextIdx) => {
      idx = (nextIdx + VOICES.length) % VOICES.length;
      const v = VOICES[idx];
      quote.style.opacity = "0";
      setTimeout(() => {
        quote.textContent = v.quote;
        avatar.textContent = v.initials;
        name.textContent = v.name;
        role.textContent = v.role;
        quote.style.opacity = "1";
      }, 180);
    };

    prev.addEventListener("click", () => show(idx - 1));
    next.addEventListener("click", () => show(idx + 1));
  }

  /* ------------------------------------------------------------------------
     4. Modals & Brief Submission (Name + Contact + 3 INR Plans)
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-backdrop.open")) {
      document.body.classList.remove("modal-open");
    }
    if (id === "reelModal") stopReel();
  }

  function openBriefModal(preselectPlanId) {
    const formWrap = document.getElementById("briefFormWrap");
    const success = document.getElementById("briefSuccess");
    const err = document.getElementById("briefError");
    if (formWrap && success) {
      formWrap.style.display = "block";
      success.classList.remove("show");
    }
    if (err) err.classList.remove("show");
    if (preselectPlanId) setModalPlan(preselectPlanId);
    closeModal("caseModal");
    openModal("briefModal");
    setTimeout(() => {
      const nameInput = document.getElementById("briefName");
      if (nameInput) nameInput.focus();
    }, 180);
  }

  function openCaseModal(item) {
    document.getElementById("caseModalImg").src = item.img;
    document.getElementById("caseModalImg").alt = item.title;
    document.getElementById("caseModalTitle").textContent = item.title;
    document.getElementById("caseModalLead").textContent = item.lead;
    document.getElementById("caseModalChallenge").textContent = item.challenge;
    document.getElementById("caseModalSolution").textContent = item.solution;
    document.getElementById("caseModalTags").innerHTML = item.tags
      .map((t) => `<span class="case-meta-tag">${t}</span>`)
      .join("");
    document.getElementById("caseModalKpis").innerHTML = item.kpis
      .map((k) => `<div class="case-kpi"><b>${k.val}</b><span>${k.lbl}</span></div>`)
      .join("");
    document.getElementById("caseModalCta").onclick = () => openBriefModal("growth");
    openModal("caseModal");
  }

  let reelInterval = null;
  let reelIndex = 0;
  let reelPlaying = true;

  function setReelSlide(i) {
    const slides = document.querySelectorAll(".reel-slide");
    const chips = document.querySelectorAll(".reel-ch");
    reelIndex = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle("active", idx === reelIndex));
    chips.forEach((c, idx) => c.classList.toggle("active", idx === reelIndex));
  }

  function startReel() {
    clearInterval(reelInterval);
    reelPlaying = true;
    const btn = document.getElementById("reelPlayToggle");
    if (btn) btn.textContent = "Pause";
    reelInterval = setInterval(() => setReelSlide(reelIndex + 1), 4600);
  }

  function stopReel() {
    clearInterval(reelInterval);
    reelPlaying = false;
    const btn = document.getElementById("reelPlayToggle");
    if (btn) btn.textContent = "Play";
  }

  function initModals() {
    document.querySelectorAll("[data-open-brief]").forEach((btn) => {
      btn.addEventListener("click", () => openBriefModal());
    });

    document.querySelectorAll("[data-open-reel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setReelSlide(0);
        openModal("reelModal");
        startReel();
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => closeModal(m.id));
        closeDrawer();
      }
    });

    document.querySelectorAll(".reel-ch").forEach((chip) => {
      chip.addEventListener("click", () => {
        setReelSlide(Number(chip.dataset.slide));
        if (reelPlaying) startReel();
      });
    });

    const reelPlayToggle = document.getElementById("reelPlayToggle");
    if (reelPlayToggle) {
      reelPlayToggle.addEventListener("click", () => {
        if (reelPlaying) stopReel();
        else startReel();
      });
    }

    // Brief form validation & submission (Mobile number only)
    const form = document.getElementById("briefForm");
    if (form) {
      const contactInput = document.getElementById("briefContact");
      if (contactInput) {
        contactInput.addEventListener("input", () => {
          contactInput.value = contactInput.value.replace(/[^\d+\s-]/g, "");
        });
      }

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const err = document.getElementById("briefError");
        const name = document.getElementById("briefName").value.trim();
        const phone = document.getElementById("briefContact").value.trim();
        const planId = document.getElementById("selectedPlanInput").value;
        const plan = PLANS.find((p) => p.id === planId) || PLANS[1];

        const digits = phone.replace(/\D/g, "");
        const hasLetters = /[a-zA-Z@]/.test(phone);
        const isValidMobile =
          !hasLetters &&
          (/^[6-9]\d{9}$/.test(digits) ||
            /^91[6-9]\d{9}$/.test(digits) ||
            /^0[6-9]\d{9}$/.test(digits) ||
            (digits.length >= 10 && digits.length <= 13));

        if (!name) {
          err.textContent = "Please enter your name.";
          err.classList.add("show");
          document.getElementById("briefName").focus();
          return;
        }
        if (!phone || !isValidMobile) {
          err.textContent = "Please enter a valid mobile number (10 digits, e.g. +91 98765 43210).";
          err.classList.add("show");
          document.getElementById("briefContact").focus();
          return;
        }
        err.classList.remove("show");

        document.getElementById("briefFormWrap").style.display = "none";
        document.getElementById("briefSuccessSummary").innerHTML =
          `<span><strong>Name:</strong> ${escapeHtml(name)}</span>` +
          `<span><strong>Mobile:</strong> ${escapeHtml(phone)}</span>` +
          `<span><strong>Plan:</strong> ${plan.name} — ${plan.price} ${plan.period}</span>`;
        document.getElementById("briefSuccessMsg").textContent =
          `Our partners will call or message you within one business day to kick off your ${plan.name} plan.`;
        document.getElementById("briefSuccess").classList.add("show");
        form.reset();
        setModalPlan("growth");
        showToast("Brief submitted to uniimize");
      });
    }

    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = copyBtn.dataset.email || "hello@uniimize.com";
        try {
          await navigator.clipboard.writeText(email);
          showToast(`Copied ${email}`);
        } catch {
          showToast(`Email: ${email}`);
        }
      });
    }
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  /* ------------------------------------------------------------------------
     5. Sticky Nav, Mobile Drawer, Scroll Reveal & Counters
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById("mobileDrawer");
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-backdrop.open")) {
      document.body.classList.remove("modal-open");
    }
  }

  function initNavigation() {
    const sticky = document.getElementById("stickyNav");
    const navLinks = document.querySelectorAll(".sticky-links a");
    const sections = ["home", "about", "services", "process"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const onScroll = () => {
      const y = window.scrollY;
      if (sticky) {
        const showSticky = window.innerWidth <= 1024 ? y > 140 : y > 480;
        sticky.classList.toggle("visible", showSticky);
      }

      let current = "home";
      sections.forEach((sec) => {
        if (y >= sec.offsetTop - 220) current = sec.id;
      });
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.dataset.nav === current);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const btnA = document.getElementById("mobileMenuBtn");
    const btnB = document.getElementById("mobileMenuBtnHero");
    const closeBtn = document.getElementById("mobileDrawerClose");
    if (btnA) btnA.addEventListener("click", openDrawer);
    if (btnB) btnB.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (drawer) {
      drawer.addEventListener("click", (e) => {
        if (e.target === drawer) closeDrawer();
      });
    }
    document.querySelectorAll("[data-close-drawer]").forEach((el) => {
      el.addEventListener("click", closeDrawer);
    });
  }

  function initScrollRevealAndCounters() {
    const reveals = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const counters = document.querySelectorAll("[data-count]");
    const countObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.dataset.count);
          const decimals = parseInt(el.dataset.decimals || "0", 10);
          const prefix = el.dataset.prefix || "";
          const suffix = el.dataset.suffix || "";
          const duration = 1150;
          const start = performance.now();

          const step = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          obs.unobserve(el);
        });
      },
      { threshold: 0.45 }
    );
    counters.forEach((el) => countObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    renderServices();
    renderPlans();
    renderWork();
    renderProcess();
    initOrbitHero();
    initVoices();
    initModals();
    initNavigation();
    initScrollRevealAndCounters();
  });
})();
