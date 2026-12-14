import React, { useEffect, useState } from 'react'
import axiosJWT from '../configs/axiosInstance'
import { Card } from '../components/Card'

export const Treatment = () => {
  const [treatments, setTreatments] = useState([])
  
    useEffect(() => {
      getTreatment()
    }, [])

    const getTreatment = async() => {
    const response = await axiosJWT.get(`${import.meta.env.VITE_BASEURL}/treatment`)

    console.log(response.data.data) 
    setTreatments(Object.values(response.data.data))
    }


  return (
    <div style={{
      width: "100%",
      display: "flex",
      padding: "25px",
      justifyContent: 'center',
      gap: "25px",
      flexWrap: "wrap"
    }}>
      {
        treatments.map((value) => (
          <Card key={value.id} props={{
            width: "200px",
            height: "250px",
            title: (() => {
              switch (value.totalTherapist) {
                case 1:
                  return `Single ${value.name} (${value.duration}Min)`
                case 2:
                  return `Couple ${value.name} (${value.duration}Min)`
                case 3: 
                  return `Triple ${value.name} (${value.duration})`
                case 4:
                  return `Quadruple ${value.name} (${value.duration})`
                default:
                  return value.name
              }
            })(),
            information: [
              {
                id: 1,
                field: "Duration",
                fieldValue: `${value.duration}min`
              },
              {
                id: 2,
                field: "Therapist",
                fieldValue: `${value.totalTherapist} person`
              },
              {
                id: 3,
                field: "Price",
                fieldValue: `${value.price}`
              },
            ]
          }}/>
        ))
      }
    </div>
  )
}
