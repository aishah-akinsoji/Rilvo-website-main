import {useState} from 'react';

export function ContactPage(){
    const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
    projectType: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const projectTypes = [
    'Web Application', 'E-commerce', 'SaaS Platform', 'Mobile App', 'Landing Page', 'Other'
  ];

  const budgetRanges = [
    '$1,000 - $5,000', '$5,000 - $15,000', '$15,000 - $50,000', '$50,000+'
  ];

    return (
        <div className="min-h-screen py-20">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-2 fw-bold text-dark mb-3">Get In Touch</h1>
          <p className="lead text-muted">
            Ready to start your project? Let's discuss how I can help bring your vision to life
          </p>
        </div>

        <div className="row g-5">
          {/* Contact Form */}
          <div className="col-lg-8">
            <div className="card shadow-lg border-0">
              <div className="card-header bg-transparent border-0 pb-0">
                <h3 className="card-title fw-bold">Start Your Project</h3>
                <p className="text-muted mb-0">
                  Fill out the form below and I'll get back to you within 24 hours
                </p>
              </div>
              <div className="card-body p-4">
                {isSubmitted ? (
                  <div className="text-center py-5">
                    <div className="icon-container bg-success bg-opacity-10 mx-auto mb-4">
                      <i className="bi bi-check-circle-fill text-success fs-1"></i>
                    </div>
                    <h4 className="fw-bold text-dark mb-3">Message Sent!</h4>
                    <p className="text-muted mb-4">
                      Thank you for reaching out. I'll get back to you within 24 hours.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="btn btn-outline-primary"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form action="https://getform.io/f/byvyrkna" method="POST" onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label htmlFor="name" className="form-label">Full Name *</label>
                        <input
                          type="text"
                          className="form-control form-control-rilvo"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="col-md-6">
                        <label htmlFor="email" className="form-label">Email Address *</label>
                        <input
                          type="email"
                          className="form-control form-control-rilvo"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="row g-3 mt-1">
                      <div className="col-md-6">
                        <label htmlFor="company" className="form-label">Company</label>
                        <input
                          type="text"
                          className="form-control form-control-rilvo"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          placeholder="Your Company"
                        />
                      </div>
                      <div className="col-md-6">
                        <label htmlFor="budget" className="form-label">Budget Range</label>
                        <select
                          className="form-select form-control-rilvo"
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleInputChange}
                        >
                          <option value="">Select budget range</option>
                          {budgetRanges.map((range) => (
                            <option key={range} value={range}>{range}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="form-label">Project Type</label>
                      <div className="d-flex flex-wrap gap-2">
                        {projectTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            className={`badge ${
                              formData.projectType === type 
                                ? 'badge-rilvo' 
                                : 'badge-outline-rilvo'
                            } fs-6 px-3 py-2`}
                            onClick={() => setFormData(prev => ({ ...prev, projectType: type }))}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4">
                      <label htmlFor="message" className="form-label">Project Description *</label>
                      <textarea
                        className="form-control form-control-rilvo"
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        placeholder="Tell me about your project, goals, and any specific requirements..."
                      ></textarea>
                    </div>

                    <div className="mt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn btn-rilvo btn-lg w-100"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="spinner-rilvo me-2"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-send me-2"></i>
                            Send Message
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Contact Info & Quick Actions */}
          <div className="col-lg-4">
            <div className="row g-4">
              {/* Contact Information */}
              <div className="col-12">
                <div className="card shadow border-0">
                  <div className="card-header bg-transparent border-0">
                    <h5 className="card-title mb-1">Contact Information</h5>
                    <p className="text-muted small mb-0">Get in touch through any of these channels</p>
                  </div>
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-4">
                      <div className="icon-container-sm bg-primary bg-opacity-10 me-3">
                        <i className="bi bi-envelope text-primary"></i>
                      </div>
                      <div>
                        <h6 className="fw-medium text-dark mb-1">Email</h6>
                        <p className="text-muted small mb-0">rilvotech@gmail.com</p>
                      </div>
                    </div>
                    <div className="d-flex align-items-center mb-4">
                      <div className="icon-container-sm bg-success bg-opacity-10 me-3">
                        <i className="bi bi-telephone text-success"></i>
                      </div>
                      <div>
                        <h6 className="fw-medium text-dark mb-1">Phone</h6>
                        <p className="text-muted small mb-0">+447 4043 22953</p>
                      </div>
                    </div>
                    <div className="d-flex align-items-center">
                      <div className="icon-container-sm bg-warning bg-opacity-10 me-3">
                        <i className="bi bi-geo-alt text-warning"></i>
                      </div>
                      <div>
                        <h6 className="fw-medium text-dark mb-1">Location</h6>
                        <p className="text-muted small mb-0">London, UK</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response Time */}
              <div className="col-12">
                <div className="card shadow border-0">
                  <div className="card-header bg-transparent border-0">
                    <h5 className="card-title mb-1">Response Time</h5>
                    <p className="text-muted small mb-0">When you can expect to hear back</p>
                  </div>
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-4">
                      <div className="icon-container-sm bg-warning bg-opacity-10 me-3">
                        <i className="bi bi-clock text-warning"></i>
                      </div>
                      <div>
                        <h6 className="fw-medium text-dark mb-1">Initial Response</h6>
                        <p className="text-muted small mb-0">Within 24 hours</p>
                      </div>
                    </div>
                    <div className="d-flex align-items-center mb-4">
                      <div className="icon-container-sm bg-primary bg-opacity-10 me-3">
                        <i className="bi bi-calendar text-primary"></i>
                      </div>
                      <div>
                        <h6 className="fw-medium text-dark mb-1">Project Consultation</h6>
                        <p className="text-muted small mb-0">Within 48 hours</p>
                      </div>
                    </div>
                    <div className="d-flex align-items-center">
                      <div className="icon-container-sm bg-success bg-opacity-10 me-3">
                        <i className="bi bi-chat text-success"></i>
                      </div>
                      <div>
                        <h6 className="fw-medium text-dark mb-1">Detailed Proposal</h6>
                        <p className="text-muted small mb-0">Within 3-5 days</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ */}
              <div className="col-12">
                <div className="card shadow border-0">
                  <div className="card-header bg-transparent border-0">
                    <h5 className="card-title mb-1">Frequently Asked</h5>
                    <p className="text-muted small mb-0">Common questions about my services</p>
                  </div>
                  <div className="card-body">
                    <div className="mb-4">
                      <h6 className="fw-medium text-dark mb-2">How long do projects take?</h6>
                      <p className="text-muted small">Most projects take 2-8 weeks depending on complexity.</p>
                    </div>
                    <div className="mb-4">
                      <h6 className="fw-medium text-dark mb-2">Do you offer maintenance?</h6>
                      <p className="text-muted small">Yes, I provide ongoing support and maintenance packages.</p>
                    </div>
                    <div>
                      <h6 className="fw-medium text-dark mb-2">What's your payment structure?</h6>
                      <p className="text-muted small">50% upfront, 50% upon completion for most projects.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    )
}
