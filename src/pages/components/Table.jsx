import { useState } from 'react'

function Table({ headers, data }) { //A table component that takes in headers and data as props

  return (
    <>
      <div className="overflow-x-auto">
        <table className="table table-pin-rows table-pin-cols">
          <thead>
            <tr>
              <th></th>
              {
                headers.map((header) => <th>{header}</th>) //Goes through each header and creates a table header for each item
              }
              <th></th>
            </tr>
          </thead>
          <tbody>
            {
              data.map((rows, index) => {
                return (
                  <tr>
                    <th>{index + 1}</th> 
                    {
                      rows.map((d) => <td>{d}</td>) //Goes through each item in the row and creates a cell for each item
                    }
                    <th>{index + 1}</th> 
                  </tr>
                )
              }
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default Table //Exports the table component