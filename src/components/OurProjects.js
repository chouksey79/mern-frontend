import React, { useState, useEffect } from 'react';
import { getProjects } from '../services/api';
import './OurProjects.css';

const OurProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await getProjects();
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="our-projects" id="projects">
        <div className="our-projects-container">
          <h2 className="section-title">Our Projects</h2>
          <p className="loading-text">Loading projects...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="our-projects" id="projects">
      <div className="our-projects-container">
        <h2 className="section-title">Our Projects</h2>
        <p className="projects-description">
          We know what buyers are looking for and suggest projects that will bring 
          clients top dollar for the sale of their homes.
        </p>
        {projects.length === 0 ? (
          <p className="no-projects">No projects available yet. Check back soon!</p>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => (
              <div key={project._id} className="project-card">
                <div className="project-image">
                  <img 
                    src={project.image.startsWith('http') ? project.image : `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}${project.image}`}
                    alt={project.name}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/450x350?text=Project+Image';
                    }}
                  />
                </div>
                <div className="project-content">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <button className="read-more-btn">READ MORE</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default OurProjects;

