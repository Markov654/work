import React from 'react';
import { Carousel } from 'react-bootstrap';

const Projects = () => {
  return (
    <section id="projects">
      <h2>Моите проекти</h2>
      <Carousel controls>
        <Carousel.Item>
          <h3>Проект 1</h3>
          <p>Описание на проект 1...</p>
          <a href="[линк към проект 1]">Виж проекта</a>
        </Carousel.Item>
        <Carousel.Item>
          <h3>Проект 2</h3>
          <p>Описание на проект 2...</p>
          <a href="[линк към проект 2]">Виж проекта</a>
        </Carousel.Item>
        {/* Добави още Carousel.Item за други проекти */}
      </Carousel>
    </section>
  );
};

export default Projects;