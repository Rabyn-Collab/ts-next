'use client';
import { useRef } from "react";

interface ShoppingListFormProps {
  onAddItem(item: string): void
}


export default function ShoppingListForm({ onAddItem }: ShoppingListFormProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddItem(inputRef.current!.value);
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-x-4">
        <input
          ref={inputRef}
          className="border-2" type="text" placeholder="Product Name" />
        <button type="submit">Add Item</button>
      </form>



    </div>
  )
}
