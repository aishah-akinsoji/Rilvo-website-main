export function AboutPage(){
    const skills = [
    { name: 'React/Next.js', level: 95 },
    { name: 'TypeScript', level: 90 },
    { name: 'Tailwind CSS', level: 95 },
    { name: 'JavaScript', level: 92 },
    { name: 'UI/UX Design', level: 85 },
    { name: 'Node.js', level: 80 },
  ];

  const achievements = [
    { icon: 'bi-award-fill', label: 'Certified React Developer', description: 'Meta Professional Certificate' },
    { icon: 'bi-code-slash', label: '10+ Projects Delivered', description: 'Successful project completions' },
    { icon: 'bi-people-fill', label: 'Happy Clients', description: '100% satisfaction rate' },
    { icon: 'bi-graph-up', label: 'Growing Portfolio', description: 'Expanding expertise daily' },
  ];

  const technologies = [
    'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3',
    'Tailwind CSS', 'Sass', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL',
    'Git', 'GitHub', 'Figma', 'Adobe XD', 'Webpack', 'Vite'
  ];
    return (
        <div className="min-h-screen py-20">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-2 fw-bold text-dark mb-3">About Rilvo</h1>
          <p className="lead text-muted">
            Passionate frontend developer with a mission to create exceptional digital experiences
          </p>
        </div>

        {/* Hero Section */}
        <section className="mb-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="mb-4">
                <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
                  <i className="bi bi-cup-hot-fill me-2"></i>
                  Frontend Developer
                </span>
              </div>
              
              <h2 className="display-5 fw-bold text-dark mb-3">
                Building the Future of Web
                <span className="text-gradient-rilvo d-block">One Line at a Time</span>
              </h2>
              
              <p className="lead text-muted mb-4">
                With over 2 years of experience in frontend development, I specialize in creating modern, 
                responsive web applications that not only look stunning but also deliver exceptional user experiences.
              </p>

              <div className="row g-3">
                <div className="col-12">
                  <div className="d-flex align-items-start">
                    <i className="bi bi-check-circle-fill text-success me-3 mt-1"></i>
                    <div>
                      <h6 className="fw-bold text-dark mb-1">Modern Technologies</h6>
                      <p className="text-muted mb-0">Always staying up-to-date with the latest web technologies</p>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="d-flex align-items-start">
                    <i className="bi bi-check-circle-fill text-success me-3 mt-1"></i>
                    <div>
                      <h6 className="fw-bold text-dark mb-1">Client-Focused Approach</h6>
                      <p className="text-muted mb-0">Your success is my priority, every step of the way</p>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="d-flex align-items-start">
                    <i className="bi bi-check-circle-fill text-success me-3 mt-1"></i>
                    <div>
                      <h6 className="fw-bold text-dark mb-1">Quality Assurance</h6>
                      <p className="text-muted mb-0">Rigorous testing ensures pixel-perfect results</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="position-relative">
                <div className="position-absolute top-0 start-0 w-100 h-100 gradient-rilvo rounded-3 opacity-25"></div>
                <div className="card shadow-lg border-0">
                  <div className="card-body text-center p-5">
                    <div className="icon-container gradient-rilvo mx-auto mb-4" style={{width: '120px', height: '120px'}}>
                      <i className="bi bi-code-slash text-white" style={{fontSize: '3rem'}}></i>
                    </div>
                    <h3 className="h2 fw-bold text-dark mb-2">2+ Years</h3>
                    <p className="text-muted">of Frontend Excellence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-5">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-dark mb-3">Technical Skills</h2>
            <p className="lead text-muted">
              Here's what I bring to every project - a comprehensive skill set honed through years of experience
            </p>
          </div>

          <div className="row g-4">
            <div className="col-lg-6">
              <div className="card card-hover h-100">
                <div className="card-header bg-transparent border-0">
                  <h4 className="card-title mb-1">Core Technologies</h4>
                  <p className="text-muted mb-0">My primary areas of expertise</p>
                </div>
                <div className="card-body">
                  {skills.map((skill, index) => (
                    <div key={index} className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="fw-medium text-dark">{skill.name}</span>
                        <span className="small text-muted">{skill.level}%</span>
                      </div>
                      <div className="progress progress-rilvo">
                        <div
                          className="progress-bar"
                          role="progressbar"
                          style={{ width: `${skill.level}%` }}
                          aria-valuenow={skill.level}
                          aria-valuemin="0"
                          aria-valuemax="100"
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card card-hover h-100">
                <div className="card-header bg-transparent border-0">
                  <h4 className="card-title mb-1">Technology Stack</h4>
                  <p className="text-muted mb-0">Tools and frameworks I work with</p>
                </div>
                <div className="card-body">
                  <div className="d-flex flex-wrap gap-2">
                    {technologies.map((tech, index) => (
                      <span key={index} className="badge bg-primary bg-opacity-10 text-primary">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="mb-5">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-dark mb-3">Achievements &amp; Milestones</h2>
            <p className="lead text-muted">
              Recognition and results that demonstrate my commitment to excellence
            </p>
          </div>

          <div className="row g-4">
            {achievements.map((achievement, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className="card card-hover h-100 text-center">
                  <div className="card-body p-4">
                    <div className="icon-container gradient-rilvo mx-auto mb-4">
                      <i className={`${achievement.icon} text-white fs-1`}></i>
                    </div>
                    <h5 className="card-title fw-bold text-dark mb-2">{achievement.label}</h5>
                    <p className="card-text small text-muted">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="mb-5">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-dark mb-3">My Journey</h2>
            <p className="lead text-muted">
              The path that led me to where I am today
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="timeline">
                <div className="row g-4">
                  <div className="col-12">
                    <div className="d-flex align-items-start">
                      <div className="icon-container-sm gradient-rilvo me-4 flex-shrink-0">
                        <span className="text-white fw-bold">1</span>
                      </div>
                      <div>
                        <h5 className="fw-bold text-dark mb-2">Started Web Development Journey</h5>
                        <p className="text-muted mb-2 small">2023 - Present</p>
                        <p className="text-muted">
                          Began learning web development fundamentals, focusing on HTML, CSS, and JavaScript
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="d-flex align-items-start">
                      <div className="icon-container-sm gradient-rilvo me-4 flex-shrink-0">
                        <span className="text-white fw-bold">2</span>
                      </div>
                      <div>
                        <h5 className="fw-bold text-dark mb-2">Mastered React &amp; Modern Frameworks</h5>
                        <p className="text-muted mb-2 small">2024 - Present</p>
                        <p className="text-muted">
                          Specialized in React ecosystem, TypeScript, and modern development practices
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="d-flex align-items-start">
                      <div className="icon-container-sm gradient-rilvo me-4 flex-shrink-0">
                        <span className="text-white fw-bold">3</span>
                      </div>
                      <div>
                        <h5 className="fw-bold text-dark mb-2">Freelance Success</h5>
                        <p className="text-muted mb-2 small">2025 - Present</p>
                        <p className="text-muted">
                          Successfully delivered 50+ projects for clients worldwide, maintaining 100% satisfaction rate
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
    )
}