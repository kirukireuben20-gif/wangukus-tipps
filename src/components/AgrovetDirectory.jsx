import React, { useState } from 'react';

const DIRECTORY = {
  Kiambu: [
    { name: "Limuru Agrovet & Vet Services", type: "Agrovet & Vet", phone: "0712 345 678", location: "Limuru Town" },
    { name: "Kenchic Hatchery & Depot", type: "Chicks & Feed", phone: "0722 000 111", location: "Kiambu Road" }
  ],
  Nakuru: [
    { name: "Rift Valley Vet Supplies", type: "Agrovet", phone: "0733 444 555", location: "Kenyatta Ave, Nakuru" },
    { name: "Naivasha Poultry Hub", type: "Chicks Supplier", phone: "0711 999 888", location: "Naivasha Town" }
  ],
  Machakos: [
    { name: "Ukambani Farmers Agrovet", type: "Agrovet & Vaccines", phone: "0725 666 777", location: "Machakos Town" }
  ],
  Eldoret: [
    { name: "Uasin Gishu Vet Centre", type: "County Vet Officer", phone: "0700 123 456", location: "Eldoret CBD" }
  ]
};

export default function AgrovetDirectory() {
  const [county, setCounty] = useState('Kiambu');

  return (
    <div className="bg-slate-900 text-white p-8 rounded-3xl border border-slate-700 shadow-2xl my-10 max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
          🇰🇪 Local Support Finder
        </span>
        <h3 className="text-2xl font-black mt-3">Find Trusted Vets & Agrovets Near You</h3>
        <p className="text-slate-400 text-xs mt-1">Select your county to find verified suppliers and animal health officers.</p>
      </div>

      <div className="flex justify-center gap-3 mb-8 flex-wrap">
        {Object.keys(DIRECTORY).map((c) => (
          <button
            key={c}
            onClick={() => setCounty(c)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              county === c ? 'bg-emerald-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DIRECTORY[county].map((item, idx) => (
          <div key={idx} className="bg-slate-800 p-5 rounded-2xl border border-slate-700 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold text-amber-400 uppercase bg-amber-950 px-2 py-0.5 rounded">
                {item.type}
              </span>
              <h4 className="font-bold text-base mt-2 text-white">{item.name}</h4>
              <p className="text-xs text-slate-400 mt-1">📍 {item.location}</p>
            </div>
            <a
              href={`tel:${item.phone}`}
              className="mt-4 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold py-2.5 px-4 rounded-xl text-center transition-colors block"
            >
              📞 Call {item.phone}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}