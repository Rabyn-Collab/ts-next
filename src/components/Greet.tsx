
interface GreetProps {
  person: string,
  age: number

}


export default function Greet({ person, age }: GreetProps) {
  console.log(person, age);
  return (
    <div>

      <h1>Hello jee</h1>

    </div>
  )
}
