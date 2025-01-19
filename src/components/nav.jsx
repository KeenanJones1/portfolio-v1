import  React, { useEffect } from 'react';
import { sections } from './sections/sections';


/*
  Need to remove the numbering
*/
const Nav = () => {
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav ul li a');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('id');
          const navLink = document.querySelector(`nav ul li a[href="#${id}"]`);
          if (entry.isIntersecting) {
            navLinks.forEach((navLink) => {
              navLink.classList.remove('active');
            });
            navLink.classList.add('active');
          }
        });
      },
      { threshold: 0.01 }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  return (
    <nav className="my-md-3">
      <ul>
        {
          sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>
                <span className='nav-indicator' />
                <span>{section.title}</span>
              </a>
            </li>
          ))
        }
      </ul>
    </nav>
  );
}

export default Nav;