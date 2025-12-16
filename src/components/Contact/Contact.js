// src/components/Contact/Contact.js

import React from 'react';
import SectionWrapper from '../Section/Section';
import {
  ContactForm,
  FormGroup,
  Label,
  Input,
  TextArea,
  SubmitButton
} from './Contact.styled';
import { THEME } from '../GlobalStyles';


const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! (In a real app, this would submit data.)');
    // You would typically handle form submission logic here (e.g., fetch request)
  };

  const formVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, delay: 0.3 } },
  };

  return (
    <SectionWrapper id="contact">
      <h2>Get In Touch</h2>
      <p style={{ color: THEME.colors.lightGray, marginBottom: '30px' }}>
        I'm currently open to new opportunities. Send me a message, and let's connect.
      </p>

      <ContactForm 
        onSubmit={handleSubmit}
        variants={formVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <FormGroup>
          <Label htmlFor="name">Your Name</Label>
          <Input type="text" id="name" name="name" required placeholder="John Doe" />
        </FormGroup>
        
        <FormGroup>
          <Label htmlFor="email">Your Email</Label>
          <Input type="email" id="email" name="email" required placeholder="name@example.com" />
        </FormGroup>
        
        <FormGroup>
          <Label htmlFor="message">Message</Label>
          <TextArea id="message" name="message" required placeholder="I'd love to chat about..." />
        </FormGroup>
        
        <SubmitButton 
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Send Message
        </SubmitButton>
      </ContactForm>
    </SectionWrapper>
  );
};

export default Contact;