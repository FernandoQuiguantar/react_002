import ButtonComponent from './ButtonComponent.jsx';
import InputComponent from './InputComponent.jsx';

export default function ProductForm({
    onSubmit,
    onCancel
}) {

    async function handleOnSubmit(e){
        e.preventDefault();
        console.log("Guardar");
        onSubmit()
    }


return(
    <div>
        <form onSubmit={handleOnSubmit}>
            <div>
                <InputComponent
                label="Nombre"

                />
                <InputComponent
                label="Precio"
                />
             
                <ButtonComponent 
                buttonType= "submit"
                text="Guardar"
                type="primary"
                disabled={false}
                />
                <ButtonComponent 
                text="Cancelar"
                type="danger"
                onClick={onCancel}
                disabled={false}
                />
            </div>
        </form>
    </div>
)
}