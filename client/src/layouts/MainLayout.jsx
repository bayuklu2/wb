//INI HALAMAN LAYOUT KHUSUS ADMIN
import { Outlet, useNavigate} from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import axios from 'axios'
import { jwtDecode } from 'jwt-decode'
import { useEffect, useState } from 'react'

export const MainLayout = () => {
  const [isAuthChecking, setIsAuthChecking] = useState(true)
  const navigate = useNavigate()

  const refreshToken = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASEURL}/token`,
        {
          withCredentials: true
        }
      )

      const decoded = jwtDecode(response.data.accessToken)
      // console.log(decoded);
      if(decoded.userRole != "admin" && decoded.userRole == "therapist") {
        console.log("Alihkan ke halaman therapist");
      }else if(decoded.userRole != "admin" && decoded.userRole == "driver") {
        console.log("Alihkan ke halaman driver");
      }
      
    } catch (error) {
      console.error(error.response)

      if (error.response?.status === 401) {
        navigate("/login", { replace: true })
      } else {
        console.error("Gagal memeriksa autentikasi")
      }

    } finally {
      setIsAuthChecking(false)
    }
  }

  useEffect(() => {
    refreshToken()
  }, [])

  if (isAuthChecking) {
    return <div style={{zIndex: "99999999999", width: "100%", height: "100vh", backgroundColor: "black", display: "flex", justifyContent: "center", alignItems: "center", fontWeight: "bold", color: "#fff"}}>LOADING...</div>
  } else {
    return (
      <>
        <Navbar />
        <main style={{paddingTop: "100px"}}>
          <Outlet />
        </main>
      </>
    )
  }

}
