const projects = [
  {
    title: 'ExtruForce – Billet Planning System',
    category: 'Android application · June 2026',
    tone: 'orange',
    description:
      'Aluminium extrusion manufacturing planning application developed for Sharvaya Metals Ltd. to simplify billet calculations and support production planning.',
    role: 'Android Application Developer at Sharvaya Metals Ltd. (CV)',
    technologies: ['Kotlin Multiplatform'],
    features: ['Calculates billet weights', 'Manages billet requirements', 'Supports production planning'],
    status: 'Not stated in CV',
    links: [],
  },
  {
    title: 'Vehicle Management System',
    category: 'Web application · November 2025',
    tone: 'blue',
    description:
      'A web-based application for managing vehicle information, driver details, maintenance records, and trip history through a centralized platform.',
    role: 'Not specified in CV',
    technologies: ['React.js', 'Node.js'],
    features: ['Vehicle information', 'Driver details', 'Maintenance records', 'Trip history'],
    status: 'Not stated in CV',
    links: [{ label: 'GitHub repository', href: 'https://github.com/sourabh32498/vehicle-management-system-' }],
  },
  {
    title: 'Karanjkar Tailors',
    category: 'Web application · September 2025',
    tone: 'amber',
    description:
      'A tailoring management application designed to manage customer information, measurements, orders, and delivery details.',
    role: 'Not specified in CV',
    technologies: ['React.js', 'Node.js'],
    features: ['Customer information', 'Measurements', 'Orders', 'Delivery details'],
    status: 'Not stated in CV',
    links: [
      { label: 'Live demo', href: 'https://sourabh32498.github.io/karanjkar_tailors-/' },
      { label: 'Frontend demo', href: 'https://sourabh32498.github.io/Karanjkartailorsfrontend/' },
    ],
  },
  {
    title: 'Furni-Atelier',
    category: 'Website · November 2024',
    tone: 'orange',
    description:
      'A modern furniture website for exploring collections, viewing product information, and discovering interior design ideas.',
    role: 'Not specified in CV',
    technologies: ['React.js'],
    features: ['Furniture collections', 'Product information', 'Interior design ideas'],
    status: 'Not stated in CV',
    links: [],
  },
  {
    title: 'Library Management System',
    category: 'Web application · January 2024',
    tone: 'blue',
    description: 'A web-based management application for library-related information and records.',
    role: 'Not specified in CV',
    technologies: ['PHP', 'MySQL'],
    features: ['Library information', 'Library records'],
    status: 'Not stated in CV',
    links: [],
  },
  {
    title: 'College Management System',
    category: 'Web application · September 2023',
    tone: 'amber',
    description:
      'A web-based application designed to manage student records, faculty information, courses, and administrative activities.',
    role: 'Not specified in CV',
    technologies: ['React.js', 'Node.js'],
    features: ['Student records', 'Faculty information', 'Courses', 'Administrative activities'],
    status: 'Not stated in CV',
    links: [],
  },
  {
    title: 'Hospital Management System',
    category: 'Web application · July 2023',
    tone: 'orange',
    description: 'A web application developed to manage hospital operations, including doctor and patient information.',
    role: 'Not specified in CV',
    technologies: ['PHP', 'MySQL'],
    features: ['Doctor information', 'Patient information', 'Hospital operations'],
    status: 'Not stated in CV',
    links: [],
  },
  {
    title: 'Old Age Home Management System',
    category: 'Web application · August 2022',
    tone: 'blue',
    description: 'A web-based application for maintaining senior citizen records and old age home information.',
    role: 'Not specified in CV',
    technologies: ['PHP', 'MySQL'],
    features: ['Senior citizen records', 'Old age home information'],
    status: 'Not stated in CV',
    links: [],
  },
  {
    title: 'Online Crime Reporting System',
    category: 'Web application · August 2022',
    tone: 'amber',
    description: 'A web application that lets users report crimes online and upload images or videos of crime scenes.',
    role: 'Not specified in CV',
    technologies: ['PHP', 'MySQL'],
    features: ['Online crime reporting', 'Image and video upload'],
    status: 'Not stated in CV',
    links: [],
  },
  {
    title: 'Student Result Management System',
    category: 'Web application · March 2022',
    tone: 'orange',
    description: 'A web-based application for maintaining student details and managing academic results.',
    role: 'Not specified in CV',
    technologies: ['PHP', 'MySQL'],
    features: ['Student details', 'Academic results'],
    status: 'Not stated in CV',
    links: [],
  },
  {
    title: 'Python Backend & Automation',
    category: 'Professional work sample · 2026',
    tone: 'blue',
    description:
      'A portfolio summary of the Python backend and automation responsibilities described under the RB Tech Services role; the CV does not name separate applications.',
    role: 'Backend Python Developer at RB Tech Services · March–May 2026',
    technologies: ['Python'],
    features: ['Automated repetitive tasks with scripts', 'Contributed to design, development, and testing', 'Optimized Python code'],
    status: 'No standalone project status stated in CV',
    links: [],
  },
  {
    title: 'Website Development Work',
    category: 'Professional work sample · 2022–2026',
    tone: 'amber',
    description:
      'A summary of website development work described in the CV, including building interfaces from mockups and supporting responsive design.',
    role: 'Website Developer · February 2022–March 2026; employer not specified in CV',
    technologies: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'AJAX', 'JSON'],
    features: ['Functional web interfaces from mockups', 'Responsive layouts', 'API integration work'],
    status: 'Collection summary; no individual project status stated',
    links: [],
  },
  {
    title: 'SkyMeher Tech',
    category: 'IT startup · User-provided portfolio information',
    tone: 'orange',
    description:
      'The IT startup described in the portfolio brief, focused on CRM, HRM, custom software, and AI workflow automation.',
    role: 'Startup role and implementation details are not specified in the CV',
    technologies: ['Specific technologies not provided'],
    features: ['CRM', 'HRM', 'Custom software', 'AI workflow automation'],
    status: 'Not stated in CV or portfolio brief',
    links: [],
  },
]

const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])

function renderProject(project, index) {
  const mark = project.title
    .split(/[\s–&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
  const technologies = project.technologies.map((technology) => `<li>${escapeHTML(technology)}</li>`).join('')
  const features = project.features.map((feature) => `<li>${escapeHTML(feature)}</li>`).join('')
  const links = project.links.map((link) =>
    `<a class="project-link" href="${escapeHTML(link.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.label)} ↗</a>`,
  ).join('')

  return `
    <article class="surface-card project-card reveal" style="--reveal-delay:${(index % 3) * 55}ms">
      <div class="project-art" data-tone="${escapeHTML(project.tone)}" aria-hidden="true">
        <div class="art-topline"><span class="art-category">${escapeHTML(project.category)}</span><span class="art-mark">${escapeHTML(mark)}</span></div>
        <div class="art-bottomline"><span class="art-name">${escapeHTML(project.title)}</span><span class="art-decoration"><span></span><span></span><span></span></span></div>
      </div>
      <div class="project-body">
        <p class="project-meta">${escapeHTML(project.category)}</p>
        <h3>${escapeHTML(project.title)}</h3>
        <p class="project-description">${escapeHTML(project.description)}</p>
        <ul class="project-tech" aria-label="Technologies">${technologies}</ul>
        <details class="project-details">
          <summary>Role, features &amp; status</summary>
          <div class="project-detail-content">
            <p><strong>Role:</strong> ${escapeHTML(project.role)}</p>
            <p><strong>CV-described features:</strong></p>
            <ul>${features}</ul>
            <p><strong>Status:</strong> ${escapeHTML(project.status)}</p>
            <div class="project-links">${links || '<span>Repository or demo link not available in the supplied materials.</span>'}</div>
          </div>
        </details>
      </div>
    </article>`
}

const projectGrid = document.querySelector('#project-grid')
if (projectGrid) {
  projectGrid.innerHTML = projects.map(renderProject).join('')
}

const certificateDialog = document.querySelector('.certificate-dialog')
const certificateDialogTitle = document.querySelector('#certificate-dialog-title')
const certificateDialogCaption = document.querySelector('#certificate-dialog-caption')
const certificateDialogImage = document.querySelector('.certificate-dialog-image')
const certificateDialogClose = document.querySelector('[data-certificate-close]')

if (certificateDialog && certificateDialogTitle && certificateDialogCaption && certificateDialogImage) {
  document.querySelectorAll('[data-certificate-view]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (typeof certificateDialog.showModal !== 'function') return

      event.preventDefault()
      const title = link.dataset.certificateTitle || 'Certificate'
      certificateDialogTitle.textContent = title
      certificateDialogCaption.textContent = link.dataset.certificateCaption || ''
      certificateDialogImage.src = link.href
      certificateDialogImage.alt = `Full-size image of the ${title} certificate awarded to Sourabh Karanjkar.`
      certificateDialog.showModal()
    })
  })

  if (certificateDialogClose) {
    certificateDialogClose.addEventListener('click', () => certificateDialog.close())
  }

  certificateDialog.addEventListener('click', (event) => {
    if (event.target === certificateDialog) certificateDialog.close()
  })
}

const navigationToggle = document.querySelector('.nav-toggle')
const navigationPanel = document.querySelector('#primary-navigation')

function closeNavigation() {
  if (!navigationToggle || !navigationPanel) return
  navigationToggle.setAttribute('aria-expanded', 'false')
  navigationToggle.setAttribute('aria-label', 'Open navigation menu')
  navigationPanel.classList.remove('is-open')
}

if (navigationToggle && navigationPanel) {
  navigationToggle.addEventListener('click', () => {
    const isExpanded = navigationToggle.getAttribute('aria-expanded') === 'true'
    navigationToggle.setAttribute('aria-expanded', String(!isExpanded))
    navigationToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu')
    navigationPanel.classList.toggle('is-open', !isExpanded)
  })

  navigationPanel.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', closeNavigation)
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeNavigation()
  })
}

const roleElement = document.querySelector('[data-typing]')
const roles = ['Python backend development', 'Full-stack development', 'Website development', 'Android application development']
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (roleElement && !prefersReducedMotion) {
  let roleIndex = 0
  let letterIndex = roles[0].length
  let deleting = true

  const typeNext = () => {
    const currentRole = roles[roleIndex]
    letterIndex += deleting ? -1 : 1
    roleElement.textContent = currentRole.slice(0, letterIndex)

    let delay = deleting ? 45 : 85
    if (letterIndex === 0) {
      deleting = false
      roleIndex = (roleIndex + 1) % roles.length
      delay = 350
    } else if (letterIndex === roles[roleIndex].length) {
      deleting = true
      delay = 1500
    }

    window.setTimeout(typeNext, delay)
  }

  window.setTimeout(typeNext, 1800)
}

const revealElements = document.querySelectorAll('.reveal')
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  document.documentElement.classList.add('js-enabled')
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
    })
  }, { threshold: 0.12 })

  revealElements.forEach((element) => revealObserver.observe(element))
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'))
}

const sectionLinks = [...document.querySelectorAll('.nav-links a')]
const observedSections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean)

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      sectionLinks.forEach((link) => {
        const isCurrent = link.getAttribute('href') === `#${entry.target.id}`
        link.classList.toggle('is-active', isCurrent)
        if (isCurrent) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      })
    })
  }, { rootMargin: '-35% 0px -55% 0px' })

  observedSections.forEach((section) => sectionObserver.observe(section))
}

const backToTop = document.querySelector('.back-to-top')
if (backToTop) {
  const updateBackToTop = () => {
    backToTop.hidden = window.scrollY < 600
  }
  window.addEventListener('scroll', updateBackToTop, { passive: true })
  updateBackToTop()
}

const yearElement = document.querySelector('[data-current-year]')
if (yearElement) yearElement.textContent = String(new Date().getFullYear())

const contactForm = document.querySelector('#contact-form')
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault()
    const formData = new FormData(contactForm)
    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const message = String(formData.get('message') || '').trim()
    const status = document.querySelector('#form-status')

    if (!name || !email || !message) {
      if (status) status.textContent = 'Please complete each field before continuing.'
      return
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:karanjkarsourabh58@gmail.com?subject=${subject}&body=${body}`
    if (status) status.textContent = 'Your email app should open with the message ready to send.'
  })
}
