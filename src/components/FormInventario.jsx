import { useState } from "react"
import { marcas, repuestos } from "../services/maquinasService"

const FormInventario = () => {

  const [marca,setMarca] = useState("")
  const [listaRepuestos,setListaRepuestos] = useState([])
  const [repuestoSeleccionado,setRepuestoSeleccionado] = useState(null)

  const seleccionarMarca = (e) => {

    const m = e.target.value

    setMarca(m)

    if(m){
      setListaRepuestos([...repuestos[m]])
    }

  }

  const seleccionarRepuesto = (e) => {

    const nombre = e.target.value

    const rep = listaRepuestos.find(r => r.nombre === nombre)

    setRepuestoSeleccionado(rep)

  }

  const agregarStock = () => {

    const nuevaLista = listaRepuestos.map(r => {

      if(r.nombre === repuestoSeleccionado.nombre){

        r.cantidad = r.cantidad + 1

      }

      return r

    })

    setListaRepuestos([...nuevaLista])

  }

  const quitarStock = () => {

    const nuevaLista = listaRepuestos.map(r => {

      if(r.nombre === repuestoSeleccionado.nombre && r.cantidad > 0){

        r.cantidad = r.cantidad - 1

      }

      return r

    })

    setListaRepuestos([...nuevaLista])

  }

  return (

    <div>

      <h2>Inventario Repuestos</h2>

      <div>

        <label>Marca:</label>

        <select onChange={seleccionarMarca}>
          <option>Seleccione</option>

          {marcas.map(m=>(
            <option key={m}>{m}</option>
          ))}

        </select>

      </div>

      <br/>

      {marca && (

        <div>

          <label>Repuesto:</label>

          <select onChange={seleccionarRepuesto}>

            <option>Seleccione</option>

            {listaRepuestos.map(r=>(
              <option key={r.nombre}>{r.nombre}</option>
            ))}

          </select>

        </div>

      )}

      <br/>

      {repuestoSeleccionado && (

        <div>

          <h3>Información</h3>

          <p>Precio: {repuestoSeleccionado.precio}</p>

          <p>Cantidad en inventario: {repuestoSeleccionado.cantidad}</p>

          <button onClick={agregarStock}>
            Agregar +
          </button>

          <button onClick={quitarStock}>
            Quitar -
          </button>

        </div>

      )}

    </div>

  )

}

export default FormInventario