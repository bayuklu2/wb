import React from 'react'
import axiosJWT from '../configs/axiosInstance'

export const Treatment = () => {
    const getTreatment = async() => {
    const response = await axiosJWT.get(`${import.meta.env.VITE_BASEURL}/treatment`)

    console.log(response.data)
    }

    getTreatment()

  return (
    <div>Treatment</div>
  )
}
