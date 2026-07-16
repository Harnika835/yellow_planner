import React, { useState, useEffect, useRef } from 'react';
import './ConsultationModal.css';

const CITIES = [
  { key: 'hyderabad', label: 'Hyderabad', img: '/images/cm-city-hyderabad.png' },
  { key: 'goa',       label: 'Goa',       img: '/images/cm-city-goa.png' },
  { key: 'udaipur',   label: 'Udaipur',   img: '/images/cm-city-udaipur.png' },
  { key: 'jaipur',    label: 'Jaipur',    img: '/images/cm-city-jaipur.png' },
  { key: 'mumbai',    label: 'Mumbai',    img: '/images/cm-city-mumbai.png' },
];

const DROPDOWN_LOCATIONS = [
  { key: 'hyderabad', label: 'Hyderabad' },
  { key: 'vijayawada', label: 'Vijayawada' },
  { key: 'goa',       label: 'Goa' },
  { key: 'bengaluru', label: 'Bengaluru' },
  { key: 'udaipur',   label: 'Udaipur' },
];

const EVENT_TYPES = [
  { key: 'wedding',       label: 'Wedding',       img: '/images/plan-wedding.png' },
  { key: 'engagement',    label: 'Engagement',    img: '/images/plan-engagement.png' },
  { key: 'bridal-shower', label: 'Bridal Shower', img: '/images/plan-bridal-shower.png' },
  { key: 'anniversary',   label: 'Anniversary',   img: '/images/plan-anniversary.png' },
  { key: 'birthday',      label: 'Birthday',      img: '/images/plan-birthday.png' },
  { key: 'baby-shower',   label: 'Baby Shower',   img: '/images/plan-baby-shower.png' },
  { key: 'house-warming', label: 'House Warming', img: '/images/plan-house-warming.png' },
  { key: 'corporate',     label: 'Corporate',     img: '/images/plan-corporate.png' },
];

const YEARS = [2026, 2027];
const MONTHS = [
  { key: 'Jan', num: 0 }, { key: 'Feb', num: 1 }, { key: 'Mar', num: 2 },
  { key: 'Apr', num: 3 }, { key: 'May', num: 4 }, { key: 'Jun', num: 5 },
  { key: 'Jul', num: 6 }, { key: 'Aug', num: 7 }, { key: 'Sep', num: 8 },
  { key: 'Oct', num: 9 }, { key: 'Nov', num: 10 }, { key: 'Dec', num: 11 },
];

const EVENT_DAYS = [
  { key: '1day', label: '1 day', hrs: '24 hrs' },
  { key: '2days', label: '2 days', hrs: '48 hrs' },
  { key: '3days', label: '3 days', hrs: '72 hrs' },
];

const SERVICES = [
  { key: 'venue_catering', label: 'Venue & Catering', img: '/images/cm-service-venue.png' },
  { key: 'rooms_stay',     label: 'Rooms to Stay',     img: '/images/cm-service-rooms.png' },
  { key: 'decore',         label: 'Decore',            img: '/images/cm-service-decore.png' },
  { key: 'photography',    label: 'Photography',       img: '/images/cm-service-photography.png' },
  { key: 'mehendi',        label: 'Mehendi',           img: '/images/cm-service-mehendi.png' },
  { key: 'makeup',         label: 'Make Up',           img: '/images/cm-service-makeup.png' },
  { key: 'dj',             label: 'DJ',                img: '/images/cm-service-dj.png' },
];

const VENUE_TYPES = [
  { key: 'star5', label: '5 star Hotels', img: '/images/cm-venue-5star.png' },
  { key: 'star4', label: '4 Star Hotels', img: '/images/cm-venue-4star.png' },
  { key: 'star3', label: '3 Star Hotels', img: '/images/cm-venue-3star.png' },
  { key: 'resort', label: 'Resorts',       img: '/images/cm-venue-resort.png' },
  { key: 'farmhouse', label: 'Farm houses',   img: '/images/cm-venue-farmhouse.png' },
  { key: 'others', label: 'Others',        img: '/images/cm-venue-others.png' },
];

const getNextSlotStr = () => {
  return '4:30 PM';
};

const getSlotsList = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() + 30);
  let minutes = now.getMinutes();
  if (minutes < 30) {
    now.setMinutes(30);
  } else {
    now.setHours(now.getHours() + 1);
    now.setMinutes(0);
  }
  now.setSeconds(0);
  now.setMilliseconds(0);

  const slots = [];
  for (let i = 0; i < 9; i++) {
    const slotTime = new Date(now.getTime() + i * 30 * 60 * 1000);
    let hrs = slotTime.getHours();
    const ampm = hrs >= 12 ? 'PM' : 'AM';
    hrs = hrs % 12;
    hrs = hrs ? hrs : 12;
    const minStr = slotTime.getMinutes() === 0 ? '00' : slotTime.getMinutes().toString();
    slots.push(`${hrs}:${minStr} ${ampm}`);
  }
  return slots;
};

export default function ConsultationModal({ isOpen, onClose, isFullPage = false, isQuickQuote = false }) {
  // Onboarding steps (Quote & OTP) state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [eventLocation, setEventLocation] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  const [locationOpen, setLocationOpen] = useState(false);
  const locationDropdownRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (locationDropdownRef.current && !locationDropdownRef.current.contains(e.target)) {
        setLocationOpen(false);
      }
    };
    if (locationOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [locationOpen]);

  const [selectedCity, setSelectedCity] = useState(null);
  const [cityNotListed, setCityNotListed] = useState(false);
  const [customCity, setCustomCity] = useState('');
  const [selectedEventType, setSelectedEventType] = useState(null);

  const [currentStep, setCurrentStep] = useState(1);

  const TOTAL_STEPS = isQuickQuote ? 2 : (isFullPage ? 13 : 12);

  const getLogicalStep = (step) => {
    if (!isFullPage) {
      return step;
    } else {
      if (step <= 2) return step;
      if (step === 3) return 'event-type';
      return step - 1;
    }
  };

  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
      setIsSubmitted(false);
      setRedirectCountdown(20);
    }
  }, [isOpen]);

  // Step 2 state
  const [monthYearOpen, setMonthYearOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState(2026);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [eventDays, setEventDays] = useState(null);
  const [notConfirmed, setNotConfirmed] = useState(false);

  // Step 3 state
  const [selectedServices, setSelectedServices] = useState([]);

  // Step 4 state
  const [guestCount, setGuestCount] = useState('');

  // Step 5 state (Rooms requirement)
  const [roomsOption, setRoomsOption] = useState(null); // 'all' | 'some' | null
  const [showRoomsDetails, setShowRoomsDetails] = useState(false);
  const [sameRoomsAllDays, setSameRoomsAllDays] = useState(true);
  const [roomsDays, setRoomsDays] = useState([]);
  const lastRoomsGuestCountRef = useRef(guestCount);

  // Step 6 state (Confirm guest count per meal)
  const [mealDays, setMealDays] = useState([]);
  const lastMealGuestCountRef = useRef(guestCount);

  // Step 7 state (Venue types)
  const [selectedVenues, setSelectedVenues] = useState([]);
  const [vegOnly, setVegOnly] = useState(false);

  // Step 8 state (Budget)
  const [budgetValue, setBudgetValue] = useState(10); // default 10 Lakh

  // Step 9 state (Talk to our Experts)
  const [selectedExpertDay, setSelectedExpertDay] = useState(0); // 0 = Today, 1 = Tomorrow, 2 = Day after
  const [selectedExpertSlot, setSelectedExpertSlot] = useState(getNextSlotStr());

  // Submit state
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [redirectCountdown, setRedirectCountdown] = useState(20);

  const handleOtpChange = (index, value) => {
    const cleanValue = value.replace(/\D/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = cleanValue;
    setOtp(newOtp);

    // Auto-focus next field if a digit is entered
    if (cleanValue && index < 3) {
      otpRefs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
  };

  useEffect(() => {
    if (getLogicalStep(currentStep) === 7) {
      let numDays = 1;
      if (eventDays === '2days') numDays = 2;
      else if (eventDays === '3days') numDays = 3;

      if (roomsDays.length === 0 || lastRoomsGuestCountRef.current !== guestCount) {
        const defaultRooms = Math.round(parseInt(guestCount || '0', 10) / 2) || 500;
        setRoomsDays(Array(numDays).fill(defaultRooms.toString()));
        lastRoomsGuestCountRef.current = guestCount;
      }
    }
  }, [currentStep, eventDays, guestCount, roomsDays.length]);

  useEffect(() => {
    if (getLogicalStep(currentStep) === 8) {
      let numDays = 1;
      if (eventDays === '2days') numDays = 2;
      else if (eventDays === '3days') numDays = 3;

      if (mealDays.length === 0 || lastMealGuestCountRef.current !== guestCount) {
        const initial = Array.from({ length: numDays }, (_, i) => ({
          id: i + 1,
          meals: [guestCount, guestCount, guestCount]
        }));
        setMealDays(initial);
        lastMealGuestCountRef.current = guestCount;
      }
    }
  }, [currentStep, eventDays, guestCount, mealDays.length]);

  useEffect(() => {
    if (isSubmitted && redirectCountdown > 0) {
      const timer = setTimeout(() => {
        setRedirectCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (isSubmitted && redirectCountdown === 0) {
      onClose();
    }
  }, [isSubmitted, redirectCountdown, onClose]);

  useEffect(() => {
    if (getLogicalStep(currentStep) === 11) {
      const timer = setTimeout(() => {
        setCurrentStep((s) => s + 1);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const handleRoomsChangeAll = (val) => {
    const cleaned = val.replace(/\D/g, '');
    setRoomsDays((prev) => prev.map(() => cleaned));
  };

  const handleRoomsChangeSingle = (idx, val) => {
    const cleaned = val.replace(/\D/g, '');
    setRoomsDays((prev) => prev.map((item, i) => (i === idx ? cleaned : item)));
  };

  const handleAddDay = () => {
    setMealDays((prev) => [
      ...prev,
      { id: prev.length + 1, meals: [guestCount, guestCount, guestCount] }
    ]);
  };

  const handleRemoveDay = () => {
    setMealDays((prev) => {
      if (prev.length <= 1) return prev;
      return prev.slice(0, -1);
    });
  };

  const handleMealChange = (dayIndex, mealIndex, value) => {
    setMealDays((prev) =>
      prev.map((day, dIdx) => {
        if (dIdx !== dayIndex) return day;
        return {
          ...day,
          meals: day.meals.map((val, mIdx) => (mIdx === mealIndex ? value.replace(/\D/g, '') : val))
        };
      })
    );
  };

  const today = new Date();
  const isMonthDisabled = (year, monthNum) =>
    year < today.getFullYear() ||
    (year === today.getFullYear() && monthNum < today.getMonth());

  const monthYearLabel = selectedMonth !== null
    ? `${MONTHS[selectedMonth].key} ${selectedYear}`
    : '';

  const handleMonthSelect = (monthNum) => {
    if (isMonthDisabled(selectedYear, monthNum)) return;
    setSelectedMonth(monthNum);
    setMonthYearOpen(false);
  };

  const handleServiceToggle = (key) => {
    setSelectedServices((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleAllServicesToggle = () => {
    if (selectedServices.length === SERVICES.length) {
      setSelectedServices([]);
    } else {
      setSelectedServices(SERVICES.map((s) => s.key));
    }
  };

  const allServicesSelected = selectedServices.length === SERVICES.length;

  const handleVenueToggle = (key) => {
    setSelectedVenues((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleAllVenuesToggle = () => {
    if (selectedVenues.length === VENUE_TYPES.length) {
      setSelectedVenues([]);
    } else {
      setSelectedVenues(VENUE_TYPES.map((v) => v.key));
    }
  };

  const allVenuesSelected = selectedVenues.length === VENUE_TYPES.length;

  const handleNext = () => {
    if (getLogicalStep(currentStep) === 7 && roomsOption === 'some' && !showRoomsDetails) {
      setShowRoomsDetails(true);
    } else if (currentStep === TOTAL_STEPS) {
      setIsSubmitted(true);
    } else {
      setCurrentStep((s) => Math.min(s + 1, TOTAL_STEPS));
    }
  };

  const handleBack = () => {
    if (isSubmitted) {
      setIsSubmitted(false);
    } else if (getLogicalStep(currentStep) === 7 && roomsOption === 'some' && showRoomsDetails) {
      setShowRoomsDetails(false);
      setRoomsOption(null);
    } else {
      setCurrentStep((s) => Math.max(s - 1, 1));
    }
  };

  const isStep1Valid = name.trim().length > 0 && phone.trim().length >= 10 && eventLocation !== '';
  const isStep2Valid = otp.every((digit) => digit.trim() !== '');
  const isStep3EventValid = selectedEventType !== null;
  const isStep3Valid = selectedCity || customCity.trim();
  const isStep4Valid = selectedMonth !== null || notConfirmed;
  const isStep5Valid = selectedServices.length > 0;
  const isStep6Valid = guestCount.trim() !== '';
  const isStep7Valid =
    roomsOption === 'all' ||
    (roomsOption === 'some' &&
      (sameRoomsAllDays
        ? roomsDays[0] && roomsDays[0].trim() !== ''
        : roomsDays.every((val) => val && val.trim() !== '')));
  const isStep8Valid = mealDays.length > 0 && mealDays.every((d) => d.meals.every((m) => m.trim() !== ''));
  const isStep9Valid = selectedVenues.length > 0;
  const isStep10Valid = budgetValue > 0;
  const isStep12Valid = selectedExpertSlot !== null;

  const getExpertDays = () => {
    const days = [];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    for (let i = 0; i < 3; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      let suffix = 'th';
      const dateNum = d.getDate();
      if (dateNum === 1 || dateNum === 21 || dateNum === 31) suffix = 'st';
      else if (dateNum === 2 || dateNum === 22) suffix = 'nd';
      else if (dateNum === 3 || dateNum === 23) suffix = 'rd';
      
      const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : 'Day after';
      days.push({
        key: i,
        label,
        dateStr: `${dateNum}${suffix} ${months[d.getMonth()]}`
      });
    }
    return days;
  };

  if (!isOpen) return null;

  const handleCitySelect = (key) => {
    setSelectedCity(key);
    setCityNotListed(false);
    setCustomCity('');
  };

  const handleCityNotListedToggle = () => {
    setCityNotListed((prev) => !prev);
    setSelectedCity(null);
  };

  return (
    <div className={`cm-overlay${isFullPage && currentStep >= 3 ? ' cm-overlay--full-page' : ''}`} onClick={onClose}>
      <div className={`cm-modal${isSubmitted ? ' cm-modal--success' : ''}${!isSubmitted && currentStep <= 2 ? ' cm-modal--quote' : ''}${!isSubmitted && currentStep <= 2 && isFullPage ? ' cm-modal--quote-no-img' : ''}${!isSubmitted && isFullPage && currentStep >= 3 ? ' cm-modal--full-page' : ''}`} onClick={(e) => e.stopPropagation()}>
        {!isSubmitted && !(isFullPage && currentStep <= 2) && (
          <button type="button" className="cm-close-btn" onClick={onClose} aria-label="Close modal">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
        
         {/* Step 1: Get a quick quote */}
        {!isSubmitted && currentStep === 1 && (
          <div className={`cm-quote-step${isFullPage ? ' cm-quote-step--no-img' : ''}`}>
            {isFullPage && (
              <button type="button" className="cm-quote-back-arrow" onClick={onClose} aria-label="Close modal">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </button>
            )}
            {!isFullPage && (
              <div className="cm-quote-left">
                <img src="/images/Mandap without BG 1.png" alt="Wedding Mandap" className="cm-quote-img" />
              </div>
            )}
            
            <div className="cm-quote-right">
              <h2 className="cm-quote-title">Get a quick quote</h2>
              <p className="cm-quote-subtitle">Share a few details, and our team will get in touch shortly.</p>
              
              <div className="cm-quote-form">
                <input 
                  type="text" 
                  placeholder="Enter Your Name" 
                  className="cm-quote-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                
                <div className="cm-quote-phone-row">
                  <div className="cm-quote-country-code">
                    <select 
                      value={countryCode} 
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="cm-quote-select-code"
                    >
                      <option value="+91">+91</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                    </select>
                    <div className="cm-quote-chevron">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </div>
                  
                  <input 
                    type="tel" 
                    placeholder="Enter Phone Number" 
                    className="cm-quote-input cm-quote-input--phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  />
                </div>
                
                <div className="cm-quote-select-row" ref={locationDropdownRef}>
                  <button 
                    type="button"
                    onClick={() => setLocationOpen(!locationOpen)}
                    className={`cm-quote-select-location${eventLocation === '' ? ' cm-quote-select-location--placeholder' : ''}`}
                  >
                    <span>
                      {eventLocation ? DROPDOWN_LOCATIONS.find(l => l.key === eventLocation)?.label : 'Select Event Location'}
                    </span>
                    <div className={`cm-quote-chevron${locationOpen ? ' cm-quote-chevron--open' : ''}`}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </button>
                  
                  {locationOpen && (
                    <div className="cm-quote-dropdown-list">
                      {DROPDOWN_LOCATIONS.map((loc) => {
                        const isSelected = eventLocation === loc.key;
                        return (
                          <button
                            key={loc.key}
                            type="button"
                            className={`cm-quote-dropdown-item${isSelected ? ' cm-quote-dropdown-item--selected' : ''}`}
                            onClick={() => {
                              setEventLocation(loc.key);
                              // Prefill selectedCity or customCity
                              const matchedCity = CITIES.find(c => c.key === loc.key);
                              if (matchedCity) {
                                setSelectedCity(loc.key);
                                setCityNotListed(false);
                                setCustomCity('');
                              } else {
                                setSelectedCity(null);
                                setCityNotListed(true);
                                setCustomCity(loc.label);
                              }
                              setLocationOpen(false);
                            }}
                          >
                            {loc.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
                
                <p className="cm-quote-otp-notice">We Will Send you an OTP to Verify the Mobile number</p>
                
                <button 
                  type="button" 
                  className={`cm-quote-submit-btn${isStep1Valid ? ' cm-quote-submit-btn--active' : ''}`}
                  disabled={!isStep1Valid}
                  onClick={handleNext}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Enter OTP */}
        {!isSubmitted && currentStep === 2 && (
          <div className={`cm-quote-step${isFullPage ? ' cm-quote-step--no-img' : ''}`}>
            {isFullPage && (
              <button type="button" className="cm-quote-back-arrow" onClick={() => setCurrentStep(1)} aria-label="Go back">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </button>
            )}
            {!isFullPage && (
              <div className="cm-quote-left">
                <img src="/images/Mandap without BG 1.png" alt="Wedding Mandap" className="cm-quote-img" />
              </div>
            )}
            
            <div className="cm-quote-right">
              <h2 className="cm-quote-title">Enter OTP</h2>
              <p className="cm-quote-subtitle">
                We have sent you a 4-digit verification code to {countryCode}-{phone}{' '}
                <button type="button" className="cm-quote-edit-phone-btn" onClick={() => setCurrentStep(1)}>
                  (Edit)
                </button>
              </p>
              
              <div className="cm-quote-form">
                <div className="cm-otp-inputs">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={otpRefs[idx]}
                      type="text"
                      pattern="[0-9]*"
                      inputMode="numeric"
                      maxLength={1}
                      className="cm-otp-input"
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      placeholder="0"
                    />
                  ))}
                </div>
                
                <button 
                  type="button" 
                  className={`cm-quote-submit-btn${isStep2Valid ? ' cm-quote-submit-btn--active' : ''}`}
                  disabled={!isStep2Valid}
                  onClick={handleNext}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}

        {!isSubmitted && currentStep > 2 && (
          <div className="cm-progress-row">
            {currentStep > (isFullPage ? 2 : 3) && (
              <button type="button" className="cm-back-btn" onClick={handleBack} aria-label="Go back">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
            )}
            {currentStep > (isFullPage ? 3 : 2) && currentStep < (isFullPage ? 12 : 11) && (
              <div className="cm-progress">
                <div 
                  className="cm-progress__fill" 
                  style={{ 
                    width: `${
                      isFullPage
                        ? ((currentStep - 3) / (TOTAL_STEPS - 3)) * 100
                        : ((currentStep - 2) / (TOTAL_STEPS - 2)) * 100
                    }%` 
                  }} 
                />
              </div>
            )}
          </div>
        )}

        {isFullPage && currentStep === 3 && (
          <div className="cm-step">
            <h2 className="cm-event-types-title">What Kind of Event You are planning for</h2>
            <p className="cm-event-types-subtitle">Please Choose a Event type</p>
            
            <div className="cm-event-types-grid">
              {EVENT_TYPES.map((type) => {
                const isActive = selectedEventType === type.key;
                return (
                  <button
                    key={type.key}
                    type="button"
                    className={`cm-event-type-card${isActive ? ' cm-event-type-card--active' : ''}`}
                    onClick={() => setSelectedEventType(type.key)}
                  >
                    <img src={type.img} alt={type.label} className="cm-event-type-img" />
                    <span className="cm-event-type-label">{type.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {getLogicalStep(currentStep) === 3 && (
        <div className="cm-step">
          <h2 className="cm-step__title">Where do you want to host your wedding?</h2>
          <p className="cm-step__subtitle">
            Choose a city and we will help you curate venues to match your Vision.
          </p>

          <div className="cm-cities">
            {CITIES.map((city) => (
              <button
                key={city.key}
                type="button"
                className={`cm-city${selectedCity === city.key ? ' cm-city--active' : ''}`}
                onClick={() => handleCitySelect(city.key)}
              >
                <div className="cm-city__card">
                  <div className="cm-city__img-wrap">
                    <img src={city.img} alt={city.label} className="cm-city__img" />
                  </div>
                </div>
                <span className="cm-city__label">{city.label}</span>
              </button>
            ))}
          </div>

          <div className="cm-not-listed">
            <label className="cm-checkbox">
              <input
                type="checkbox"
                checked={cityNotListed}
                onChange={handleCityNotListedToggle}
                className="cm-checkbox__input"
              />
              <span className="cm-checkbox__box"></span>
              <span className="cm-checkbox__label">City not listed</span>
            </label>

            <input
              type="text"
              placeholder="Type the Name of the City"
              className="cm-custom-input"
              value={customCity}
              onFocus={() => { setCityNotListed(true); setSelectedCity(null); }}
              onChange={(e) => setCustomCity(e.target.value)}
            />
          </div>
        </div>
        )}

        {getLogicalStep(currentStep) === 4 && (
          <div className="cm-step">
            <h2 className="cm-step__title">When is your Wedding</h2>
            <p className="cm-step__subtitle">This Helps us Check availability and Plan accordingly</p>

            <div className="cm-date-fields">
              <div className="cm-field-wrap">
                <button type="button" className="cm-field" onClick={() => setMonthYearOpen((o) => !o)}>
                  <span className={monthYearLabel ? 'cm-field__value' : 'cm-field__placeholder'}>
                    {monthYearLabel || 'Month & Year'}
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {monthYearOpen && (
                  <div className="cm-calendar-popover">
                    <div className="cm-calendar__years">
                      {YEARS.map((year) => (
                        <button
                          key={year}
                          type="button"
                          className={`cm-calendar__year-tab${selectedYear === year ? ' cm-calendar__year-tab--active' : ''}`}
                          onClick={() => setSelectedYear(year)}
                        >
                          {year}
                        </button>
                      ))}
                    </div>
                    <div className="cm-calendar__divider" />
                    <div className="cm-calendar__months">
                      {MONTHS.map((m) => {
                        const disabled = isMonthDisabled(selectedYear, m.num);
                        const active = selectedMonth === m.num;
                        return (
                          <button
                            key={m.key}
                            type="button"
                            disabled={disabled}
                            className={`cm-calendar__month${active ? ' cm-calendar__month--active' : ''}${disabled ? ' cm-calendar__month--disabled' : ''}`}
                            onClick={() => handleMonthSelect(m.num)}
                          >
                            {m.key}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="cm-field-wrap">
                <button type="button" className="cm-field">
                  <span className={selectedDate ? 'cm-field__value' : 'cm-field__placeholder'}>
                    {selectedDate || 'Date(Optional)'}
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="cm-event-days-section">
              <span className="cm-event-days__label">No. of Event days</span>
              <div className="cm-event-days">
                {EVENT_DAYS.map((ed) => (
                  <button
                    key={ed.key}
                    type="button"
                    className={`cm-event-day${eventDays === ed.key ? ' cm-event-day--active' : ''}`}
                    onClick={() => setEventDays(ed.key)}
                  >
                    <span className="cm-event-day__label">{ed.label}</span>
                    <span className="cm-event-day__hrs">{ed.hrs}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="cm-divider" />

            <label className="cm-checkbox cm-checkbox--center">
              <input
                type="checkbox"
                checked={notConfirmed}
                onChange={() => setNotConfirmed((p) => !p)}
                className="cm-checkbox__input"
              />
              <span className="cm-checkbox__box"></span>
              <span className="cm-checkbox__label">Not Confirmed Yet</span>
            </label>
          </div>
        )}

        {getLogicalStep(currentStep) === 5 && (
          <div className="cm-step">
            <h2 className="cm-step__title">What services you require?</h2>
            
            <div className="cm-all-services">
              <label className="cm-checkbox cm-checkbox--center">
                <input
                  type="checkbox"
                  checked={allServicesSelected}
                  onChange={handleAllServicesToggle}
                  className="cm-checkbox__input"
                />
                <span className="cm-checkbox__box"></span>
                <span className="cm-checkbox__label cm-checkbox__label--secondary">
                  All Services(End-to-End Planning)
                </span>
              </label>
            </div>

            <div className="cm-services-grid">
              {SERVICES.map((service) => {
                const isSelected = selectedServices.includes(service.key);
                return (
                  <button
                    key={service.key}
                    type="button"
                    className={`cm-service-card${isSelected ? ' cm-service-card--active' : ''}`}
                    onClick={() => handleServiceToggle(service.key)}
                  >
                    <div className="cm-service-card__card-wrap">
                      <div className="cm-service-card__checkbox">
                        <span className={`cm-service-card__checkbox-box${isSelected ? ' cm-service-card__checkbox-box--checked' : ''}`}></span>
                      </div>
                      <div className="cm-service-card__img-wrap">
                        <img src={service.img} alt={service.label} className="cm-service-card__img" />
                      </div>
                    </div>
                    <span className="cm-service-card__label">{service.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {getLogicalStep(currentStep) === 6 && (
          <div className="cm-step">
            <h2 className="cm-step__title">How many Guests you are expecting?</h2>
            <p className="cm-step__subtitle">This Will help us in calculating the prices precisely</p>
            
            <div className="cm-guests-container">
              <input
                type="text"
                pattern="[0-9]*"
                inputMode="numeric"
                placeholder="Total no.of Guests"
                className="cm-guests-input"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value.replace(/\D/g, ''))}
              />
              {guestCount.trim() && (
                <button type="button" className="cm-guests-submit-btn" onClick={handleNext} aria-label="Next step">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        )}

        {getLogicalStep(currentStep) === 7 && (
          <div className="cm-step">
            {!showRoomsDetails ? (
              <div className="cm-rooms-choices">
                <h2 className="cm-step__title">Will all {guestCount} guests require rooms?</h2>
                <p className="cm-step__subtitle">This Will help us in calculating the prices precisely</p>
                
                <div className="cm-rooms-options">
                  <button
                    type="button"
                    className={`cm-rooms-option-btn${roomsOption === 'all' ? ' cm-rooms-option-btn--active' : ''}`}
                    onClick={() => {
                      setRoomsOption('all');
                      setRoomsDays((prev) => prev.map(() => guestCount));
                    }}
                  >
                    Yes, All of them
                  </button>
                  <button
                    type="button"
                    className={`cm-rooms-option-btn${roomsOption === 'some' ? ' cm-rooms-option-btn--active' : ''}`}
                    onClick={() => {
                      setRoomsOption('some');
                      setShowRoomsDetails(true);
                    }}
                  >
                    No, Some of them
                  </button>
                </div>
              </div>
            ) : (
              <div className="cm-rooms-details">
                <div className="cm-guests-summary-container">
                  <button
                    type="button"
                    className="cm-rooms-summary-badge"
                    onClick={() => {
                      setShowRoomsDetails(false);
                      setRoomsOption(null);
                    }}
                  >
                    No, Some of them
                  </button>
                </div>

                <h2 className="cm-step__title">How many guests require rooms?</h2>
                
                <div className="cm-toggle-row">
                  <span className="cm-toggle-label">Same for all days</span>
                  <button
                    type="button"
                    className={`cm-switch${sameRoomsAllDays ? ' cm-switch--on' : ''}`}
                    onClick={() => setSameRoomsAllDays(!sameRoomsAllDays)}
                  >
                    <span className="cm-switch__slider"></span>
                  </button>
                </div>

                <div className="cm-rooms-input-container">
                  <div className="cm-meals-wrap">
                    {sameRoomsAllDays ? (
                      <div className="cm-day-group">
                        <span className="cm-day-group__label">Day 1</span>
                        <input
                          type="text"
                          pattern="[0-9]*"
                          inputMode="numeric"
                          className="cm-day-group__input"
                          value={roomsDays[0] || ''}
                          onChange={(e) => handleRoomsChangeAll(e.target.value)}
                        />
                      </div>
                    ) : (
                      roomsDays.map((val, idx) => (
                        <div key={idx} className="cm-day-group">
                          <span className="cm-day-group__label">Day {idx + 1}</span>
                          <input
                            type="text"
                            pattern="[0-9]*"
                            inputMode="numeric"
                            className="cm-day-group__input"
                            value={val || ''}
                            onChange={(e) => handleRoomsChangeSingle(idx, e.target.value)}
                          />
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {getLogicalStep(currentStep) === 8 && (
          <div className="cm-step">
            <div className="cm-guests-summary-container">
              <div className="cm-guests-summary-field">
                <span className="cm-guests-summary-label">Total Guests</span>
                <input
                  type="text"
                  pattern="[0-9]*"
                  inputMode="numeric"
                  className="cm-guests-summary-input"
                  value={guestCount}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '');
                    setGuestCount(val);
                    setMealDays((prev) =>
                      prev.map((day) => ({
                        ...day,
                        meals: day.meals.map(() => val)
                      }))
                    );
                  }}
                />
              </div>
              <button type="button" className="cm-guests-submit-btn" onClick={handleNext} aria-label="Next step">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>

            <h2 className="cm-step__title">Please Confirm the guest count for each meal</h2>
            <p className="cm-step__subtitle" style={{ whiteSpace: 'pre-line' }}>
              Meal count is pre-filled based on total guests{"\n"}
              Please free to make the changes as required
            </p>

            <div className="cm-meal-days-container">
              <div className="cm-meals-wrap">
                {mealDays.map((day, dIdx) => (
                  <div key={day.id} className="cm-day-group">
                    <span className="cm-day-group__label">Day {day.id}</span>
                    <div className="cm-day-group__inputs">
                      {day.meals.map((val, mIdx) => (
                        <input
                           key={mIdx}
                           type="text"
                           pattern="[0-9]*"
                           inputMode="numeric"
                           className="cm-day-group__input"
                           value={val}
                           onChange={(e) => handleMealChange(dIdx, mIdx, e.target.value)}
                        />
                      ))}
                    </div>
                  </div>
                ))}

                <div className="cm-add-days-row">
                  {mealDays.length > 1 && (
                    <button type="button" className="cm-add-days-btn" onClick={handleRemoveDay}>
                      <span>- Remove Days</span>
                    </button>
                  )}
                  <button type="button" className="cm-add-days-btn" onClick={handleAddDay}>
                    <span>+ Add Days</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {getLogicalStep(currentStep) === 9 && (
          <div className="cm-step">
            <h2 className="cm-step__title">Which Venue type fits your Vision</h2>
            <p className="cm-step__subtitle">Pick any or them or all of them</p>
            
            <div className="cm-all-services">
              <label className="cm-checkbox cm-checkbox--center">
                <input
                  type="checkbox"
                  checked={allVenuesSelected}
                  onChange={handleAllVenuesToggle}
                  className="cm-checkbox__input"
                />
                <span className="cm-checkbox__box"></span>
                <span className="cm-checkbox__label cm-checkbox__label--secondary">
                  All Venue types
                </span>
              </label>
            </div>

            <div className="cm-services-grid">
              {VENUE_TYPES.map((venue) => {
                const isSelected = selectedVenues.includes(venue.key);
                return (
                  <button
                    key={venue.key}
                    type="button"
                    className={`cm-service-card${isSelected ? ' cm-service-card--active' : ''}`}
                    onClick={() => handleVenueToggle(venue.key)}
                  >
                    <div className="cm-service-card__card-wrap">
                      <div className="cm-service-card__checkbox">
                        <span className={`cm-service-card__checkbox-box${isSelected ? ' cm-service-card__checkbox-box--checked' : ''}`}></span>
                      </div>
                      <div className="cm-service-card__img-wrap">
                        <img src={venue.img} alt={venue.label} className="cm-service-card__img" />
                      </div>
                    </div>
                    <span className="cm-service-card__label">{venue.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="cm-veg-only-row">
              <button
                type="button"
                className={`cm-veg-switch${vegOnly ? ' cm-veg-switch--on' : ''}`}
                onClick={() => setVegOnly(!vegOnly)}
              >
                <span className="cm-veg-switch__text">{vegOnly ? 'Yes' : 'No'}</span>
                <span className="cm-veg-switch__slider"></span>
              </button>
              <span className="cm-veg-only-label">Vegetarian only</span>
            </div>
          </div>
        )}

        {!isSubmitted && getLogicalStep(currentStep) === 10 && (
          <div className="cm-step">
            <h2 className="cm-step__title">How Much will you be able to pay for the services</h2>
            
            <div className="cm-budget-container">
              <div className="cm-budget-badge">
                <span className="cm-budget-currency">₹</span>
                <span className="cm-budget-value">{budgetValue}</span>
                <span className="cm-budget-unit">Lakh</span>
              </div>
              
              <div className="cm-slider-wrap">
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  className="cm-budget-slider"
                  value={budgetValue}
                  onChange={(e) => setBudgetValue(e.target.value)}
                  style={{
                    background: `linear-gradient(to right, #F99F21 0%, #F99F21 ${(budgetValue - 5) / 95 * 100}%, #FFF6EB ${(budgetValue - 5) / 95 * 100}%, #FFF6EB 100%)`
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {!isSubmitted && getLogicalStep(currentStep) === 11 && (
          <div className="cm-loading-step">
            <div className="cm-logo-animation-wrap">
              <div className="cm-logo-container">
                <img src="/images/logo.png" alt="Yellow Planners" className="cm-logo-bg-image" />
                <div className="cm-logo-rotating-flower-wrap">
                  <img src="/images/au-beginnings.png" className="cm-logo-rotating-flower" alt="" />
                </div>
              </div>
            </div>
          </div>
        )}

        {!isSubmitted && getLogicalStep(currentStep) === 12 && (
          <div className="cm-step">
            <h2 className="cm-step__title">Talk to our Experts</h2>
            
            <div className="cm-expert-days-row">
              {getExpertDays().map((day) => {
                const isSelected = selectedExpertDay === day.key;
                return (
                  <button
                    key={day.key}
                    type="button"
                    className={`cm-expert-day-btn${isSelected ? ' cm-expert-day-btn--active' : ''}`}
                    onClick={() => setSelectedExpertDay(day.key)}
                  >
                    <span className="cm-expert-day-btn__label">{day.label}</span>
                    <span className="cm-expert-day-btn__date">{day.dateStr}</span>
                  </button>
                );
              })}
            </div>

            <div className="cm-expert-review-box">
              <span className="cm-expert-review-title">Instant Event Review Available</span>
              <span className="cm-expert-review-desc">Talk to your dedicated Wedding expert in next 30 Min</span>
              <span className="cm-expert-review-subdesc">Review Venue options, Decor and Pricing</span>
              <div className="cm-expert-slot-badge">
                Next Available slot is at {getNextSlotStr()}
              </div>
            </div>

            <p className="cm-expert-slots-title">Slots Available {selectedExpertDay === 0 ? 'today' : selectedExpertDay === 1 ? 'tomorrow' : 'day after'}</p>

            <div className="cm-expert-slots-grid">
              {["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"].map((slot) => {
                const isSelected = selectedExpertSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    className={`cm-expert-slot-btn${isSelected ? ' cm-expert-slot-btn--active' : ''}`}
                    onClick={() => setSelectedExpertSlot(slot)}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {isSubmitted && (
          <>
            <div className="cm-success-state cm-success-state--expert">
              {isQuickQuote ? (
                <>
                  <h2 className="cm-success-title">Your Request has been Received</h2>
                  <p className="cm-success-subtitle">Our team will contact you shortly</p>
                </>
              ) : (
                <>
                  <h2 className="cm-success-title">Your Meeting has been Scheduled for {selectedExpertSlot}</h2>
                  <p className="cm-success-subtitle">One of our Expert will reach out to you</p>
                </>
              )}
            </div>
            <p className="cm-redirect-text">Re-Directing in {redirectCountdown} Secs</p>
          </>
        )}

        {!isSubmitted && isFullPage && currentStep === 3 && (
          <button
            type="button"
            className={`cm-next-btn${isStep3EventValid ? '' : ' cm-next-btn--disabled'}`}
            onClick={isStep3EventValid ? handleNext : undefined}
          >
            Next
          </button>
        )}

        {!isSubmitted && (getLogicalStep(currentStep) === 3 || getLogicalStep(currentStep) === 4) && ((getLogicalStep(currentStep) === 3 && isStep3Valid) || (getLogicalStep(currentStep) === 4 && isStep4Valid)) && (
          <button type="button" className="cm-next-btn" onClick={handleNext}>
            Next
          </button>
        )}

        {!isSubmitted && getLogicalStep(currentStep) === 5 && (
          <button
            type="button"
            className={`cm-next-btn${isStep5Valid ? '' : ' cm-next-btn--disabled'}`}
            onClick={isStep5Valid ? handleNext : undefined}
          >
            Next
          </button>
        )}

        {!isSubmitted && getLogicalStep(currentStep) === 6 && (
          <button
            type="button"
            className={`cm-next-btn${isStep6Valid ? '' : ' cm-next-btn--disabled'}`}
            onClick={isStep6Valid ? handleNext : undefined}
          >
            Next
          </button>
        )}

        {!isSubmitted && getLogicalStep(currentStep) === 7 && (
          <button
            type="button"
            className={`cm-next-btn${isStep7Valid ? '' : ' cm-next-btn--disabled'}`}
            onClick={isStep7Valid ? handleNext : undefined}
          >
            Next
          </button>
        )}

        {!isSubmitted && getLogicalStep(currentStep) === 8 && (
          <button
            type="button"
            className={`cm-next-btn${isStep8Valid ? '' : ' cm-next-btn--disabled'}`}
            onClick={isStep8Valid ? handleNext : undefined}
          >
            Next
          </button>
        )}

        {!isSubmitted && getLogicalStep(currentStep) === 9 && (
          <button
            type="button"
            className={`cm-next-btn${isStep9Valid ? '' : ' cm-next-btn--disabled'}`}
            onClick={isStep9Valid ? handleNext : undefined}
          >
            Next
          </button>
        )}

        {!isSubmitted && getLogicalStep(currentStep) === 10 && (
          <button
            type="button"
            className={`cm-next-btn${isStep10Valid ? '' : ' cm-next-btn--disabled'}`}
            onClick={isStep10Valid ? handleNext : undefined}
          >
            Next
          </button>
        )}

        {!isSubmitted && getLogicalStep(currentStep) === 12 && (
          <button
            type="button"
            className={`cm-next-btn${isStep12Valid ? '' : ' cm-next-btn--disabled'}`}
            onClick={isStep12Valid ? handleNext : undefined}
          >
            Schedule Meeting
          </button>
        )}

        {!isSubmitted && getLogicalStep(currentStep) !== 11 && (
          <div className="cm-modal__logo">
            <img src="/images/logo.png" alt="Yellow Planners" />
          </div>
        )}
      </div>
    </div>
  );
}