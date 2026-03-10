import * as Dialog from "@radix-ui/react-dialog";
import { useState, useEffect } from "react";

export default function ItemModal({ onSave, editItem }: any) {

  const [nama,setNama] = useState("")
  const [stok,setStok] = useState("")

  useEffect(()=>{
    if(editItem){
      setNama(editItem.nama)
      setStok(editItem.stok)
    }
  },[editItem])

  const submit = ()=>{
    onSave({
      id: editItem?.id || Date.now(),
      nama,
      stok
    })

    setNama("")
    setStok("")
  }

  return (

<Dialog.Root>

<Dialog.Trigger className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700">
Tambah Barang
</Dialog.Trigger>

<Dialog.Portal>

<Dialog.Overlay className="fixed inset-0 bg-black/40"/>

<Dialog.Content className="fixed top-1/2 left-1/2 w-[420px] -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-xl p-6">

<Dialog.Title className="text-lg font-semibold mb-4">
{editItem ? "Edit Barang" : "Tambah Barang"}
</Dialog.Title>

<div className="space-y-4">

<input
className="w-full border rounded-lg px-3 py-2"
placeholder="Nama Barang"
value={nama}
onChange={(e)=>setNama(e.target.value)}
/>

<input
type="number"
className="w-full border rounded-lg px-3 py-2"
placeholder="Stok"
value={stok}
onChange={(e)=>setStok(e.target.value)}
/>

</div>

<div className="flex justify-end gap-2 mt-6">

<Dialog.Close className="px-4 py-2 border rounded-lg">
Batal
</Dialog.Close>

<button
onClick={submit}
className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
>
Simpan
</button>

</div>

</Dialog.Content>

</Dialog.Portal>

</Dialog.Root>

  )
}