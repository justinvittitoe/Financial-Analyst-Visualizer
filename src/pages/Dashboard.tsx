

export const Dashboard = function() {



    return (
        <div className="flex-1 flex flex-col justify-center mx-10 overflow-hidden">
            <div className="grid grid-cols-3 h-full gap-4 my-10">
                <div className="bg-brand-10 rounded-lg col-span-2 row-span-2 w-full gap-4 p-4">
                    <h2 className="text-brand-90 text-center">Dashboard</h2>
                    <p className="font-bold text-brand-60 text-center">Stock Name</p>
                    <h3 className="font-bold text-brand-60 text-center">Stock Trend Vizulizer</h3>
                </div>
                <div className="bg-brand-10 rounded-lg col-span-1 w-full gap-4 p-4">
                    <h2 className="text-brand-90 text-center">Analytics</h2>
                    <p className="font-bold text-brand-60 text-center">ipsm</p>
                </div>
                <div className="bg-brand-10 rounded-lg col-span-1 w-full gap-4 p-4">
                    <h2 className="text-brand-90 text-center">Stock Info</h2>
                    <p className="font-bold text-brand-60 text-center">ipsm</p>
                </div>
            </div>
        </div>
    )
}