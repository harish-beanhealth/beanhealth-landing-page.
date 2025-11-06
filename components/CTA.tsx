import React, { useState } from 'react';
import { ArrowRightIcon } from './Icons.tsx';

const CTA: React.FC = () => {
  type Tab = 'waitlist' | 'partner' | 'demo';
  const [activeTab, setActiveTab] = useState<Tab>('waitlist');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState('');
  
  const [formData, setFormData] = useState({
    waitlist: { email: '' },
    partner: { name: '', company: '', email: '' },
    demo: { name: '', role: '', email: '' },
  });

  const handleInputChange = (tab: Tab, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [tab]: {
        ...prev[tab],
        [field]: value,
      }
    }));
  };
  
  const resetForm = () => {
     setFormData({
        waitlist: { email: '' },
        partner: { name: '', company: '', email: '' },
        demo: { name: '', role: '', email: '' },
     });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionMessage('');

    let successMessage = '';
    let data: any;
    let subject = '';
    let hasValidationError = false;

    if (activeTab === 'waitlist') {
      data = formData.waitlist;
      if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email)) {
        setSubmissionMessage('Please enter a valid email address.');
        hasValidationError = true;
      } else {
        successMessage = `✅ Success! You've been added to the waitlist. We'll be in touch at ${data.email}.`;
        subject = `BeanHealth Waitlist Signup: ${data.email}`;
      }
    } else if (activeTab === 'partner') {
      data = formData.partner;
      if (!data.name || !data.company || !data.email || !/^\S+@\S+\.\S+$/.test(data.email)) {
        setSubmissionMessage('Please fill out all fields with valid information.');
        hasValidationError = true;
      } else {
        successMessage = `✅ Thank you, ${data.name}! We've received your partnership inquiry and will get back to you at ${data.email} soon.`;
        subject = `BeanHealth Partnership Inquiry: ${data.company}`;
      }
    } else if (activeTab === 'demo') {
      data = formData.demo;
      if (!data.name || !data.role || !data.email || !/^\S+@\S+\.\S+$/.test(data.email)) {
        setSubmissionMessage('Please fill out all fields with valid information.');
        hasValidationError = true;
      } else {
        successMessage = `✅ Thank you, ${data.name}! We've received your demo request. Our team will contact you at ${data.email} to schedule it.`;
        subject = `BeanHealth Demo Request: ${data.name} (${data.role})`;
      }
    }

    if (hasValidationError) {
      setIsSubmitting(false);
      return;
    }

    // To receive form submissions, you can use a service like Formspree.
    // 1. Create a new form on a service like https://formspree.io/
    // 2. Set the recipient email to harish@beanhealth.in
    // 3. Replace the placeholder URL below with your actual form endpoint.
    const FORM_ENDPOINT = "https://formspree.io/f/YOUR_UNIQUE_FORM_ID";
    
    // If the endpoint is still a placeholder, simulate a success to prevent errors
    // and guide the developer to configure the form.
    if (FORM_ENDPOINT.includes("YOUR_UNIQUE_FORM_ID")) {
      console.warn(
        "FORM SUBMISSION SIMULATED: Please replace 'YOUR_UNIQUE_FORM_ID' in components/CTA.tsx with your actual Formspree endpoint to receive emails."
      );
      setTimeout(() => {
        setSubmissionMessage(successMessage);
        resetForm();
        setIsSubmitting(false);
      }, 1000); // Simulate network delay
      return;
    }
    
    const payload = {
        ...data,
        _subject: subject,
        'Form Type': activeTab,
    };

    try {
        const response = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            setSubmissionMessage(successMessage);
            resetForm();
        } else {
             const errorData = await response.json();
             // Handle different Formspree error formats
             if (errorData && errorData.errors && Array.isArray(errorData.errors)) {
                 setSubmissionMessage(`Error: ${errorData.errors.map((error: any) => error.message).join(', ')}`);
             } else if (errorData && errorData.error) {
                 setSubmissionMessage(`Error: ${errorData.error}`);
             } else {
                setSubmissionMessage('Sorry, there was an error submitting your request. Please try again.');
            }
        }
    } catch (error) {
        setSubmissionMessage('A network error occurred. Please check your connection and try again.');
    } finally {
        setIsSubmitting(false);
    }
  };
  
  const handleTabClick = (tabId: Tab) => {
    setActiveTab(tabId);
    setSubmissionMessage(''); // Clear message when switching tabs
    setIsSubmitting(false);
  };

  const tabContent = {
    waitlist: {
      title: 'Get Early Access',
      description: 'Be among the first to experience the future of kidney care',
      form: (
        <>
          <label htmlFor="waitlist-email" className="sr-only">Enter your email</label>
          <input 
            id="waitlist-email" 
            type="email" 
            placeholder="Enter your email" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-brand-green focus:border-brand-green transition"
            value={formData.waitlist.email}
            onChange={(e) => handleInputChange('waitlist', 'email', e.target.value)}
            required
            disabled={isSubmitting} 
          />
          <button 
            type="submit" 
            className="mt-4 w-full bg-brand-green text-white py-3 rounded-lg font-semibold flex items-center justify-center hover:bg-brand-green-dark transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Join Waitlist'}
            {!isSubmitting && <ArrowRightIcon className="w-5 h-5 ml-2" />}
          </button>
        </>
      ),
    },
    partner: {
      title: 'Partner With Us',
      description: 'Help us build an integrated ecosystem for kidney care.',
      form: (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                  <label htmlFor="partner-name" className="sr-only">Your Name</label>
                  <input id="partner-name" type="text" placeholder="Your Name" value={formData.partner.name} onChange={e => handleInputChange('partner', 'name', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-brand-green focus:border-brand-green transition" disabled={isSubmitting} required />
              </div>
              <div>
                  <label htmlFor="partner-company" className="sr-only">Company / Lab Name</label>
                  <input id="partner-company" type="text" placeholder="Company / Lab Name" value={formData.partner.company} onChange={e => handleInputChange('partner', 'company', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-brand-green focus:border-brand-green transition" disabled={isSubmitting} required />
              </div>
          </div>
          <div className="mt-4">
              <label htmlFor="partner-email" className="sr-only">Work Email</label>
              <input id="partner-email" type="email" placeholder="Work Email" value={formData.partner.email} onChange={e => handleInputChange('partner', 'email', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-brand-green focus:border-brand-green transition" disabled={isSubmitting} required />
          </div>
          <button type="submit" className="mt-4 w-full bg-brand-green text-white py-3 rounded-lg font-semibold flex items-center justify-center hover:bg-brand-green-dark transition-colors" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Partnership Inquiry'}
            {!isSubmitting && <ArrowRightIcon className="w-5 h-5 ml-2" />}
          </button>
        </>
      ),
    },
    demo: {
      title: 'Request a Demo',
      description: 'See how BeanHealth can transform your practice or lab.',
      form: (
          <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                      <label htmlFor="demo-name" className="sr-only">Your Name</label>
                      <input id="demo-name" type="text" placeholder="Your Name" value={formData.demo.name} onChange={e => handleInputChange('demo', 'name', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-brand-green focus:border-brand-green transition" disabled={isSubmitting} required />
                  </div>
                  <div>
                      <label htmlFor="demo-role" className="sr-only">I am a...</label>
                      <select id="demo-role" value={formData.demo.role} onChange={e => handleInputChange('demo', 'role', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-brand-green focus:border-brand-green transition bg-white text-gray-500" disabled={isSubmitting} required>
                          <option value="" disabled>I am a...</option>
                          <option>Doctor</option>
                          <option>Lab Technician</option>
                          <option>Patient</option>
                          <option>Other</option>
                      </select>
                  </div>
              </div>
              <div className="mt-4">
                  <label htmlFor="demo-email" className="sr-only">Work Email</label>
                  <input id="demo-email" type="email" placeholder="Work Email" value={formData.demo.email} onChange={e => handleInputChange('demo', 'email', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-brand-green focus:border-brand-green transition" disabled={isSubmitting} required />
              </div>
              <button type="submit" className="mt-4 w-full bg-brand-green text-white py-3 rounded-lg font-semibold flex items-center justify-center hover:bg-brand-green-dark transition-colors" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Request Demo'}
                {!isSubmitting && <ArrowRightIcon className="w-5 h-5 ml-2" />}
              </button>
        </>
      ),
    },
  };

  const tabs: { id: Tab, label: string }[] = [
    { id: 'waitlist', label: 'Join Waitlist' },
    { id: 'partner', label: 'Partner With Us' },
    { id: 'demo', label: 'Request Demo' },
  ];

  const content = tabContent[activeTab];

  return (
    <section id="cta" className="bg-brand-green-light/30 py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-brand-gray-dark">
                Join the Movement
            </h2>
            <p className="mt-4 text-lg text-brand-gray">
                Be part of making kidney care continuous, connected, and data-driven
            </p>
        </div>

        <div className="mt-12 max-w-2xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden">
            <div className="flex border-b border-gray-200" role="tablist">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => handleTabClick(tab.id)}
                        className={`flex-1 py-4 px-2 text-center text-sm sm:text-base font-medium transition-colors focus:outline-none ${
                            activeTab === tab.id
                            ? 'text-brand-green-dark border-b-2 border-brand-green bg-brand-green-light/50'
                            : 'text-brand-gray hover:bg-gray-50'
                        }`}
                        aria-selected={activeTab === tab.id}
                        role="tab"
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div className="p-8" role="tabpanel">
                <h3 className="text-xl font-bold text-brand-gray-dark">{content.title}</h3>
                <p className="mt-2 text-brand-gray">{content.description}</p>
                 <form className="mt-6" onSubmit={handleSubmit}>
                    {submissionMessage ? (
                        <div className="text-center mt-6 py-4">
                            <p className={`font-semibold ${submissionMessage.startsWith('✅') ? 'text-green-700' : 'text-red-700'}`}>
                                {submissionMessage}
                            </p>
                        </div>
                    ) : (
                        content.form
                    )}
                </form>
            </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;