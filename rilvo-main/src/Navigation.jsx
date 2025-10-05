import { useState } from 'react';

export function Navigation({currentPage, onPageChange}) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'services', label: 'Services' },
        { id: 'portfolio', label: 'Portfolio' },
        { id: 'contact', label: 'Contact' },
    ];
    return (
        <nav className="navbar navbar-expand-lg navbar-light navbar-rilvo sticky-top">
            <div className="container">
                <div className="navbar-brand d-flex align-items-center" onClick={() => onPageChange('home')}>
                    <div className='icon-container-sm gradient-rilvo me-2'>
                        <img src="/white-transparent_rilvo-removebg-preview.png" alt="Rilvo Logo" width='30' height="30" className="img-fluid" />
                    </div>
                    <span className='h4 mb-0 text-dark'>Rilvo</span>
                </div>
                {/*Mobile Menu Button*/}
                <button className='navbar-toggler' type='button' onClick={() => setIsMenuOpen(!isMenuOpen)} aria-expanded={isMenuOpen}><i className='fa-solid fa-bars'></i></button>
                {/*Navigation Menu*/}
                <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 d-flex justify-content-center flex-lg-row">
            {navItems.map((item) => (
              <li key={item.id} className="nav-item">
                <button
                  onClick={() => {
                    onPageChange(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`nav-link btn btn-link text-decoration-none ${
                    currentPage === item.id
                      ? 'text-primary fw-bold'
                      : 'text-dark'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          
          {/* CTA Button */}
          <button
            onClick={() => {
              onPageChange('contact');
              setIsMenuOpen(false);
            }}
            className="btn btn-rilvo"
          >
            Get Started
          </button>
        </div>
            </div>
        </nav>
    )
}
