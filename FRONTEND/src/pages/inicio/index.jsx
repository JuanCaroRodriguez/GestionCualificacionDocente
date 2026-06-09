import { Grid } from "@mui/material";
import { useState, useEffect } from "react";
import logo from "@src/assets/images/UnicartagenaLogo.png";

const Inicio = () => {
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
  }, []);

  return (
    <Grid
      container
      justifyContent="center"
      alignItems="center"
      style={{ minHeight: "100vh", padding: "1rem" }}
    >
      <Grid item xs={12} sm={6} mt={10} md={9} lg={6} textAlign="center">
        <img
          src={dynamicLogo || logo}
          alt="Logo"
          onError={(e) => {
            // Si el logo dinámico falla al cargar, usar el logo por defecto
            e.target.src = logo;
          }}
          style={{
            width: "100%",
            maxWidth: "1000px",
            height: "auto",
            objectFit: "contain",
          }}
        />
      </Grid>
    </Grid>
  );
};

export default Inicio;
