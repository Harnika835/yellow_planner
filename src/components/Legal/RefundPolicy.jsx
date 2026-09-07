import React from 'react';
import PolicyLayout from './PolicyLayout';

export default function RefundPolicy() {
  return (
    <PolicyLayout
      title="Refund Policy"
      subtitle="Comprehensive guidelines on refund eligibility, timelines, and payment reversal procedures for Yellow Planners."
    >
      <div className="legal-callout">
        <div className="legal-callout__title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          Quick Refund Summary
        </div>
        <p>
          At <strong>Yellow Planners</strong>, we strive to deliver unmatched event experiences. 
          In the event of an approved cancellation, duplicate charge, or authorized modification, 
          eligible refunds are initiated within <strong>48 hours</strong> and credited back to the customer's 
          original payment source within <strong>5 to 7 business days</strong>.
        </p>
      </div>

      <h2>1. Overview & Scope</h2>
      <p>
        This Refund Policy governs all payments, booking deposits, milestone installments, and service 
        fees made to <strong>Yellow Planners</strong> ("Yellow Events", "we", "us", or "our") via our website 
        (<strong>yellowplanners.com</strong>), direct payment links, or verified payment gateways including 
        <strong> Razorpay</strong>.
      </p>
      <p>
        Due to the bespoke nature of wedding planning, bespoke decor creation, vendor reservations, 
        and event coordination, expenses and commitments are incurred well ahead of your event date. 
        Our refund terms balance client flexibility with direct operational outlays made on your behalf.
      </p>

      <h2>2. Refund Eligibility Criteria</h2>
      <p>Refunds may be considered and granted under the following circumstances:</p>
      <ul>
        <li>
          <strong>Formal Event Cancellation:</strong> Written cancellation received well in advance of the scheduled event date, in accordance with the slabs defined in our Cancellation Policy.
        </li>
        <li>
          <strong>Duplicate or Excess Transactions:</strong> Any technical glitch, inadvertent double charging, or overpayment processed via the payment gateway will be verified and refunded in full (100%) without penalty.
        </li>
        <li>
          <strong>Service Infeasibility / Event Inability by Yellow Planners:</strong> If in the rare circumstance Yellow Planners is unable to fulfill a confirmed booking due to reasons strictly within our control, you will be entitled to a full refund of all amounts paid to date.
        </li>
        <li>
          <strong>Scope Downscaling:</strong> Mutually agreed reductions in event scope or line items made at least 45 days prior to the event date will have uncommitted portions credited or refunded.
        </li>
      </ul>

      <h2>3. Non-Refundable Components</h2>
      <p>
        Certain expenses incurred once a project commences are strictly non-refundable:
      </p>
      <ul>
        <li>
          <strong>Initial Consultation & Ideation Fee:</strong> Retainers designated specifically for initial concept drafting, 3D renderings, mood boards, and site inspection costs.
        </li>
        <li>
          <strong>Third-Party Vendor Deposits:</strong> Advances already remitted to non-refundable third-party vendors (e.g., booked venues, specialized artists, choreographers, sound engineers, rental equipment suppliers, florists).
        </li>
        <li>
          <strong>Customized / Personalized Merchandise:</strong> Bespoke stationery, monograms, custom photo-booth props, printed wedding favors, or tailor-made fabrications that cannot be repurposed or restocked.
        </li>
        <li>
          <strong>Statutory Taxes & Gateway Fees:</strong> Non-refundable government levies (such as Goods & Services Tax - GST) and payment gateway processing fees where non-recoverable under applicable financial regulations.
        </li>
      </ul>

      <h2>4. Refund Processing Timelines & Mode of Payment</h2>
      <div className="legal-table-wrap">
        <table className="legal-table">
          <thead>
            <tr>
              <th>Stage</th>
              <th>Action / Timeline</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Request & Verification</strong></td>
              <td>1 to 2 Business Days</td>
              <td>Verification of booking records, invoices, and deduction calculations.</td>
            </tr>
            <tr>
              <td><strong>2. Approval & Initiation</strong></td>
              <td>Within 48 Hours of approval</td>
              <td>Refund order initiated via Razorpay payment gateway to the originating bank.</td>
            </tr>
            <tr>
              <td><strong>3. Bank Account / Card Credit</strong></td>
              <td>5 to 7 Business Days</td>
              <td>Credit posted to the client's bank account, credit card, debit card, or UPI VPA.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        All refunds are credited strictly to the <strong>original payment method</strong> utilized at the time 
        of booking (Credit Card, Debit Card, Net Banking, or UPI through Razorpay). We do not issue cash refunds 
        or transfer to third-party bank accounts to prevent fraud and maintain strict compliance with Indian banking laws.
      </p>

      <h2>5. How to Request a Refund</h2>
      <p>
        To submit a refund request, please send an email from the registered email address used during booking to:
      </p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:hello@yellowplanners.in">hello@yellowplanners.in</a></li>
        <li><strong>Subject Line:</strong> Refund Request – [Client Name] – [Event Booking ID / Date]</li>
        <li>
          <strong>Required Information:</strong>
          <ul>
            <li>Full Name and Contact Phone Number</li>
            <li>Booking Invoice Number / Razorpay Payment ID</li>
            <li>Event Date & Venue</li>
            <li>Reason for the refund request and supporting details</li>
          </ul>
        </li>
      </ul>
      <p>
        Our accounts and grievance desk will acknowledge your communication within 24 business hours 
        and provide a breakdown of eligible funds.
      </p>

      <h2>6. Modifications to This Policy</h2>
      <p>
        Yellow Planners reserves the right to revise or update this Refund Policy at any time. 
        Any modifications become effective immediately upon posting on this website. Clients with 
        existing confirmed service agreements will continue to be governed by the terms agreed upon 
        at the time of contract execution.
      </p>
    </PolicyLayout>
  );
}
