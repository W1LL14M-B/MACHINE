import { useState } from "react"
import { marcas, repuestos } from "../services/maquinasService"

const FormMaquina = () => {

  const [tipoServicio,setTipoServicio] = useState("")
  const [marca,setMarca] = useState("")
  const [repuesto,setRepuesto] = useState("")
  const [precio,setPrecio] = useState("")
  const [listaRepuestos,setListaRepuestos] = useState([])

  const [servicio,setServicio] = useState("")
  const [cliente,setCliente] = useState("")
  const [descripcion,setDescripcion] = useState("")
  const [precioServicio,setPrecioServicio] = useState("")

  const handleMarca = (e) => {

    const marcaSeleccionada = e.target.value
    setMarca(marcaSeleccionada)
    setRepuesto("")
    setPrecio("")

  }

  const handleRepuesto = (e) => {

    const rep = e.target.value
    setRepuesto(rep)

    const encontrado = repuestos[marca].find(r => r.nombre === rep)

    setPrecio(encontrado?.precio || "")

  }

  // AGREGAR STOCK
  const agregarStock = () => {

    if(!repuesto) return

    const encontrado = listaRepuestos.find(r => r.nombre === repuesto)

    if(encontrado){

      const nuevaLista = listaRepuestos.map(r =>
        r.nombre === repuesto
          ? { ...r, cantidad: r.cantidad + 1 }
          : r
      )

      setListaRepuestos(nuevaLista)

    }else{

      const nuevo = {
        nombre: repuesto,
        precio: precio,
        cantidad: 1
      }

      setListaRepuestos([...listaRepuestos,nuevo])

    }

  }

  // QUITAR STOCK
  const quitarStock = () => {

    const nuevaLista = listaRepuestos.map(r => {

      if(r.nombre === repuesto && r.cantidad > 0){

        return { ...r, cantidad: r.cantidad - 1 }

      }

      return r

    })

    setListaRepuestos(nuevaLista)

  }

  const handleSubmit = (e) => {

    e.preventDefault()

    let data = {}

    if(tipoServicio === "inventario"){

      data = {
        tipoServicio,
        marca,
        inventario: listaRepuestos
      }

    }

    if(tipoServicio === "mantenimiento"){

      data = {
        tipoServicio,
        marca,
        cliente,
        servicio,
        descripcion,
        precioServicio
      }

    }

    console.log("Registro:", data)

    alert("Registro guardado")

  }

  return (

    <form onSubmit={handleSubmit}>

      <h2>Servicio / Inventario Máquina</h2>

      <div>

        <label>Tipo:</label>

        <select
          value={tipoServicio}
          onChange={(e)=>setTipoServicio(e.target.value)}
        >
          <option value="">Seleccione</option>
          <option value="inventario">Inventario Repuestos</option>
          <option value="mantenimiento">Servicio Mantenimiento</option>
        </select>

      </div>

      <br/>

      <div>

        <label>Marca:</label>

        <select
          value={marca}
          onChange={handleMarca}
        >

          <option value="">Seleccione</option>

          {marcas.map(m=>(
            <option key={m}>{m}</option>
          ))}

        </select>

      </div>

      <br/>

      {/* INVENTARIO */}

      {tipoServicio === "inventario" && marca && (

        <>

          <div>

            <label>Repuesto:</label>

            <select
              value={repuesto}
              onChange={handleRepuesto}
            >

              <option value="">Seleccione</option>

              {repuestos[marca].map((r)=>(
                <option key={r.nombre}>{r.nombre}</option>
              ))}

            </select>

            <button type="button" onClick={agregarStock}>
              Agregar +
            </button>

            <button type="button" onClick={quitarStock}>
              Quitar -
            </button>

          </div>

          <br/>

          {repuesto && (

            <div>

              <label>Precio:</label>

              <input
                type="text"
                value={precio}
                readOnly
              />

            </div>

          )}

          <br/>

          {/* TABLA INVENTARIO */}

          <h3>Inventario</h3>

          <ul>

            {listaRepuestos.map(r => (

              <li key={r.nombre}>
                {r.nombre} - Cantidad: {r.cantidad}
              </li>

            ))}

          </ul>

        </>

      )}

      {/* MANTENIMIENTO */}

      {tipoServicio === "mantenimiento" && (

        <>

          <div>
            <label>Cliente:</label>

            <input
              type="text"
              value={cliente}
              onChange={(e)=>setCliente(e.target.value)}
            />
          </div>

          <br/>

          <div>

            <label>Servicio:</label>

            <select
              value={servicio}
              onChange={(e)=>setServicio(e.target.value)}
            >

              <option value="">Seleccione</option>
              <option>Limpieza</option>
              <option>Ajuste</option>
              <option>Lubricación</option>
              <option>Reparación</option>

            </select>

          </div>

          <br/>

          <div>

            <label>Descripción:</label>

            <textarea
              value={descripcion}
              onChange={(e)=>setDescripcion(e.target.value)}
            />

          </div>

          <br/>

          <div>

            <label>Precio Servicio:</label>

            <input
              type="number"
              value={precioServicio}
              onChange={(e)=>setPrecioServicio(e.target.value)}
            />

          </div>

        </>

      )}

      <br/>

      <button type="submit">
        Guardar
      </button>

    </form>

  )

}

export default FormMaquina