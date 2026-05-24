function SummaryCard({ title, value, icon, color = "bg-gray-100", textColor = "text-black" }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition flex items-center justify-between">
      
      {/* LEFT CONTENT */}
      <div>
        <p className="text-gray-500 text-sm mb-1">
          {title}
        </p>

        <h3 className="text-2xl font-bold">
          {value}
        </h3>
      </div>

      {/* RIGHT ICON BOX */}
      <div
        className={`w-12 h-12 flex items-center justify-center rounded-xl ${color} ${textColor}`}
      >
        {icon}
      </div>

    </div>
  );
}

export default SummaryCard;