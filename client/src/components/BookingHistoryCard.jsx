import React from 'react'

const BookingHistoryCard = () => {
  return (
    <div>
        <div className="bg-primary border border-secondary shadow-sm rounded-xl p-5 hover:shadow-md transition-shadow">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="text-lg font-semibold text-white">Calicut</span>
              <div className="grow border-t border-dashed border-secondary"></div>
              <span className="text-lg font-semibold text-white">Kochi</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Service Type
                </span>
                <span className="bg-secondary text-white text-xs font-bold px-2.5 py-1 rounded-md">
                  MINI TRUCK
                </span>
              </div>

              <span className="text-sm text-secondary font-medium cursor-pointer hover:underline">
                View Details →
              </span>
            </div>
          </div>
        </div>      
    </div>
  )
}

export default BookingHistoryCard
