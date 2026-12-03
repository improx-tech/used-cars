import { useEffect } from 'react';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Operations from './components/Operations';
import Tools from './components/Tools';
import WhyUs from './components/WhyUs';
import OnboardingForm from './components/OnboardingForm';

export default function App() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }

    reveals.forEach((el) => el.classList.add('visible'));
  }, []);

  return (
    <main>
      <Hero />
      <Manifesto />
      <Operations />
      <Tools />
      <WhyUs />
      <OnboardingForm />
    </main>
  );
}
