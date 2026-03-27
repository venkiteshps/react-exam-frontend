import React from 'react'
import Swal from 'sweetalert2';
import { addEmpApi } from '../Services/allApi'


function Home({empDetails,setEmpDetails}) {

    const handleAddDetails = async (e) => {
        e.preventDefault()

    try {

      const result = await addEmpApi(empDetails)

      if (result.status >= 200 && result.status < 300) {
        Swal.fire({
          title: "Added Successfull",
          icon: "success",
          draggable: true
        });

         setEmpDetails({
      empname:"",
      empmail:"",
      empdept:"",
      position:"",
      empsalary:""
    })

        
      }

    } catch (err) {
      console.log(err)
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",

      });
    }

  }
    return (
        <>
            <h1 className='text-center'>Employee Creation</h1>

            <div className='d-flex justify-content-center w-full '>


                <div className='bg-black w-50 h-75 p-5'>
                    <form>
                      <input type="text" placeholder='Name' className='w-100 p-2 mb-4' 
                      onChange={e=>setEmpDetails({...empDetails,empname:e.target.value})}
                      value={empDetails.empname}/>
                      <input type="text" placeholder='Email' className='w-100 p-2 mb-4'
                      onChange={e=>setEmpDetails({...empDetails,empmail:e.target.value})} 
                        value={empDetails.empmail}/>
                      <input type="text" placeholder='Department' className='w-100 p-2 mb-4'
                      onChange={e=>setEmpDetails({...empDetails,empdept:e.target.value})}
                      value={empDetails.empdept}/>
                      <input type="text" placeholder='Position' className='w-100 p-2 mb-4' 
                      onChange={e=>setEmpDetails({...empDetails,position:e.target.value})}
                      value={empDetails.position}/>
                      <input type="number" placeholder='Salary' className='w-100 p-2 mb-4'
                      onChange={e=>setEmpDetails({...empDetails,empsalary:e.target.value})}
                      value={empDetails.empsalary} />
                      <div className='d-flex justify-content-center'>
                          <button type='submit' className='btn-outline-light btn p-2 rounded' onClick={handleAddDetails}>Submit</button>
                      </div>
                    </form>
                </div>

            </div>
        </>
    )
}

export default Home
