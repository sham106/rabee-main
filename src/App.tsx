import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { DriverAuthProvider } from './context/DriverAuthContext';
import { PublicLayout } from './layouts/PublicLayout';
import { DriverLayout } from './layouts/DriverLayout';
import Home from './pages/public/Home';
import About from './pages/public/About';
import Services from './pages/public/Services';
import Careers from './pages/public/Careers';
import Contact from './pages/public/Contact';
import SchedulePickup from './pages/public/SchedulePickup';
import BusinessDelivery from './pages/public/BusinessDelivery';
import DriverLogin from './pages/driver/Login';
import TrackPay from './pages/driver/TrackPay';
import NotFound from './pages/NotFound';

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <DriverAuthProvider>
        <BrowserRouter>
          <ScrollHandler />
          <Routes>
            {/* Public Corporate Website */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/careers" element={<Careers key="careers" />} />
              <Route path="/careers/apply" element={<Careers key="apply" formOnly />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/pickup" element={<SchedulePickup />} />
              <Route path="/business" element={<BusinessDelivery />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            {/* Separate Driver Portal */}
            <Route path="/driver" element={<DriverLayout />}>
              <Route index element={<Navigate to="/driver/login" replace />} />
              <Route path="login" element={<DriverLogin />} />
              <Route path="track-pay" element={<TrackPay />} />
              <Route path="*" element={<Navigate to="/driver/login" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </DriverAuthProvider>
    </MotionConfig>
  );
}
