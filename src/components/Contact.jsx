import React from 'react';

const Contact = () => {
  return (
    <footer className="contact" id="contact">
      <h3 className="contact-title">Contact Me</h3>
      <p className="contact-subtitle">
        Open for Junior Backend, Full Stack, or Software Developer opportunities.
      </p>

      <div className="contact-info">
        <a href="mailto:hamidym84@gmail.com" className="contact-item">
          <strong>Email:</strong> hamidym84@gmail.com
        </a>
        <a
          href="https://www.linkedin.com/in/muammalhamidy"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-item"
        >
          <strong>LinkedIn:</strong> linkedin.com/in/muammalhamidy ↗
        </a>
        <a
          href="https://github.com/muhammadhamidy"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-item"
        >
          <strong>GitHub:</strong> github.com/muhammadhamidy ↗
        </a>
        <a href="tel:+6283808191352" className="contact-item">
          <strong>Phone:</strong> +62 838-0819-1352
        </a>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Jl.+Cempaka+Putih+Utara+No.L72,+Harapan+Mulya,+Kemayoran,+Jakarta+Pusat+10640"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-item full-width"
        >
          <strong>Jakarta Address:</strong> 4, Jl. Cempaka Putih Utara No.L72, RT.3/RW.3, Harapan
          Mulya, Kec. Kemayoran, Kota Jakarta Pusat, DKI Jakarta 10640 ↗
        </a>
        <div className="contact-item full-width">
          <strong>Origin / Sidoarjo:</strong> Sidoarjo, Jawa Timur, Indonesia
        </div>
      </div>

      <div className="contact-footer">
        <p className="copyright">
          © 2026 M. Mu&apos;ammal Hamidy · Jakarta Pusat &amp; Sidoarjo, Indonesia
        </p>
      </div>
    </footer>
  );
};

export default Contact;
