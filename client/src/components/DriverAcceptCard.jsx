import React from 'react'

const DriverAcceptCard = () => {
  return (
    <div>
       <div className="bg-primary border border-secondary shadow-sm rounded-xl p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4 ">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white bg-secondary px-2 py-0.5 rounded">
              New Request
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white bg-secondary px-2 py-0.5 rounded">
              MINI TRUCK
            </span>
          </div>

          <div className="flex flex-col  mb-6">
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 rounded-full border-2 border-secondary"></div>
                <div className="w-px h-6 bg-secondary"></div>
                <div className="w-2 h-2 bg-secondary rounded-sm"></div>
              </div>
              <div className="flex flex-col justify-between h-12 py-1">
                <span className="text-sm font-semibold text-secondary leading-none">
                  Calicut
                </span>
                <span className="text-sm font-semibold text-secondary leading-none">
                  Kochi
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-secondary">
            <button className="flex-1 text-sm font-medium text-slate-500 hover:text-red-600 transition-colors py-2">
              Decline
            </button>
            <button className="flex-1 bg-white text-black text-sm font-medium py-2 rounded-lg hover:text-white hover:bg-secondary transition-all shadow-sm active:scale-[0.98]">
              Accept Booking
            </button>
          </div>
        </div>  
    </div>
  )
}

export default DriverAcceptCard
