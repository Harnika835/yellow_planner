import React from 'react';
import PolicyLayout from './PolicyLayout';

export default function PrivacyPolicy() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      subtitle="How Yellow Planners collects, utilizes, safeguards, and respects your personal and event information."
    >
      <div className="legal-callout">
        <div className="legal-callout__title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          Commitment to Data Privacy
        </div>
        <p>
          At <strong>Yellow Planners</strong>, your privacy is paramount. We do not sell, rent, 
          or monetize your personal data. All information entrusted to us is used exclusively to 
          design, coordinate, and execute your celebrations with precision and security.
        </p>
      </div>

      <h2>1. Introduction</h2>
      <p>
        This Privacy Policy explains how <strong>Yellow Planners</strong> ("we", "us", "our") collects, 
        stores, uses, and protects personal data obtained through our website (<strong>yellowplanners.com</strong>), 
        consultation forms, digital communication channels, and payment interfaces.
      </p>
      <p>
        This policy adheres to the provisions of the <strong>Information Technology Act, 2000</strong>, 
        the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) 
        Rules, 2011, and the <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong> of India.
      </p>

      <h2>2. Information We Collect</h2>
      <p>We may collect and process the following categories of information:</p>
      <ul>
        <li>
          <strong>Contact Information:</strong> Full name, telephone number, WhatsApp contact, email address, and billing address.
        </li>
        <li>
          <strong>Event Details:</strong> Event dates, city/destinations (e.g., Hyderabad, Mumbai, Goa, Udaipur), anticipated guest count, venue preferences, decor aesthetics, and budget expectations.
        </li>
        <li>
          <strong>Payment & Transaction Information:</strong> When you complete an advance payment or invoice settlement, payment transactions are handled securely by our payment partner, <strong>Razorpay</strong>. We receive confirmation tokens, invoice IDs, and transaction statuses. <em>We never store card numbers, CVVs, expiry dates, or banking passwords on our servers.</em>
        </li>
        <li>
          <strong>Digital & Technical Data:</strong> IP address, device type, browser information, time zone, and page interaction metrics collected via secure standard analytics cookies.
        </li>
      </ul>

      <h2>3. How We Use Your Information</h2>
      <p>Your information is utilized strictly for lawful purposes, including:</p>
      <ul>
        <li>Scheduling consultations, formulating customized design proposals, and answering inquiries.</li>
        <li>Executing event logistics, coordinating with confirmed venue and hospitality teams, and managing RSVPs.</li>
        <li>Processing milestone payments, issuing tax invoices, and fulfilling accounting/audit requirements.</li>
        <li>Sending event updates, coordination schedules, and essential service alerts.</li>
        <li>Enhancing our website performance and tailoring client user experience.</li>
      </ul>

      <h2>4. Data Sharing & Third Parties</h2>
      <p>
        We do not trade or sell personal information. Information is disclosed only under strictly controlled operational conditions:
      </p>
      <ul>
        <li>
          <strong>Payment Aggregators (Razorpay):</strong> Essential transaction parameters are transmitted to Razorpay to process payments under PCI-DSS Level 1 compliant bank-grade encryption.
        </li>
        <li>
          <strong>Direct Event Vendors:</strong> With your prior approval, relevant event parameters (e.g., guest counts, setup times) are shared with verified vendors (venues, caterers, lighting crews, production partners) to ensure flawless execution.
        </li>
        <li>
          <strong>Legal Obligations:</strong> When mandated by applicable statutory authorities, court subpoenas, or law enforcement under Indian legal statutes.
        </li>
      </ul>

      <h2>5. Security of Your Data</h2>
      <p>
        We implement administrative, technical, and physical safeguards to safeguard personal information against 
        unauthorized access, loss, alteration, or disclosure. All web traffic between your device and our servers 
        is encrypted via standard SSL/TLS (HTTPS) protocols.
      </p>

      <h2>6. Cookies & Tracking Technologies</h2>
      <p>
        Our website may use functional and performance cookies to remember your browsing preferences and assess web traffic 
        patterns. You may choose to disable cookies through your browser settings; however, certain interactive features 
        of the website may function with limited efficiency.
      </p>

      <h2>7. Your Privacy Rights</h2>
      <p>Under applicable Indian data protection regulations, you are entitled to:</p>
      <ul>
        <li>Request access to the personal data we maintain about you.</li>
        <li>Request rectification or correction of inaccurate personal records.</li>
        <li>Request erasure or withdrawal of consent for marketing communications at any time by contacting our grievance officer.</li>
      </ul>

      <h2>8. Grievance Redressal Officer</h2>
      <p>
        In accordance with the Information Technology Act, 2000 and rules made thereunder, any queries, 
        concerns, or grievances related to privacy and data handling can be directed to our appointed Grievance Officer:
      </p>
      <ul>
        <li><strong>Designation:</strong> Grievance Redressal Officer</li>
        <li><strong>Company:</strong> Yellow Planners (Yellow Events)</li>
        <li><strong>Office:</strong> 4th Floor, 1-64/K/2, Opp. Kakatiya Hills Arch, Kavuri Hills Phase 3, Madhapur Rd, Hyderabad, Telangana 500033</li>
        <li><strong>Email:</strong> <a href="mailto:hello@yellowplanners.in">hello@yellowplanners.in</a></li>
        <li><strong>Response Time:</strong> Within 48 business hours</li>
      </ul>
    </PolicyLayout>
  );
}
