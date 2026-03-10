import { useState } from "react"
import ItemModal from "./components/ItemModal"
import Table from "./components/Table"
import toast,{Toaster} from "react-hot-toast"

export default function App(){

const [items,setItems] = useState<any[]>([])

const saveItem = (item:any)=>{

const exist = items.find(i=>i.id===item.id)

if(exist){

setItems(items.map(i=>i.id===item.id ? item : i))
toast.success("Barang berhasil diupdate")

}else{

setItems([...items,item])
toast.success("Barang berhasil ditambahkan")

}

}

const deleteItem = (id:number)=>{

setItems(items.filter(i=>i.id!==id))
toast.error("Barang dihapus")

}

return(

<div className="min-h-screen bg-gray-100 p-10">

<Toaster/>

<div className="max-w-4xl mx-auto">

<h1 className="text-2xl font-bold mb-6">
Inventory Dashboard
</h1>

<div className="mb-4">
<ItemModal onSave={saveItem}/>
</div>

<Table
data={items}
onDelete={deleteItem}
/>

</div>

</div>

)

}