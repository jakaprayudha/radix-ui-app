import DeleteModal from "./DeleteModal";

export default function Table({data,onDelete}:any){

return(

<div className="bg-white shadow rounded-xl overflow-hidden">

<table className="w-full text-sm">

<thead className="bg-gray-50">

<tr>
<th className="p-3 text-left">No</th>
<th className="p-3 text-left">Barang</th>
<th className="p-3 text-left">Stok</th>
<th className="p-3 text-left">Action</th>
</tr>

</thead>

<tbody>

{data.map((item:any,i:number)=>(

<tr key={item.id} className="border-t">

<td className="p-3">{i+1}</td>
<td className="p-3 font-medium">{item.nama}</td>
<td className="p-3">{item.stok}</td>

<td className="p-3 flex gap-3">

<button className="text-blue-600">
Edit
</button>

<DeleteModal onDelete={()=>onDelete(item.id)}/>

</td>

</tr>

))}

</tbody>

</table>

</div>

)

}