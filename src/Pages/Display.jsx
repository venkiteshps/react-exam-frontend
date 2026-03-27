import React from 'react'
import { Table } from 'react-bootstrap'

function Display({empDetails,setEmpDetails}) {
  return (
    <div>

        <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Position</th>
          <th>Salary</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Mark</td>
          <td>mark@gmail</td>
          <td>hr</td>
          <td>manager</td>
          <td>5000</td>
        </tr>
        
      </tbody>
    </Table>
      
    </div>
  )
}

export default Display
