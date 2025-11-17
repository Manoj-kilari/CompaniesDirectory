import React, { useState, useEffect } from 'react';
import {
  Search,
  Building2,
  MapPin,
  Briefcase,
  Filter,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

// Mock API data - simulating backend response
const mockCompanies = [
  {
    id: 1,
    name: 'TechCorp Solutions',
    location: 'San Francisco, CA',
    industry: 'Technology',
    employees: 500,
    founded: 2015,
  },
  {
    id: 2,
    name: 'Green Energy Inc',
    location: 'Austin, TX',
    industry: 'Energy',
    employees: 250,
    founded: 2018,
  },
  {
    id: 3,
    name: 'FinanceHub',
    location: 'New York, NY',
    industry: 'Finance',
    employees: 1200,
    founded: 2010,
  },
  {
    id: 4,
    name: 'HealthTech Labs',
    location: 'Boston, MA',
    industry: 'Healthcare',
    employees: 350,
    founded: 2016,
  },
  {
    id: 5,
    name: 'EduLearn Platform',
    location: 'Seattle, WA',
    industry: 'Education',
    employees: 180,
    founded: 2019,
  },
  {
    id: 6,
    name: 'RetailMax',
    location: 'Chicago, IL',
    industry: 'Retail',
    employees: 800,
    founded: 2012,
  },
  {
    id: 7,
    name: 'CloudSync Systems',
    location: 'San Francisco, CA',
    industry: 'Technology',
    employees: 450,
    founded: 2017,
  },
  {
    id: 8,
    name: 'BioMed Research',
    location: 'San Diego, CA',
    industry: 'Healthcare',
    employees: 600,
    founded: 2014,
  },
  {
    id: 9,
    name: 'Investment Partners',
    location: 'New York, NY',
    industry: 'Finance',
    employees: 300,
    founded: 2008,
  },
  {
    id: 10,
    name: 'Solar Innovations',
    location: 'Phoenix, AZ',
    industry: 'Energy',
    employees: 220,
    founded: 2020,
  },
  {
    id: 11,
    name: 'DataAnalytics Pro',
    location: 'Austin, TX',
    industry: 'Technology',
    employees: 150,
    founded: 2021,
  },
  {
    id: 12,
    name: 'Global Logistics',
    location: 'Miami, FL',
    industry: 'Transportation',
    employees: 950,
    founded: 2011,
  },
];

const CompaniesDirectory = () => {
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [viewMode, setViewMode] = useState('card');

  // Simulate API call
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 800));
        setCompanies(mockCompanies);
        setFilteredCompanies(mockCompanies);
        setError(null);
      } catch (err) {
        setError('Failed to fetch companies. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  // Filter logic
  useEffect(() => {
    let filtered = companies;

    if (searchTerm) {
      filtered = filtered.filter((company) =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedIndustry !== 'all') {
      filtered = filtered.filter(
        (company) => company.industry === selectedIndustry
      );
    }

    if (selectedLocation !== 'all') {
      filtered = filtered.filter((company) =>
        company.location.includes(selectedLocation)
      );
    }

    setFilteredCompanies(filtered);
  }, [searchTerm, selectedIndustry, selectedLocation, companies]);

  const industries = ['all', ...new Set(companies.map((c) => c.industry))];
  const locations = [
    'all',
    ...new Set(
      companies.map((c) => c.location.split(',')[1]?.trim() || c.location)
    ),
  ];

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="text-center">
          <Loader2
            className="text-primary mb-3"
            style={{
              width: '48px',
              height: '48px',
              animation: 'spin 1s linear infinite',
            }}
          />
          <p className="text-secondary fs-5">Loading companies...</p>
        </div>
        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="card shadow-lg" style={{ maxWidth: '400px' }}>
          <div className="card-body text-center p-4">
            <AlertCircle
              className="text-danger mb-3"
              style={{ width: '48px', height: '48px' }}
            />
            <p className="text-dark mb-0">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      

      <div className="min-vh-100 bg-light">
        {/* Header */}
        <nav className="navbar navbar-light bg-white shadow-sm">
          <div className="container-fluid px-4 py-3">
            <div className="d-flex align-items-center">
              <Building2
                className="text-primary me-3"
                style={{ width: '32px', height: '32px' }}
              />
              <h1 className="navbar-brand mb-0 fs-2 fw-bold">
                Companies Directory 
              </h1>
            </div>
            <div className="btn-group" role="group">
              <button
                onClick={() => setViewMode('card')}
                className={`btn ${
                  viewMode === 'card' ? 'btn-primary' : 'btn-outline-primary'
                }`}
              >
                Cards
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`btn ${
                  viewMode === 'table' ? 'btn-primary' : 'btn-outline-primary'
                }`}
              >
                Table
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="container-fluid px-4 py-4">
          {/* Filters Section */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <div className="d-flex align-items-center mb-3">
                <Filter
                  className="text-primary me-2"
                  style={{ width: '20px', height: '20px' }}
                />
                <h5 className="card-title mb-0">Filters</h5>
              </div>

              <div className="row g-3">
                {/* Search Input */}
                <div className="col-md-4">
                  <div className="input-group">
                    <span className="input-group-text bg-white">
                      <Search style={{ width: '20px', height: '20px' }} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search by company name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                {/* Industry Filter */}
                <div className="col-md-4">
                  <div className="input-group">
                    <span className="input-group-text bg-white">
                      <Briefcase style={{ width: '20px', height: '20px' }} />
                    </span>
                    <select
                      className="form-select"
                      value={selectedIndustry}
                      onChange={(e) => setSelectedIndustry(e.target.value)}
                    >
                      {industries.map((industry) => (
                        <option key={industry} value={industry}>
                          {industry === 'all' ? 'All Industries' : industry}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Location Filter */}
                <div className="col-md-4">
                  <div className="input-group">
                    <span className="input-group-text bg-white">
                      <MapPin style={{ width: '20px', height: '20px' }} />
                    </span>
                    <select
                      className="form-select"
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                    >
                      {locations.map((location) => (
                        <option key={location} value={location}>
                          {location === 'all' ? 'All Locations' : location}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Results Count */}
              <div className="mt-3">
                <small className="text-muted">
                  Showing{' '}
                  <span className="fw-bold text-primary">
                    {filteredCompanies.length}
                  </span>{' '}
                  of {companies.length} companies
                </small>
              </div>
            </div>
          </div>

          {/* Companies Display */}
          {filteredCompanies.length === 0 ? (
            <div className="card shadow-sm">
              <div className="card-body text-center py-5">
                <Building2
                  className="text-muted mb-3"
                  style={{ width: '64px', height: '64px' }}
                />
                <p className="text-muted fs-5 mb-0">
                  No companies found matching your criteria.
                </p>
              </div>
            </div>
          ) : viewMode === 'card' ? (
            // Card View
            <div className="row g-4">
              {filteredCompanies.map((company) => (
                <div key={company.id} className="col-md-6 col-lg-4">
                  <div
                    className="card h-100 shadow-sm border-0"
                    style={{ transition: 'all 0.3s' }}
                  >
                    <div
                      className="card-header bg-primary bg-gradient"
                      style={{ height: '8px', padding: 0 }}
                    ></div>
                    <div className="card-body">
                      <h5 className="card-title fw-bold mb-3">
                        {company.name}
                      </h5>

                      <div className="mb-2 d-flex align-items-center text-secondary">
                        <MapPin
                          className="me-2 text-primary"
                          style={{ width: '16px', height: '16px' }}
                        />
                        <small>{company.location}</small>
                      </div>

                      <div className="mb-2 d-flex align-items-center text-secondary">
                        <Briefcase
                          className="me-2 text-primary"
                          style={{ width: '16px', height: '16px' }}
                        />
                        <small>{company.industry}</small>
                      </div>

                      <div className="mb-3 d-flex align-items-center text-secondary">
                        <Building2
                          className="me-2 text-primary"
                          style={{ width: '16px', height: '16px' }}
                        />
                        <small>{company.employees} employees</small>
                      </div>

                      <hr />
                      <small className="text-muted">
                        Founded in {company.founded}
                      </small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Table View
            <div className="card shadow-sm">
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th scope="col">Company Name</th>
                        <th scope="col">Location</th>
                        <th scope="col">Industry</th>
                        <th scope="col">Employees</th>
                        <th scope="col">Founded</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCompanies.map((company) => (
                        <tr key={company.id}>
                          <td className="fw-semibold">{company.name}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <MapPin
                                className="me-1 text-primary"
                                style={{ width: '16px', height: '16px' }}
                              />
                              {company.location}
                            </div>
                          </td>
                          <td>
                            <span className="badge bg-primary bg-opacity-10 text-primary">
                              {company.industry}
                            </span>
                          </td>
                          <td>{company.employees}</td>
                          <td>{company.founded}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center py-4 mt-5">
          <small className="text-muted">
            Companies Directory © 2025 - Built with React 
          </small>
        </footer>
      </div>
      <style>{`
        .card:hover {
          transform: translateY(-2px);
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
        }
        .min-vh-100 {
          min-height: 100vh;
        }
      `}</style>
    </>
  );
};

export default CompaniesDirectory;
