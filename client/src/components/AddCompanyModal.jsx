import { X, MapPin, CalendarDays } from "lucide-react";

const AddCompanyModal = ({ open, setOpen }) => {

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-[2px] flex items-center justify-center z-50">


      <div className="relative bg-white w-full max-w-md rounded-3xl px-7 py-8 shadow-xl">


        <div className="absolute top-0 left-0">
          <div className="w-28 h-28 bg-gradient-to-br from-fuchsia-500 to-blue-700 rounded-br-full rounded-tl-3xl"></div>
        </div>

        <div className="absolute top-0 left-20 w-24 h-24 bg-purple-200 rounded-full opacity-60"></div>
            <button onClick={() => setOpen(false)} className="absolute right-5 top-5"><X size={22} /></button>

            <h2 className="text-4xl font-semibold text-center mt-14 mb-10">Add Company</h2>

        <div className="space-y-5">


          <div>
            <label className="text-sm text-gray-500">Company name</label>
            <input
              type="text"
              placeholder="Enter..."
              className="w-full border rounded-md px-4 py-3 mt-2 outline-none"/>
          </div>

          <div>
            <label className="text-sm text-gray-500">Location</label>
            <div className="flex items-center border rounded-md px-4 py-3 mt-2">
              <input
                type="text"
                placeholder="Select Location"
                className="flex-1 outline-none"/>
              <MapPin className="text-gray-400" size={18} />
            </div>
          </div>



          <div>
            <label className="text-sm text-gray-500">Founded on</label>
            <div className="flex items-center border rounded-md px-4 py-3 mt-2">
              <input
                type="date"
                className="flex-1 outline-none"/>
              <CalendarDays className="text-gray-400" size={18} />
            </div>
          </div>



          <div>
            <label className="text-sm text-gray-500">City</label>
            <input
              type="text"
              placeholder="Enter city"
              className="w-full border rounded-md px-4 py-3 mt-2 outline-none"/>
          </div>

        </div>


        <div className="flex justify-center mt-8">
          <button className="bg-gradient-to-br from-[#C517FF] to-[#3D2CFF] text-white px-10 py-3 rounded-md shadow-md hover:opacity-90 transition">
            Save</button>
        </div>

      </div>
    </div>
  );
};

export default AddCompanyModal

