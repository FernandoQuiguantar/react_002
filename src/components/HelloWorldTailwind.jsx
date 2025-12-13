import Button from "./ButtonComponent";

export default function HelloWorldTailwind() {

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md">
        <h1 className="text-4xl font-bold text-blue-600">
          Hola Mundo
        </h1>

        <p className="text-gray-500">
          Este es un componente simple usando Tailwind CSS
        </p>
         <Button 
            type="primary"
            text="Click Me"
            onClick={() => alert('Button Clicked!')}
            disabled={false}
        /> 
        <Button
            type="secondary"
            text="Click Me"
            onClick={() => alert('Button Clicked!')}
            disabled={false}
        /> 
        <Button
            type="danger"
            text="Click Me"
            onClick={() => console.log('Soy un Boton Rojo')}
            disabled={false}
        /> 
      </div>
    </div>
  )
}

