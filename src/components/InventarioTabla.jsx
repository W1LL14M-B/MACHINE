const InventarioTabla = ({inventario, actualizarStock}) => {

  return (

    <table border="1">

      <thead>

        <tr>
          <th>Marca</th>
          <th>Repuesto</th>
          <th>Precio</th>
          <th>Cantidad</th>
          <th>+</th>
          <th>-</th>
        </tr>

      </thead>

      <tbody>

        {Object.keys(inventario).map((marca)=>

          inventario[marca].map((rep)=>(
            <tr key={marca + rep.nombre}>

              <td>{marca}</td>
              <td>{rep.nombre}</td>
              <td>{rep.precio}</td>
              <td>{rep.cantidad}</td>

              <td>
                <button
                  onClick={()=>actualizarStock(marca,rep.nombre,1)}
                >
                  +
                </button>
              </td>

              <td>
                <button
                  onClick={()=>actualizarStock(marca,rep.nombre,-1)}
                >
                  -
                </button>
              </td>

            </tr>
          ))

        )}

      </tbody>

    </table>

  )

}

export default InventarioTabla