import React from 'react';
import PolicyLayout from './PolicyLayout';

export default function TermsAndConditions() {
  return (
    <PolicyLayout
      title="Terms & Conditions"
      subtitle="Standard terms of engagement, service agreements, and website terms of use for Yellow Planners."
    >
      <div className="legal-callout">
        <div className="legal-callout__title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          Important Notice
        </div>
        <p>
          By accessing or using <strong>yellowplanners.com</strong>, reserving consultation appointments, or engaging 
          <strong> Yellow Planners</strong> for wedding planning, event coordination, styling, or decor services, 
          you accept and agree to be bound by these Terms and Conditions.
        </p>
      </div>

      <h2>1. Introduction & Business Entity</h2>
      <p>
        These Terms & Conditions ("Terms") constitute a legally binding agreement between you ("Client", "User", "you") 
        and <strong>Yellow Planners</strong> (trading as Yellow Events, "we", "us", "our"), having its principal 
        office at Kavuri Hills Phase 3, Madhapur Road, Jubilee Hills, Hyderabad, Telangana 500033.
      </p>
      <p>
        We specialize in luxury wedding planning, decor and styling, corporate events, destination weddings, 
        hospitality, RSVP management, and bespoke celebrations.
      </p>

      <h2>2. Service Engagement & Contracts</h2>
      <ul>
        <li>
          <strong>Consultations & Quotes:</strong> Initial inquiries and consultation sessions provide indicative concepts. A formal engagement is finalized only upon signing an official Event Service Agreement or accepting a detailed quotation alongside payment of the stipulated booking advance.
        </li>
        <li>
          <strong>Scope of Work:</strong> Every project will have a defined Scope of Work (SOW) itemizing vendor categories, decor specifications, timelines, and deliverables. Any modifications or additions requested outside the agreed SOW will be billed separately as supplementary orders.
        </li>
        <li>
          <strong>Third-Party Vendors:</strong> Yellow Planners acts as an expert coordinator and creative director. Where contracts for venues, catering, artist bookings, or hotel accommodations are signed directly between the client and third-party vendors, such vendors remain individually liable for their specific services.
        </li>
      </ul>

      <h2>3. Pricing, Billing & Payment Gateway Terms</h2>
      <ul>
        <li>
          <strong>Currency & Taxes:</strong> All pricing quoted on invoices and proposals is in Indian Rupees (INR) and subject to applicable statutory levies, including Goods and Services Tax (GST) as mandated by the Government of India.
        </li>
        <li>
          <strong>Payment Gateway:</strong> Online transactions, booking retainers, and milestone payments made through <strong>yellowplanners.com</strong> or our official payment links are processed via <strong>Razorpay</strong>, an RBI-licensed, PCI-DSS Level 1 certified payment aggregator.
        </li>
        <li>
          <strong>Payment Milestones:</strong> Unless otherwise specified in your agreement, services are structured on milestone schedules (e.g., booking retainer, design sign-off, and final pre-event settlement). All dues must be cleared prior to on-site event execution.
        </li>
        <li>
          <strong>Failed or Disputed Payments:</strong> In the event of chargebacks or payment failures, the client remains responsible for settlement of any outstanding balances prior to event commencement.
        </li>
      </ul>

      <h2>4. Client Responsibilities & Approvals</h2>
      <p>
        To ensure seamless planning and execution, the client agrees to:
      </p>
      <ul>
        <li>Provide timely approvals on design themes, stage dimensions, guest rosters, and vendor selections according to agreed project timelines.</li>
        <li>Ensure accurate guest counts and dietary/hospitality constraints are communicated within the agreed deadlines.</li>
        <li>Obtain necessary venue permissions for entry, setup schedules, sound decibel limits, and fire safety protocols where the venue is client-sourced.</li>
      </ul>

      <h2>5. Intellectual Property & Portfolio Usage</h2>
      <p>
        All creative materials, mood boards, design sketches, customized decor layouts, and concept decks 
        created by Yellow Planners remain the intellectual property of Yellow Planners.
      </p>
      <p>
        Yellow Planners reserves the right to photograph, record, and showcase the decor setups, floral installations, 
        and event aesthetic on our website, social media channels, and marketing collateral for portfolio purposes, 
        unless a formal Non-Disclosure Agreement (NDA) or privacy exclusion is signed prior to the event.
      </p>

      <h2>6. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by applicable Indian law:
      </p>
      <ul>
        <li>Yellow Planners shall not be liable for indirect, incidental, punitive, or consequential damages resulting from vendor delays, electrical power failures at third-party venues, or adverse weather conditions.</li>
        <li>Our total aggregate liability under any circumstance arising out of or related to our services shall be strictly capped at the net service fee actually received by Yellow Planners for the specific event in dispute.</li>
      </ul>

      <h2>7. Force Majeure</h2>
      <p>
        Neither party shall be in default or liable for delays or non-performance caused by events beyond 
        reasonable control, including natural disasters, acts of government authorities, strikes, lockdowns, 
        severe weather, or national emergencies. In such scenarios, both parties agree to collaborate in good 
        faith to reschedule services as outlined in our Cancellation Policy.
      </p>

      <h2>8. Governing Law & Dispute Resolution</h2>
      <p>
        These Terms and all disputes arising out of or in connection with them shall be governed by and 
        construed exclusively in accordance with the substantive laws of the Republic of India.
      </p>
      <p>
        The courts located in <strong>Hyderabad, Telangana, India</strong> shall have exclusive territorial 
        jurisdiction over any legal proceedings or claims arising hereunder.
      </p>
    </PolicyLayout>
  );
}
