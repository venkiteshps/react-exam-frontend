import commonAPI from "./commonApi"
import serverUrl from "./serverUrl"



export const addEmpApi=async(employee)=>{
    return await commonAPI('POST',`${serverUrl}/employee`,employee)
}



