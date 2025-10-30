import React from 'react';
import { Carousel } from 'react-bootstrap';

const CV = () => {
  return (
    <section id="cv">
      <h2>Моята автобиография</h2>
      <Carousel>
        <Carousel.Item>
          <h3>Опит</h3>
          <p>Кратко описание на твоя опит...</p>
        </Carousel.Item>
        <Carousel.Item>
          <h3>Образование</h3>
          <p>Информация за твоето образование...</p>
        </Carousel.Item>
        <Carousel.Item>
          <h3>Умения</h3>
          <p>Списък с твоите умения...</p>
        </Carousel.Item>
      </Carousel>
      <button>Изтегли CV</button>
    </section>
  );
};

export default CV;