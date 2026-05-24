import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";

function Analytics() {

const [products,setProducts] = useState([]);

useEffect(()=>{
  const stored = localStorage.getItem("saas-products");
  if(stored){
    setProducts(JSON.parse(stored));
  }
},[]);


/* KPI DATA */

const totalProducts = products.length;

const approvedProducts =
products.filter(p=>p.status==="Approved").length;

const pendingProducts =
products.filter(p=>p.status==="Pending").length;

const rejectedProducts =
products.filter(p=>p.status==="Rejected").length;

const totalRevenue = products
.filter(p=>p.status==="Approved")
.reduce((sum,p)=>sum+p.price,0);

const avgPrice =
totalProducts > 0
? Math.round(totalRevenue / totalProducts)
: 0;


/* DATA */

const statusData = [
{ name:"Pending", value:pendingProducts },
{ name:"Approved", value:approvedProducts },
{ name:"Rejected", value:rejectedProducts }
];

const categoryCounts = {};
products.forEach(p=>{
  categoryCounts[p.category] =
  (categoryCounts[p.category] || 0) + 1;
});

const categoryData =
Object.keys(categoryCounts).map(cat=>({
  name:cat,
  value:categoryCounts[cat]
}));

const revenueTrend = products
.filter(p=>p.status==="Approved")
.map((p,index)=>({
  name:`P${index+1}`,
  revenue:p.price
}));

const topProducts =
[...products]
.filter(p=>p.status==="Approved")
.sort((a,b)=>b.price-a.price)
.slice(0,5);

const recentActivity =
[...products]
.slice(-5)
.reverse();

const COLORS = [
"#facc15",
"#38817a",
"#dc2626",
"#6366f1",
"#f97316"
];

return(

<DashboardLayout>

{/* HEADER */}
<h2 className="text-2xl font-bold mb-8 text-[#33425b]">
Analytics Dashboard
</h2>


{/* KPI CARDS */}

<div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-10">

<KpiCard title="Total Products" value={totalProducts} />

<KpiCard title="Approved" value={approvedProducts} color="text-green-600" />

<KpiCard title="Pending" value={pendingProducts} color="text-yellow-500" />

<KpiCard
title="Revenue"
value={`₹ ${totalRevenue.toLocaleString("en-IN")}`}
/>

<KpiCard
title="Avg Price"
value={`₹ ${avgPrice}`}
/>

</div>


{/* CHARTS */}

{products.length === 0 ? (

<div className="bg-white p-8 rounded-2xl shadow text-center text-gray-500">
No analytics data. Please add products.
</div>

) : (

<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

{/* BAR CHART */}
<div className="bg-white p-6 rounded-2xl shadow-md">

<h3 className="mb-4 font-semibold text-[#33425b]">
Product Status Overview
</h3>

<ResponsiveContainer width="100%" height={300}>
<BarChart data={statusData}>
<CartesianGrid strokeDasharray="3 3" />
<XAxis dataKey="name" />
<YAxis />
<Tooltip />
<Bar dataKey="value" fill="#33425b" radius={[6,6,0,0]} />
</BarChart>
</ResponsiveContainer>

</div>


{/* PIE */}
<div className="bg-white p-6 rounded-2xl shadow-md">

<h3 className="mb-4 font-semibold text-[#33425b]">
Status Distribution
</h3>

<ResponsiveContainer width="100%" height={300}>
<PieChart>

<Pie data={statusData} dataKey="value" outerRadius={100} label>
{statusData.map((entry,index)=>(
<Cell key={index} fill={COLORS[index]} />
))}
</Pie>

<Tooltip />
<Legend />

</PieChart>
</ResponsiveContainer>

</div>


{/* LINE */}
<div className="bg-white p-6 rounded-2xl shadow-md md:col-span-2">

<h3 className="mb-4 font-semibold text-[#33425b]">
Revenue Trend
</h3>

<ResponsiveContainer width="100%" height={300}>
<LineChart data={revenueTrend}>
<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="name"/>
<YAxis/>
<Tooltip/>
<Line
type="monotone"
dataKey="revenue"
stroke="#38817a"
strokeWidth={3}
/>
</LineChart>
</ResponsiveContainer>

</div>


{/* CATEGORY */}
<div className="bg-white p-6 rounded-2xl shadow-md md:col-span-2">

<h3 className="mb-4 font-semibold text-[#33425b]">
Product Categories
</h3>

<ResponsiveContainer width="100%" height={300}>
<PieChart>

<Pie data={categoryData} dataKey="value" outerRadius={120} label>
{categoryData.map((entry,index)=>(
<Cell key={index} fill={COLORS[index % COLORS.length]} />
))}
</Pie>

<Tooltip />
<Legend />

</PieChart>

</ResponsiveContainer>

</div>

</div>

)}


{/* LOWER SECTION */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-8">

{/* TOP PRODUCTS */}
<div className="bg-white p-6 rounded-2xl shadow-md">

<h3 className="font-semibold mb-6 text-[#33425b]">
Top Products
</h3>

{topProducts.length===0 ? (

<p className="text-gray-500">
No approved products yet
</p>

) : (

<div className="space-y-5">

{topProducts.map((p)=>{

const max = topProducts[0]?.price || 1;
const percent = (p.price/max)*100;

return(

<div key={p.id}>

<div className="flex justify-between mb-1 text-sm font-medium">
<span>{p.name}</span>
<span>₹ {p.price.toLocaleString("en-IN")}</span>
</div>

<div className="w-full bg-gray-200 h-2 rounded">
<div
className="bg-[#38817a] h-2 rounded"
style={{width:`${percent}%`}}
></div>
</div>

</div>

)

})}

</div>

)}

</div>


{/* RECENT ACTIVITY */}
<div className="bg-white p-6 rounded-2xl shadow-md">

<h3 className="font-semibold mb-6 text-[#33425b]">
Recent Activity
</h3>

<ul className="space-y-4">

{recentActivity.map((p,index)=>{

const minutes = (index+1)*5;

return(

<li
key={p.id}
className="flex justify-between border-b pb-3 text-sm"
>

<span>
Product <strong>{p.name}</strong> added
</span>

<span className="text-gray-400 text-xs">
{minutes} min ago
</span>

</li>

)

})}

</ul>

</div>

</div>

</DashboardLayout>

);

}


/* KPI CARD */
function KpiCard({ title, value, color }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <p className="text-[#38817a] text-sm">{title}</p>
      <h3 className={`text-2xl font-bold mt-2 ${color || "text-[#33425b]"}`}>
        {value}
      </h3>
    </div>
  );
}

export default Analytics;