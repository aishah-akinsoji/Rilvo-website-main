import { useState } from "react";
import {Navigation} from "./Navigation.jsx";
import {HomePage} from "./HomePage.jsx";
import {AboutPage} from "./AboutPage.jsx";
import {ServicesPage} from "./ServicesPage.jsx";
import {PortfolioPage} from "./PortfolioPage.jsx";
import {ContactPage} from "./ContactPage.jsx";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const handlePageChange = (page) => setCurrentPage(page);
  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onPageChange={handlePageChange}/>;
      case "about":
        return <AboutPage onPageChange={handlePageChange} />;
      case "services":
        return <ServicesPage onPageChange={handlePageChange} />;
      case "portfolio":
        return <PortfolioPage onPageChange={handlePageChange} />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage onPageChange={handlePageChange} />;
    }
  };
  
  return (
    <div className="min-h-screen bg-white">
      <Navigation currentPage={currentPage} onPageChange={handlePageChange} />
      {renderPage()}
      
      {/* Footer */}
      <footer className="footer-dark py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="d-flex align-items-center mb-3">
                <div className="icon-container-sm gradient-rilvo me-2">
                  <img src="/white-transparent_rilvo-removebg-preview.png" alt="Rilvo Logo" width='30' height="30" className="img-fluid" />
                </div>
                <span className="h4 mb-0 text-white">Rilvo</span>
              </div>
              <p>
                Creating exceptional digital experiences through modern web development.
              </p>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-3">Services</h5>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <button onClick={() => handlePageChange('services')} className="btn p-0">
                    Frontend Development
                  </button>
                </li>
                <li className="mb-2">
                  <button onClick={() => handlePageChange('services')} className="btn p-0">
                    UI/UX Design
                  </button>
                </li>
                <li className="mb-2">
                  <button onClick={() => handlePageChange('services')} className="btn p-0">
                    Web Applications
                  </button>
                </li>
                <li className="mb-2">
                  <button onClick={() => handlePageChange('services')} className="btn p-0">
                    Performance Optimization
                  </button>
                </li>
              </ul>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-3">Company</h5>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <button onClick={() => handlePageChange('about')} className="btn p-0">
                    About
                  </button>
                </li>
                <li className="mb-2">
                  <button onClick={() => handlePageChange('portfolio')} className="btn p-0">
                    Portfolio
                  </button>
                </li>
                <li className="mb-2">
                  <button onClick={() => handlePageChange('contact')} className="btn p-0">
                    Contact
                  </button>
                </li>
              </ul>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-3">Contact</h5>
              <ul className="list-unstyled">
                <li className="mb-2">rilvotech@gmail.com</li>
                <li className="mb-2">+447 4043 22953</li>
                <li className="mb-2">London, UK</li>
              </ul>
            </div>
          </div>
          
          <hr className="my-4 border-secondary" />
          <div className="text-center">
            <p>&copy; 2025 Rilvo. All rights reserved.</p>
          </div>
        </div>
      </footer>
      
      {/* Bootstrap JS */}
      <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
    </div>
  )
}

