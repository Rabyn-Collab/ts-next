import Item from "@/models/item"


interface ShoppingListProps {
  items: Item[]
}


export default function ShoppingList({ items }: ShoppingListProps) {

  return (
    <div>
      <h1>Shopping List</h1>
      <ul>
        {items.map((item) => {
          return <li key={item.id}>{item.product} - {item.qty}</li>
        })}
      </ul>
    </div>
  )
}
