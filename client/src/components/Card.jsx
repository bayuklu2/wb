import React from 'react'
import {DirhamSymbol} from "dirham/react"
import CIcon from '@coreui/icons-react'
import * as icon from "@coreui/icons"

export const Card = ({props}) => {
    // props: 
    //     width(px), height(px), title(string), information(array)

  return (
    <div style={{
        display: "flex",
        width: props.width,
        height: props.height,
        boxShadow: "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px",
        borderRadius: "10px",
        flexDirection: "column",
        position: "relative"
    }}>
        <div style={{
            width: "100%",
            height: "30%",
            backgroundColor: "black",
            borderTopRightRadius: "10px",
            borderTopLeftRadius: "10px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
        }}>
            <h1 style={{fontWeight: "550", color: "#fff", textAlign: "center"}}>{props.title}</h1>
        </div>
        {
            props.information.map((info) => (
                <div key={info.id} style={{
                    width: "100%",
                    // backgroundColor: "black",
                    display: "flex",
                    flexDirection: "row"
                }}>
                    <div style={{
                        width: "50%",
                        height: "100%",
                        display: "flex",
                        // backgroundColor: "red",
                        justifyContent: "flex-start",
                        paddingLeft: "12px"
                    }}>
                        <h2>{info.field}:</h2>
                    </div>
                    <div style={{
                        width: "50%",
                        height: "100%",
                        display: "flex",
                        // backgroundColor: "green"
                        justifyContent: "flex-end",
                        paddingRight: "12px"
                    }}>
                        <h2>
                            {info.field === "Price" 
                                ? <>{info.fieldValue} <DirhamSymbol size={16}/></>
                                : info.fieldValue
                            }
                        </h2>
                    </div>
                </div>
            ))
        }
        <button 
            className='myEditButtonCard'
            style={{
                width: "30px",
                height: "30px",
                backgroundColor: "darkorange",
                position: "absolute",
                right: "50px",
                bottom: "10px",
                borderRadius: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                boxShadow: "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 1px 3px 1px"
            }
            
        }>
            <CIcon style={{width: "15px", color: "#fff"}} icon={icon.cilPenAlt}/>
        </button>
        <button 
            className='myTrashButtonCard'
            style={{
                width: "30px",
                height: "30px",
                backgroundColor: "red",
                position: "absolute",
                right: "10px",
                bottom: "10px",
                borderRadius: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                boxShadow: "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 1px 3px 1px"
            }
            
        }>
            <CIcon style={{width: "15px", color: "#fff"}} icon={icon.cilTrash}/>
        </button>
    </div>
  )
}
