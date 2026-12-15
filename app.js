/* Tlema Tech Labs — Interactive Telemetry, X-Ray & Responsive Navigation */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Drawer Toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Live Portrait Photo Uploader (Preserves Directional Black Fade)
  const portraitUpload = document.getElementById('portraitUpload');
  const heroPortrait = document.getElementById('heroPortrait');

  if (portraitUpload && heroPortrait) {
    portraitUpload.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        heroPortrait.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // 3. Interactive Telemetry Radar Simulator
  const modeData = {
    gps: {
      proto: 'GNSS + A-GPS MULTI-BAND',
      coord: '-26.2485° S, 27.8540° E',
      acc: '± 3.2m HIGH PRECISION',
      top: '34%',
      left: '64%'
    },
    imei: {
      proto: 'CARRIER CELL-ID / IMEI HANDSHAKE',
      coord: '-26.2312° S, 27.8719° E',
      acc: '± 45m SECTOR LOCK',
      top: '62%',
      left: '36%'
    },
    mesh: {
      proto: 'BLE BEACON + WI-FI BSSID TRIANGULATION',
      coord: '-26.2541° S, 27.8612° E',
      acc: '± 1.8m INDOOR PROXIMITY',
      top: '44%',
      left: '48%'
    }
  };

  const modeBtns = document.querySelectorAll('.mode-btn');
  const protoVal = document.getElementById('protoVal');
  const coordVal = document.getElementById('coordVal');
  const accVal = document.getElementById('accVal');
  const statusVal = document.getElementById('statusVal');
  const radarBlip = document.getElementById('radarBlip');
  const pingBtn = document.getElementById('pingBtn');

  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.dataset.mode;
      const data = modeData[key];
      if (data) {
        protoVal.textContent = data.proto;
        coordVal.textContent = data.coord;
        accVal.textContent = data.acc;
        radarBlip.style.top = data.top;
        radarBlip.style.left = data.left;
        statusVal.textContent = 'PROTOCOL SWITCHED — READY';
      }
    });
  });

  if (pingBtn) {
    pingBtn.addEventListener('click', () => {
      statusVal.textContent = 'PINGING TARGET SIGNAL...';
      statusVal.style.color = '#00f0ff';

      setTimeout(() => {
        const randTop = Math.floor(24 + Math.random() * 52) + '%';
        const randLeft = Math.floor(24 + Math.random() * 52) + '%';
        const lat = (-26.20 - Math.random() * 0.09).toFixed(4);
        const lon = (27.82 + Math.random() * 0.09).toFixed(4);

        radarBlip.style.top = randTop;
        radarBlip.style.left = randLeft;
        coordVal.textContent = `${lat}° S, ${lon}° E`;
        statusVal.textContent = 'LOCK CONFIRMED // TELEMETRY VERIFIED';
        statusVal.style.color = '#10b981';
      }, 650);
    });
  }

  // 4. Interactive Hardware X-Ray Hotspots
  const partsData = {
    display: {
      badge: 'MODULE 01 // DISPLAY',
      title: 'OLED & Digitizer Assembly',
      desc: 'Full replacement of cracked, dead-pixel, or ghost-touch AMOLED/LCD panels with TrueTone and refresh-rate calibration preserved.',
      time: '45 – 90 Mins',
      method: 'Display Tester & Seal Press'
    },
    board: {
      badge: 'MODULE 02 // LOGIC BOARD',
      title: 'Micro-Soldering & IC Reballing',
      desc: 'Microscope-guided trace repair, audio/touch IC replacement, and ultrasonic corrosion cleaning for liquid-damaged motherboards.',
      time: '24 – 48 Hours',
      method: 'Thermal Cam & DC Power Supply'
    },
    rf: {
      badge: 'MODULE 03 // RF & TELEMETRY',
      title: 'Baseband, GPS & Signal Diagnostics',
      desc: 'Restoration of "No Service" baseband faults alongside authorized GPS/network telemetry setup for theft recovery.',
      time: '2 – 6 Hours',
      method: 'RF Spectrum & IMEI Telemetry'
    },
    battery: {
      badge: 'MODULE 04 // POWER CELL',
      title: 'High-Cycle Battery Replacement',
      desc: 'Zero-cycle OEM-grade lithium cells installed with fresh adhesive strips and BMS health verification.',
      time: '30 – 45 Mins',
      method: 'Cycle & Current Draw Analyzer'
    },
    port: {
      badge: 'MODULE 05 // CHARGING SYSTEM',
      title: 'USB-C / Lightning & Tristar IC',
      desc: 'Precision port replacement and charging controller (U2/Hydra) diagnostics to resolve slow or dead charging.',
      time: '60 – 90 Mins',
      method: 'USB-PD Protocol Meter'
    }
  };

  const hotspots = document.querySelectorAll('.hotspot');
  const xrayBadge = document.getElementById('xrayBadge');
  const xrayTitle = document.getElementById('xrayTitle');
  const xrayDesc = document.getElementById('xrayDesc');
  const xrayTime = document.getElementById('xrayTime');
  const xrayMethod = document.getElementById('xrayMethod');

  hotspots.forEach(spot => {
    spot.addEventListener('click', () => {
      hotspots.forEach(s => s.classList.remove('active'));
      spot.classList.add('active');
      const info = partsData[spot.dataset.part];
      if (info) {
        xrayBadge.textContent = info.badge;
        xrayTitle.textContent = info.title;
        xrayDesc.textContent = info.desc;
        xrayTime.textContent = info.time;
        xrayMethod.textContent = info.method;
      }
    });
  });

  // 5. Ticket Generator & WhatsApp Dispatch
  const ticketForm = document.getElementById('ticketForm');
  const ticketOutput = document.getElementById('ticketOutput');
  const ticketCode = document.getElementById('ticketCode');
  const copyTicketBtn = document.getElementById('copyTicketBtn');
  const waSendBtn = document.getElementById('waSendBtn');

  if (ticketForm) {
    ticketForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = 'TTL-2026-' + Math.floor(100 + Math.random() * 899);
      const client = document.getElementById('clientName').value.trim();
      const service = document.getElementById('serviceType').value;
      const device = document.getElementById('deviceModel').value.trim();
      const urgency = document.getElementById('urgency').value;
      const notes = document.getElementById('issueNotes').value.trim();

      const summary = `[TLEMA TECH LABS // DISPATCH TICKET]
Ticket ID : ${id}
Technician: Siyabonga Tlema
Client    : ${client}
Service   : ${service}
Device    : ${device}
Priority  : ${urgency}
Notes     : ${notes}`;

      ticketCode.textContent = id;
      ticketOutput.textContent = summary;
      waSendBtn.href = `https://wa.me/?text=${encodeURIComponent(summary)}`;
    });
  }

  if (copyTicketBtn) {
    copyTicketBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(ticketOutput.textContent).then(() => {
        const orig = copyTicketBtn.textContent;
        copyTicketBtn.textContent = 'Copied!';
        setTimeout(() => { copyTicketBtn.textContent = orig; }, 1800);
      });
    });
  }

  // 6. Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));

  // 7. Ambient Signal Mesh Canvas in Hero
  const canvas = document.getElementById('signalCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const colors = ['#00f0ff', '#8b5cf6', '#10b981'];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const count = window.innerWidth < 640 ? 22 : 42;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        color: colors[i % colors.length]
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${(1 - dist / 120) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(animate);
    };
    animate();
  }
});
