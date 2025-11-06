'use client';
import ShoppingList from "@/components/ShoppingList";
import ShoppingListForm from "@/components/ShoppingListForm";
import Item from "@/models/item";
import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';


export default function Page() {
  // const items = [
  //   { id: 1, product: 'Lemon', qty: 3 },
  //   { id: 2, product: 'Chicken Breast', qty: 2 },
  // ];
  const [items, setItems] = useState<Item[]>([]);
  const addItem = (product: string) => {
    setItems([...items, { id: uuidv4(), product, qty: 1 }])
  }

  return (
    <div className="p-5">
      <ShoppingListForm onAddItem={addItem} />

      <ShoppingList items={items} />


    </div>
  )
}
