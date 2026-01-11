'use client';

import { useState } from 'react';

export default function StaticTickets() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <Ticket
        title="Free Ticket"
        price="FREE"
        button="Register"
      />

      <Ticket
        title="Paid Ticket"
        price="₹ 2,98,999"
        original="₹ 3,00,000"
        save="Save ₹ 1,001"
        offer
        button="Register"
      />

      <Ticket
        title="Donation Ticket"
        price="Min ₹ 10 - Max ₹ 1,000"
        button="Donate"
      />

      <Ticket
        title="Ticket With Coupon"
        price="₹ 1,000"
        button="Register"
      />

      <Accordion title="This is a category" />

      <Accordion
        title="This is also a category. But with a little longer name. Also note, this category expanded by default."
        defaultOpen
      />
    </section>
  );
}

/* ---------------- Ticket Card ---------------- */

function Ticket({ title, price, original, save, offer, button }) {
  return (
    <div id="tickets" className="bg-white border rounded-xl shadow-sm p-6 relative">
      
      {offer && (
        <span className="absolute top-0 right-0 bg-red-500 text-white text-xs px-3 py-1 rounded-bl-lg">
          Avail Off
        </span>
      )}

      <h3 className="font-semibold mb-2">{title}</h3>

      <p className="text-sm text-gray-600 mb-3">
        This is a ticket description. This is a {title.toLowerCase()}.
        This ticket is uncategorised.
      </p>

      <p className="text-sm text-blue-600 mb-1">
        📍 KonfHub Technologies, Nagavarpalya, C V Raman Nagar, Bengaluru, Karnataka, India
      </p>

      <p className="text-sm text-gray-500 mb-3">
        This is additional venue details.
      </p>

      <span className="inline-block bg-gray-100 text-xs px-3 py-1 rounded-full mb-4">
        Available Till: 31st Aug 2034, 06:00 PM (GMT+05:30)
      </span>

      <div className="flex justify-between items-center mt-4">
        <div>
          <span className="text-lg font-semibold">{price}</span>

          {original && (
            <>
              <span className="line-through text-sm text-gray-400 ml-2">
                {original}
              </span>
              <div className="text-xs text-orange-500 mt-1">
                {save}
              </div>
            </>
          )}
        </div>

        <button className="bg-black text-white px-5 py-2 rounded-md text-sm">
          {button}
        </button>
      </div>
    </div>
  );
}

/* ---------------- Accordion ---------------- */

function Accordion({ title, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-white border rounded-lg">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-4 py-3 text-sm font-medium"
      >
        {title}
        <span className="text-lg">{open ? '−' : '+'}</span>
      </button>

      {open && (
        <div className="px-4 pb-4 text-sm text-gray-600">
          This is the expanded content of the category. You can place
          ticket information or any static content here.
        </div>
      )}
    </div>
  );
}
