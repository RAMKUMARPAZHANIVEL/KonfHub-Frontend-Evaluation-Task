export default function TicketCard({ ticket }) {
  const isFree = ticket.price === 0;
  const hasDiscount = ticket.discounted_price < ticket.price;

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6 relative">
      
      {/* Offer Ribbon */}
      {hasDiscount && (
        <span className="absolute top-0 right-0 bg-red-500 text-white text-xs px-3 py-1 rounded-bl-lg">
          Avail Off
        </span>
      )}

      <h3 className="font-semibold text-gray-900 mb-2">
        {ticket.name}
      </h3>

      <p className="text-sm text-gray-600 mb-3">
        {ticket.description}
      </p>

      {/* Venue */}
      <p className="text-sm text-blue-600 mb-2">
        📍 {ticket.venue}
      </p>

      <p className="text-sm text-gray-500 mb-3">
        {ticket.additional_venue_details}
      </p>

      <span className="inline-block text-xs bg-gray-100 px-3 py-1 rounded-full mb-4">
        Available Till: {ticket.available_till}
      </span>

      {/* Footer */}
      <div className="flex justify-between items-center mt-4">
        <div>
          {isFree ? (
            <span className="text-lg font-semibold">FREE</span>
          ) : (
            <>
              <span className="text-lg font-semibold">
                ₹ {ticket.discounted_price?.toLocaleString()}
              </span>
              {hasDiscount && (
                <>
                  <span className="line-through text-sm text-gray-400 ml-2">
                    ₹ {ticket.price?.toLocaleString()}
                  </span>
                  <span className="block text-xs text-orange-500 mt-1">
                    Save ₹ {(ticket.price - ticket.discounted_price).toLocaleString()}
                  </span>
                </>
              )}
            </>
          )}
        </div>

        <button className="bg-black text-white px-5 py-2 rounded-md text-sm hover:bg-gray-800">
          Register
        </button>
      </div>
    </div>
  );
}
