import { useState } from 'react';

export function PortfolioPage({onPageChange}){
    const [selectedCategory, setSelectedCategory] = useState('All');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A modern e-commerce platform built with React and Next.js, featuring shopping cart, payment integration, and admin dashboard.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      technologies: ['React', 'Next.js', 'TypeScript', 'Bootstrap', 'Stripe', 'PostgreSQL'],
      category: 'Web Application',
      date: '2024',
      featured: true,
      stats: {
        rating: 4.9,
        reviews: 127,
        users: '10K+'
      }
    },
    {
      id: 2,
      title: 'SaaS Dashboard',
      description: 'Analytics dashboard for a SaaS application with real-time data visualization, user management, and subscription handling.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      technologies: ['React', 'D3.js', 'Chart.js', 'Node.js', 'Express', 'MongoDB'],
      category: 'Dashboard',
      date: '2024',
      featured: true,
      stats: {
        rating: 4.8,
        reviews: 89,
        users: '5K+'
      }
    },
    {
      id: 3,
      title: 'Healthcare App',
      description: 'Patient management system for healthcare providers with appointment scheduling, medical records, and telemedicine features.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop',
      technologies: ['React', 'TypeScript', 'Firebase', 'WebRTC', 'Bootstrap'],
      category: 'Mobile App',
      date: '2023',
      featured: false,
      stats: {
        rating: 4.7,
        reviews: 156,
        users: '15K+'
      }
    },
    {
      id: 4,
      title: 'Real Estate Platform',
      description: 'Property listing and management platform with advanced search, virtual tours, and mortgage calculator.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop',
      technologies: ['Next.js', 'React', 'GraphQL', 'Prisma', 'PostgreSQL', 'AWS'],
      category: 'Web Application',
      date: '2023',
      featured: false,
      stats: {
        rating: 4.6,
        reviews: 203,
        users: '25K+'
      }
    },
    {
      id: 5,
      title: 'Learning Management System',
      description: 'Online education platform with course creation, student progress tracking, and interactive video lessons.',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'AWS S3'],
      category: 'Education',
      date: '2023',
      featured: false,
      stats: {
        rating: 4.8,
        reviews: 94,
        users: '8K+'
      }
    },
    {
      id: 6,
      title: 'Fitness Tracking App',
      description: 'Personal fitness tracking application with workout plans, nutrition logging, and progress analytics.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
      technologies: ['React Native', 'Redux', 'Firebase', 'Chart.js', 'Expo'],
      category: 'Mobile App',
      date: '2022',
      featured: false,
      stats: {
        rating: 4.5,
        reviews: 67,
        users: '12K+'
      }
    }
  ];

  const categories = ['All', 'Web Application', 'Dashboard', 'Mobile App', 'Education'];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const featuredProjects = projects.filter(project => project.featured);
    return (<div className="min-h-screen py-20">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-2 fw-bold text-dark mb-3">My Portfolio</h1>
          <p className="lead text-muted">
            Showcasing successful projects that demonstrate my expertise in modern web development
          </p>
        </div>

        {/* Stats */}
        <section className="mb-5">
          <div className="row g-4 text-center">
            <div className="col-lg-3 col-md-6">
              <div className="h2 fw-bold text-dark mb-2">50+</div>
              <div className="text-muted">Projects Completed</div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="h2 fw-bold text-dark mb-2">95%</div>
              <div className="text-muted">Client Satisfaction</div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="h2 fw-bold text-dark mb-2">500K+</div>
              <div className="text-muted">Users Served</div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="h2 fw-bold text-dark mb-2">24/7</div>
              <div className="text-muted">Support Available</div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="mb-5">
          <h2 className="display-6 fw-bold text-dark mb-4">Featured Projects</h2>
          <div className="row g-4">
            {featuredProjects.map((project) => (
              <div key={project.id} className="col-lg-6">
                <div className="card card-hover h-100 overflow-hidden">
                  <div className="position-relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="card-img-top object-cover"
                      style={{height: '200px'}}
                    />
                    <div className="position-absolute top-0 start-0 m-3">
                      <span className="badge bg-primary">Featured</span>
                    </div>
                    <div className="position-absolute bottom-0 end-0 m-3">
                      <div className="bg-white rounded-pill px-3 py-1 d-flex align-items-center">
                        <i className="bi bi-star-fill rating-star me-1"></i>
                        <span className="small fw-medium">{project.stats.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <h5 className="card-title fw-bold">{project.title}</h5>
                        <div className="d-flex align-items-center text-muted small">
                          <i className="bi bi-calendar me-1"></i>
                          <span className="me-3">{project.date}</span>
                          <i className="bi bi-tag me-1"></i>
                          <span>{project.category}</span>
                        </div>
                      </div>
                    </div>
                    <p className="card-text text-muted">{project.description}</p>
                    
                    <div className="mb-3">
                      <div className="d-flex flex-wrap gap-1">
                        {project.technologies.map((tech, index) => (
                          <span key={index} className="badge bg-primary bg-opacity-10 text-primary small">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center text-muted small">
                        <span className="me-3">{project.stats.users} users</span>
                        <span>{project.stats.reviews} reviews</span>
                      </div>
                      <div className="d-flex gap-2">
                        <button className="btn btn-outline-secondary btn-sm">
                          <i className="bi bi-github"></i>
                        </button>
                        <button className="btn btn-primary btn-sm">
                          <i className="bi bi-box-arrow-up-right me-1"></i>
                          Demo
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* All Projects */}
        <section className="mb-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
            <h2 className="display-6 fw-bold text-dark mb-3 mb-md-0">All Projects</h2>
            
            {/* Category Filter */}
            <div className="d-flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`btn btn-sm ${
                    selectedCategory === category 
                      ? 'btn-rilvo' 
                      : 'btn-outline-secondary'
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4">
            {filteredProjects.map((project) => (
              <div key={project.id} className="col-lg-4 col-md-6">
                <div className="card card-hover h-100 overflow-hidden">
                  <div className="position-relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="card-img-top object-cover"
                      style={{height: '200px'}}
                    />
                    <div className="position-absolute top-0 start-0 m-3">
                      <span className="badge bg-light text-dark">{project.category}</span>
                    </div>
                  </div>
                  
                  <div className="card-body">
                    <h6 className="card-title fw-bold">{project.title}</h6>
                    <p className="card-text text-muted small line-clamp-2">
                      {project.description}
                    </p>
                    
                    <div className="mb-3">
                      <div className="d-flex flex-wrap gap-1">
                        {project.technologies.slice(0, 3).map((tech, index) => (
                          <span key={index} className="badge bg-primary bg-opacity-10 text-primary" style={{fontSize: '0.7rem'}}>
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="badge bg-secondary bg-opacity-10 text-secondary" style={{fontSize: '0.7rem'}}>
                            +{project.technologies.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center">
                        <i className="bi bi-star-fill rating-star me-1 small"></i>
                        <span className="small fw-medium me-1">{project.stats.rating}</span>
                        <span className="small text-muted">({project.stats.reviews})</span>
                      </div>
                      <div className="d-flex gap-1">
                        <button className="btn btn-outline-secondary btn-sm p-1">
                          <i className="bi bi-box-arrow-up-right"></i>
                        </button>
                        <button className="btn btn-outline-secondary btn-sm p-1">
                          <i className="bi bi-github"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <div className="gradient-rilvo-light rounded-3 p-5">
            <h2 className="display-5 fw-bold text-dark mb-3">Like What You See?</h2>
            <p className="lead text-muted mb-4">
              Let's create something amazing together. I'd love to hear about your project and discuss how I can help bring your vision to life.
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
    </div>)
}