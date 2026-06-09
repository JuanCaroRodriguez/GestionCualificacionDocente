import { Link } from "react-router-dom";
import logo from "../../assets/images/udc.png";
import logoDark from "../../assets/images/UnicartagenaLogo.png";
import { useLayoutContext } from "@src/states";
import { styled } from "@mui/system";
import { useState, useEffect } from "react";
import useThemeColors from "@src/hooks/useThemeColors";
const LogoBox = ({
  defaultTheme,
  backgroundColor
}) => {
  const {
    settings
  } = useLayoutContext();
  const {
    sidenav: {
      theme
    }
  } = settings;
  const currentTheme = theme;
  const { getColor } = useThemeColors();

  // Estado para el logo dinámico
  const [dynamicLogo, setDynamicLogo] = useState(null);

  // Obtener logo del usuario logueado
  useEffect(() => {
    try {
      const usuario = JSON.parse(localStorage.getItem("Usuario"));
      if (usuario && usuario.url_logo) {
        setDynamicLogo(usuario.url_logo);
      } else {
        setDynamicLogo(null);
      }
    } catch (error) {
      console.error("Error al obtener logo del usuario:", error);
      setDynamicLogo(null);
    }
  }, []); // Se ejecuta solo al montar el componente
  
  return <div 
    style={{
      backgroundColor: backgroundColor ? getColor('logoBox', currentTheme) : "transparent",
      height: "70px",
      position: "sticky",
      top: 20,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 2
    }}
  >
      <Link to="/inicio" style={{
      justifyContent: "center",
      display: "flex"
    }}>
        <img 
          src={dynamicLogo || ((defaultTheme ?? theme) == "light" ? logo : logo)} 
          height={82} 
          width={180} 
          onError={(e) => {
            // Si el logo dinámico falla al cargar, usar el logo por defecto
            e.target.src = (defaultTheme ?? theme) == "light" ? logo : logo;
          }}
          style={{ objectFit: 'contain' }}
        />
      </Link>
    </div>;
};
export default LogoBox;