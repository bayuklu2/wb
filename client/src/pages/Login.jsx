import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'

export const Login = () => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isAuthChecking, setIsAuthChecking] = useState(true)
  
  const navigate = useNavigate()

  useEffect(() => {
    refreshToken()
  }, [])

  const refreshToken = async() => {
        try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASEURL}/token`,
        {
          withCredentials: true
        }
      )

      const decoded = jwtDecode(response.data.accessToken)
      if(decoded.userRole == "admin") {
        navigate("/", {replace: true})
      } else if(decoded.userRole == "therapist") {
        console.log("Ke Halaman Therapist");
      } else if(decoded.userRole == "driver") {
        console.log("Ke halaman Driver");
      }

    } catch (error) {
      // console.error(error)

      if (error.response?.status === 401) {
        navigate("/login", { replace: true })
      } else {
        console.error("Gagal memeriksa autentikasi")
      }

    } finally {
      setIsAuthChecking(false)
    }
  }

  const login = async(e) => {
    e.preventDefault()

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASEURL}/login`,
        {
          usernameReq: username,
          passwordReq: password
        }
      )

      if(response.status == 200 && response.data.userRole == "admin") {
        navigate("/", {replace: true})
      } else if (response.status == 200 && response.data.userRole == "therapist") {
        console.log("Alihkan ke halaman therapist");
      } else if (response.status == 200 && response.data.userRole == "driver") {
        console.log("Alihkan ke halaman driver")
      }
    } catch (error) {
      console.log(error)
    }
  }

  const loginStyles = {
    loginContainer: {
      width: "100%",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    },
    formContainer: {
      width: "350px",
      height: "450px",
      borderRadius: "20px",
      backgroundColor: "#fff",
      boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center"
    },
    loginHeadline: {
      width: "100%",
      height: "20%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
      // backgroundColor: "black"
    },
    formLogin: {
      width: "100%",
      height: "80%",
      // backgroundColor: "green"
    },
  }

  if(isAuthChecking) {
    return <div style={{zIndex: "99999999999", width: "100%", height: "100vh", backgroundColor: "black", display: "flex", justifyContent: "center", alignItems: "center", fontWeight: "bold", color: "#fff"}}>LOADING...</div>
  } else {
    return (
      <div
        style={loginStyles.loginContainer}
      >
        <div
          style={loginStyles.formContainer}
        >
          <div
            style={loginStyles.loginHeadline}
          >
            <h1 style={{fontSize: "30px", color: "black", fontWeight: "500"}}>LOGIN</h1>
          </div>
          <div
            style={loginStyles.formLogin}
          >
            <form action="" onSubmit={login} style={{width: "100%", display:"flex", flexDirection: "column", justifyContent: "center", padding: "50px"}}>
              <div style={{display: "flex", flexDirection: "column"}}>
                <label htmlFor="">Username</label>
                <input style={{border: "2px solid black", borderRadius: "10px", padding: "5px"}} type="text" onChange={(e) => setUsername(e.target.value)}/>
              </div>
              <div style={{display: "flex", flexDirection: "column"}}>
                <label htmlFor="">Password</label>
                <input style={{border: "2px solid black", borderRadius: "10px", padding: "5px"}} type="password" onChange={(e) => setPassword(e.target.value)}/>
              </div>
              <div style={{display: "flex", flexDirection: "column"}}>
                <button
                  type='submit'
                  style={{backgroundColor: "black", marginTop: "10px", color: "#fff", borderRadius: "10px", height: "40px"}}
                  >
                    LOGIN
                </button>
              </div>
            </form>
          </div>
  
        </div>
      </div>
    )
  }
}
