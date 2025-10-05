export function ServicesPage({onPageChange}){
    const services = [
    {
      icon: 'bi-code-slash',
      title: 'Frontend Development',
      description: 'Build modern, responsive web applications using cutting-edge technologies',
      features: [
        'React & Next.js Applications',
        'TypeScript Implementation',
        'Responsive Design',
        'Performance Optimization',
        'Cross-browser Compatibility',
        'SEO Optimization'
      ],
      technologies: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
      price: 'Starting at $2,500',
      gradient: 'bg-primary'
    },
    {
      icon: 'bi-palette',
      title: 'UI/UX Design',
      description: 'Create intuitive and visually appealing user interfaces that convert',
      features: [
        'User Experience Research',
        'Wireframing & Prototyping',
        'Visual Design Systems',
        'Accessibility Compliance',
        'Mobile-First Design',
        'Brand Integration'
      ],
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'Principle', 'InVision'],
      price: 'Starting at $1,500',
      gradient: 'bg-warning'
    },
    {
      icon: 'bi-globe',
      title: 'Web Application Development',
      description: 'Full-stack web applications with modern architecture and scalability',
      features: [
        'Single Page Applications',
        'Progressive Web Apps',
        'API Integration',
        'Database Design',
        'Authentication Systems',
        'Real-time Features'
      ],
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL'],
      price: 'Starting at $3,500',
      gradient: 'bg-success'
    },
    {
      icon: 'bi-phone',
      title: 'Mobile-First Development',
      description: 'Responsive applications optimized for all devices and screen sizes',
      features: [
        'Mobile-First Approach',
        'Touch-Friendly Interface',
        'Offline Functionality',
        'App-like Experience',
        'Performance Optimization',
        'Cross-platform Support'
      ],
      technologies: ['React Native', 'PWA', 'Responsive Design', 'Touch Events'],
      price: 'Starting at $2,000',
      gradient: 'bg-danger'
    },
    {
      icon: 'bi-lightning-fill',
      title: 'Performance Optimization',
      description: 'Optimize existing applications for speed, SEO, and user experience',
      features: [
        'Page Speed Optimization',
        'Code Splitting',
        'Image Optimization',
        'SEO Improvements',
        'Core Web Vitals',
        'Accessibility Audit'
      ],
      technologies: ['Lighthouse', 'WebPageTest', 'Google Analytics', 'GTM'],
      price: 'Starting at $1,000',
      gradient: 'bg-info'
    },
    {
      icon: 'bi-gear-fill',
      title: 'Maintenance & Support',
      description: 'Ongoing maintenance and support for your web applications',
      features: [
        'Regular Updates',
        'Bug Fixes',
        'Security Monitoring',
        'Performance Monitoring',
        'Content Updates',
        'Technical Support'
      ],
      technologies: ['Monitoring Tools', 'Analytics', 'Version Control', 'CI/CD'],
      price: 'Starting at $500/month',
      gradient: 'bg-secondary'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We start by understanding your goals, target audience, and project requirements.'
    },
    {
      step: '02',
      title: 'Design & Wireframing',
      description: 'Create detailed wireframes and design mockups to visualize the final product.'
    },
    {
      step: '03',
      title: 'Development',
      description: 'Build your application using modern technologies and best practices.'
    },
    {
      step: '04',
      title: 'Testing & Launch',
      description: 'Rigorous testing followed by deployment and launch support.'
    }
  ];

    return (
        <div className="min-h-screen py-20">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-2 fw-bold text-dark mb-3">My Services</h1>
          <p className="lead text-muted">
            Comprehensive web development solutions tailored to your business needs
          </p>
        </div>

        {/* Services Grid */}
        <section className="mb-5">
          <div className="row g-4">
            {services.map((service, index) => (
              <div key={index} className="col-lg-6">
                <div className="card card-hover h-100">
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div className={`icon-container ${service.gradient} bg-opacity-10`}>
                        <i className={`${service.icon} text-primary fs-1`}></i>
                      </div>
                      <div className="text-end">
                        <div className="h4 fw-bold text-dark">{service.price}</div>
                      </div>
                    </div>
                    
                    <h4 className="card-title fw-bold text-dark mb-3">{service.title}</h4>
                    <p className="card-text text-muted mb-4">{service.description}</p>
                    
                    <div className="mb-4">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="d-flex align-items-center mb-2">
                          <i className="bi bi-check-circle-fill text-success me-2"></i>
                          <span className="small text-muted">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div>
                      <h6 className="fw-medium text-dark mb-2">Technologies Used:</h6>
                      <div className="d-flex flex-wrap gap-2">
                        {service.technologies.map((tech, idx) => (
                          <span key={idx} className="badge bg-primary bg-opacity-10 text-primary">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Process Section */}
        <section className="mb-5">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-dark mb-3">My Process</h2>
            <p className="lead text-muted">
              A proven methodology that ensures successful project delivery every time
            </p>
          </div>

          <div className="row g-4">
            {process.map((step, index) => (
              <div key={index} className="col-lg-3 col-md-6 text-center">
                <div className="icon-container gradient-rilvo mx-auto mb-4">
                  <span className="text-white fw-bold h4 mb-0">{step.step}</span>
                </div>
                <h4 className="fw-bold text-dark mb-3">{step.title}</h4>
                <p className="text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Tiers */}
        <section className="mb-5">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-dark mb-3">Pricing Packages</h2>
            <p className="lead text-muted">
              Choose the package that best fits your project needs and budget
            </p>
          </div>

          <div className="row g-4">
            {/* Starter Package */}
            <div className="col-lg-4">
              <div className="card card-hover h-100">
                <div className="card-header text-center bg-transparent border-0">
                  <h4 className="card-title fw-bold">Starter</h4>
                  <div className="h2 fw-bold text-dark mb-2">$1,500</div>
                  <p className="text-muted">Perfect for small businesses and startups</p>
                </div>
                <div className="card-body">
                  <div className="mb-4">
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>5-page responsive website</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Mobile-first design</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Contact form integration</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Basic SEO optimization</span>
                    </div>
                  </div>
                  <button 
                    className="btn btn-outline-primary w-100"
                    onClick={() => onPageChange('contact')}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </div>

            {/* Professional Package */}
            <div className="col-lg-4">
              <div className="card card-hover h-100 border-primary position-relative">
                <div className="position-absolute top-0 start-50 translate-middle">
                  <span className="badge bg-primary px-3 py-2">Most Popular</span>
                </div>
                <div className="card-header text-center gradient-rilvo text-white">
                  <h4 className="card-title fw-bold text-white">Professional</h4>
                  <div className="h2 fw-bold mb-2">$3,500</div>
                  <p className="text-white-50">Ideal for growing businesses</p>
                </div>
                <div className="card-body">
                  <div className="mb-4">
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Custom web application</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Advanced animations</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>CMS integration</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Performance optimization</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>3 months support</span>
                    </div>
                  </div>
                  <button 
                    className="btn btn-rilvo w-100"
                    onClick={() => onPageChange('contact')}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </div>

            {/* Enterprise Package */}
            <div className="col-lg-4">
              <div className="card card-hover h-100">
                <div className="card-header text-center bg-transparent border-0">
                  <h4 className="card-title fw-bold">Enterprise</h4>
                  <div className="h2 fw-bold text-dark mb-2">$7,500+</div>
                  <p className="text-muted">For large-scale applications</p>
                </div>
                <div className="card-body">
                  <div className="mb-4">
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Full-stack application</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Database integration</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>API development</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Advanced security</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>12 months support</span>
                    </div>
                  </div>
                  <button 
                    className="btn btn-outline-primary w-100"
                    onClick={() => onPageChange('contact')}
                  >
                    Contact for Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <div className="gradient-rilvo-light rounded-3 p-5">
            <h2 className="display-5 fw-bold text-dark mb-3">Ready to Get Started?</h2>
            <p className="lead text-muted mb-4">
              Let's discuss your project and find the perfect solution for your needs
            </p>
            <button
              onClick={() => onPageChange('contact')}
              className="btn btn-rilvo btn-lg"
            >
              Start Your Project
              <i className="bi bi-arrow-right ms-2"></i>
            </button>
          </div>
        </section>
      </div>
    </div>
)
}