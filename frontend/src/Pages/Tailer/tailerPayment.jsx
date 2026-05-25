import NavBar from "./tailerNavBar";
export default function TailerPayment() {
  return (
    <div>
      <NavBar />

      <div className="grid grid-cols-2 gap-4 mt-5">
        {/* Row 1 - Full Width */}
        <div className="col-span-2 bg-blue-500 text-white p-3">
          Daily Income Graph  (daily mobile use graph)
        </div>

        {/* Row 2 - Column 1 */}
        <div className="bg-green-500 text-white p-6 rounded-lg">
                    Daily Transaction Graph (Online / Cash) Denoded by circle 

        </div>

        {/* Row 2 - Column 2 */}
        <div className="bg-red-500 text-white p-6 rounded-lg">
          How many hour you work (Online / Cash) Denoded by circle
        </div>
      </div>
    </div>
  );
}
