export function HomePage({onPageChange}){
    return (
    <div className="min-h-screen">
        <section className="gradient-rilvo-light py-20">
            <div className="container">
                <div className="row align-items-center g-5">
                    <div className="col-lg-6">
                    <div className="mb-4">
                        <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
                        <i className="bi bi-lightning-fill me-2"></i>
                        Modern Web Solutions
                        </span>
                    </div>
                    
                    <h1 className="display-1 fw-bold text-dark mb-4">
                        Frontend Developer
                        <span className="text-gradient-rilvo d-block">Excellence</span>
                    </h1>
                    
                    <p className="lead text-muted mb-5">
                        Transforming ideas into stunning, responsive web applications with cutting-edge technology and creative design.
                    </p>
                    
                    <div className="d-flex flex-column flex-sm-row gap-3 mb-5">
                        <button
                        onClick={() => onPageChange('portfolio')}
                        className="btn btn-rilvo btn-lg"
                        >
                        View Portfolio
                        <i className="fa-solid fa-arrow-right bi bi-arrow-right ms-2"></i>
                        </button>
                        <button
                        onClick={() => onPageChange('contact')}
                        className="btn btn-outline-rilvo btn-lg"
                        >
                        Get In Touch
                        </button>
                    </div>

                    <div className="row text-center">
                        <div className="col-4">
                        <div className="h3 fw-bold text-dark mb-1">10+</div>
                        <div className="small text-muted">Projects Completed</div>
                        </div>
                        <div className="col-4">
                        <div className="h3 fw-bold text-dark mb-1">2+</div>
                        <div className="small text-muted">Years Experience</div>
                        </div>
                        <div className="col-4">
                        <div className="h3 fw-bold text-dark mb-1">100%</div>
                        <div className="small text-muted">Client Satisfaction</div>
                        </div>
                    </div>
                    </div>

                    <div className="col-lg-6">
                    <div className="position-relative">
                        <div className="position-absolute top-0 start-0 w-100 h-100 gradient-rilvo rounded-3 opacity-25"></div>
                        <div className="card shadow-lg border-0">
                        <div className="card-body p-4">
                            <img
                            src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=500&h=400&fit=crop"
                            alt="Rilvo Development"
                            className="img-fluid rounded-3"
                            />
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </section>
        <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold text-dark mb-3">What I Do Best</h2>
            <p className="lead text-muted">
              Specialized in creating exceptional digital experiences that drive results and exceed expectations.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="card card-hover h-100 text-center">
                <div className="card-body p-4">
                  <div className="icon-container gradient-rilvo mx-auto mb-4">
                    <i className="bi bi-code-slash text-white fs-1"></i>
                  </div>
                  <h4 className="card-title">Frontend Development</h4>
                  <p className="card-text text-muted">
                    Building responsive, performant web applications using React, Next.js, and modern JavaScript frameworks.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="card card-hover h-100 text-center">
                <div className="card-body p-4">
                  <div className="icon-container gradient-rilvo mx-auto mb-4">
                    <i className="bi bi-palette text-white fs-1"></i>
                  </div>
                  <h4 className="card-title">UI/UX Design</h4>
                  <p className="card-text text-muted">
                    Creating intuitive, beautiful user interfaces that provide seamless user experiences across all devices.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="card card-hover h-100 text-center">
                <div className="card-body p-4">
                  <div className="icon-container gradient-rilvo mx-auto mb-4">
                    <i className="bi bi-globe text-white fs-1"></i>
                  </div>
                  <h4 className="card-title">Web Optimization</h4>
                  <p className="card-text text-muted">
                    Optimizing websites for speed, SEO, and accessibility to ensure maximum reach and performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 gradient-rilvo-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold text-dark mb-3">Why Choose Rilvo?</h2>
            <p className="lead text-muted">
              Your success is my priority. Here's what sets me apart from the competition.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-lg-4 col-md-6 text-center">
              <div className="icon-container bg-primary bg-opacity-10 mx-auto mb-4">
                <i className="bi bi-lightning-fill text-primary fs-1"></i>
              </div>
              <h4 className="fw-bold text-dark mb-3">Lightning Fast</h4>
              <p className="text-muted">
                Optimized for speed and performance to ensure your users have the best experience.
              </p>
            </div>

            <div className="col-lg-4 col-md-6 text-center">
              <div className="icon-container bg-warning bg-opacity-10 mx-auto mb-4">
                <i className="bi bi-people-fill text-warning fs-1"></i>
              </div>
              <h4 className="fw-bold text-dark mb-3">Client-Focused</h4>
              <p className="text-muted">
                Your vision is my mission. I work closely with you to bring your ideas to life.
              </p>
            </div>

            <div className="col-lg-4 col-md-6 text-center">
              <div className="icon-container bg-success bg-opacity-10 mx-auto mb-4">
                <i className="bi bi-award-fill text-success fs-1"></i>
              </div>
              <h4 className="fw-bold text-dark mb-3">Quality Assured</h4>
              <p className="text-muted">
                Rigorous testing and attention to detail ensure pixel-perfect results every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h2 className="display-4 fw-bold text-dark mb-3">Ready to Start Your Project?</h2>
              <p className="lead text-muted mb-4">
                Let's discuss how I can help bring your vision to life with cutting-edge web development.
              </p>
              <button
                onClick={() => onPageChange('contact')}
                className="btn btn-rilvo btn-lg"
              >
                Start Your Project
                <i className="bi bi-arrow-right ms-2"></i>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>)
}