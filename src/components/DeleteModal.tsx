import * as Dialog from "@radix-ui/react-dialog";

export default function DeleteModal({ onDelete }: any){

return(

<Dialog.Root>

<Dialog.Trigger className="text-red-600">
Delete
</Dialog.Trigger>

<Dialog.Portal>

<Dialog.Overlay className="fixed inset-0 bg-black/40"/>

<Dialog.Content className="fixed top-1/2 left-1/2 bg-white p-6 rounded-xl shadow -translate-x-1/2 -translate-y-1/2">

<h2 className="font-semibold mb-4">
Hapus Barang?
</h2>

<div className="flex gap-2 justify-end">

<Dialog.Close className="px-4 py-2 border rounded">
Batal
</Dialog.Close>

<button
onClick={onDelete}
className="px-4 py-2 bg-red-600 text-white rounded"
>
Hapus
</button>

</div>

</Dialog.Content>

</Dialog.Portal>

</Dialog.Root>

)

}