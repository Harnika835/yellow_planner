import React from 'react';
import PolicyLayout from './PolicyLayout';

export default function CancellationPolicy() {
  return (
    <PolicyLayout
      title="Cancellation Policy"
      subtitle="Clear criteria, notice periods, and terms governing event cancellations and rescheduling with Yellow Planners."
    >
      <div className="legal-callout">
        <div className="legal-callout__title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          Cancellation Guidelines
        </div>
        <p>
          We recognize that plans can alter unexpectedly. Because weddings, corporate celebrations, 
          and social galas entail substantial advance commitments with venues, artisans, and supply partners, 
          cancellations are structured on tiered notice periods to safeguard all stakeholders.
        </p>
      </div>

      <h2>1. General Principles</h2>
      <p>
        This Cancellation Policy applies to all service contracts, design assignments, and event coordination 
        packages entered into with <strong>Yellow Planners</strong> ("we", "our", "us") across Hyderabad, Mumbai, 
        Goa, Udaipur, and all destination event locations.
      </p>
      <p>
        All cancellation requests must be formally submitted in writing via email to 
        <strong> hello@yellowplanners.in</strong> from the primary email address registered in the service agreement. 
        Verbal, phone, or informal instant messaging requests cannot be recognized as formal cancellations.
      </p>

      <h2>2. Cancellation Notice & Deduction Schedule</h2>
      <p>
        Depending on when written notice is received prior to the scheduled first day of the event, 
        the following deduction and refund terms apply:
      </p>

      <div className="legal-table-wrap">
        <table className="legal-table">
          <thead>
            <tr>
              <th>Notice Period Prior to Event</th>
              <th>Cancellation Fee / Retained Amount</th>
              <th>Refundable Balance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>60 Days or More</strong></td>
              <td>15% of Total Contract Value or Initial Retainer (whichever is lower)</td>
              <td>Balance of amounts paid minus direct out-of-pocket vendor non-refundable costs.</td>
            </tr>
            <tr>
              <td><strong>30 to 59 Days</strong></td>
              <td>35% of Total Contract Value</td>
              <td>Balance of amounts paid minus direct out-of-pocket vendor non-refundable costs.</td>
            </tr>
            <tr>
              <td><strong>15 to 29 Days</strong></td>
              <td>60% of Total Contract Value</td>
              <td>Balance of amounts paid minus direct out-of-pocket vendor non-refundable costs.</td>
            </tr>
            <tr>
              <td><strong>Less than 15 Days</strong></td>
              <td>100% of Total Contract Value</td>
              <td>No refund, as all materials, production crews, transport, and venues are fully booked.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>3. Initial Consultation & Meeting Appointments</h2>
      <p>
        Consultation appointments scheduled through our website may be rescheduled or cancelled with 
        at least <strong>24 hours advance notice</strong> at no charge. For same-day cancellations or no-shows, 
        clients may request a single complimentary reschedule subject to planner calendar availability.
      </p>

      <h2>4. Rescheduling & Date Changes</h2>
      <p>
        Should you need to reschedule your celebration rather than cancel completely:
      </p>
      <ul>
        <li>
          <strong>Subject to Calendar Availability:</strong> We will happily shift our management and design services to an alternate available date within 6 months of the original date at minimal or no administrative fee.
        </li>
        <li>
          <strong>Vendor Transfer:</strong> We will liaise with booked vendors (venues, caterers, photographers, artists) to negotiate the transfer of advance deposits to your new date. Note that individual vendor transfer policies remain subject to third-party discretion.
        </li>
        <li>
          <strong>Seasonal Rate Adjustments:</strong> If the rescheduled date falls in a peak holiday or wedding season, any variance in third-party vendor charges or rental costs will be billed at actuals.
        </li>
      </ul>

      <h2>5. Force Majeure & Unforeseen Events</h2>
      <p>
        Neither party shall be held liable for failure to perform contractual duties due to events beyond 
        reasonable human control ("Force Majeure"), including acts of God, catastrophic weather events, 
        floods, earthquakes, epidemics, government lockdowns, or civil unrest.
      </p>
      <p>
        In such circumstances:
      </p>
      <ul>
        <li>Yellow Planners will offer priority date transfer within 12 months with zero administrative cancellation penalties.</li>
        <li>If an event cannot be rescheduled, amounts paid less actual unrecoverable expenses incurred with third-party vendors will be refunded within 14 business days.</li>
      </ul>

      <h2>6. Cancellation Process</h2>
      <p>
        To initiate a formal event cancellation or date change, follow these steps:
      </p>
      <ol>
        <li>Email <strong>hello@yellowplanners.in</strong> with the subject line <em>"Cancellation Request - [Your Name] - [Event Date]"</em>.</li>
        <li>Specify the exact reasons for cancellation and attach your original booking confirmation / invoice.</li>
        <li>Our client support team will schedule a confirmation call and issue a formalized cancellation summary statement itemizing all committed expenses and eligible refunds within 3 business days.</li>
      </ol>
    </PolicyLayout>
  );
}
