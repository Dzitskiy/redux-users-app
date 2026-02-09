import React from 'react';
import { NavLink } from 'react-router-dom';
import { ROUTES } from '../utils/constants';
import '../App.css';

const Navigation: React.FC = () => {
  return (
    <nav className="navigation">
      <ul className="nav-list">
        <li className="nav-item">
          <NavLink 
            to={ROUTES.HOME} 
            className={({ isActive }) => 
              `nav-link ${isActive ? 'active' : ''}`
            }
            end
          >
            Home
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink 
            to={ROUTES.USERS}
            className={({ isActive }) => 
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            Users
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink 
            to={ROUTES.ABOUT}
            className={({ isActive }) => 
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;