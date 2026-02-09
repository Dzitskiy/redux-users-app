import React from 'react';

const AboutPage: React.FC = () => (
  <div className="about-page">
    <h1>About This App</h1>
    <p>
      This is a demonstration application built for educational purposes.
      It showcases modern React patterns with TypeScript, Redux, and React Router.
    </p>
    <h2>Features Implemented:</h2>
    <ul>
      <li>Redux for centralized state management</li>
      <li>React Router for client-side routing</li>
      <li>NavLink for active route styling</li>
      <li>Redux Thunks for handling async API calls</li>
      <li>Type-safe development with TypeScript</li>
      <li>Responsive CSS styling</li>
    </ul>
  </div>
);

export default AboutPage;