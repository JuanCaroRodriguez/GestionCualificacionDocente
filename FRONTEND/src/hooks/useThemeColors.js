import { useState, useEffect } from 'react';
import { gsUrlApi } from "@src/config/ConfigServer";
import { useLayoutContext } from "@src/states";

const useThemeColors = () => {
  const [colors, setColors] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { settings } = useLayoutContext();

  // Colores por defecto
  const defaultColors = {
    sidebar: { light: "#FFE18D", dark: "#FACC45" },
    logoBox: { light: "#FFE18D", dark: "#FACC45" }
  };

  // Función helper para obtener headers con autenticación
  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  };

  // Obtener id_empresa del usuario logueado
  const getIdEmpresa = () => {
    const usuarioActual = JSON.parse(localStorage.getItem("Usuario"));
    return usuarioActual?.id_empresa;
  };

  // Obtener configuraciones de colores desde el backend
  const fetchConfiguraciones = async () => {
    const idEmpresa = getIdEmpresa();
    
    if (!idEmpresa) {
      console.warn('No se encontró id_empresa en el usuario logueado');
      setColors(defaultColors);
      return defaultColors;
    }

    setLoading(true);
    try {
      const response = await fetch(`${gsUrlApi}/empresa/configuraciones/${idEmpresa}`, {
        method: 'GET',
        headers: getAuthHeaders()
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Error al obtener configuraciones');
      }

      const configuraciones = data.configuraciones || defaultColors;
      setColors(configuraciones);
      setError(null);
      return configuraciones;
    } catch (err) {
      const errorMessage = err.message || 'Error al obtener configuraciones';
      setError(errorMessage);
      console.error('Error al obtener configuraciones:', err);
      // Usar colores por defecto en caso de error
      setColors(defaultColors);
      return defaultColors;
    } finally {
      setLoading(false);
    }
  };

  // Obtener color específico con fallback
  const getColor = (section, theme) => {
    if (!colors) return defaultColors[section]?.[theme] || defaultColors.sidebar[theme];
    return colors[section]?.[theme] || defaultColors[section]?.[theme] || defaultColors.sidebar[theme];
  };

  // Cargar configuraciones al montar el componente
  useEffect(() => {
    fetchConfiguraciones();
  }, []);

  // Actualizar colores cuando cambie el tema
  useEffect(() => {
    // Forzar actualización de colores cuando el tema cambia
    if (colors) {
      // Los componentes que usan getColor() se volverán a renderizar
      // con el nuevo tema
    }
  }, [settings.sidenav.theme, colors]);

  // Refrescar configuraciones manualmente
  const refreshColors = () => {
    return fetchConfiguraciones();
  };

  return {
    colors,
    loading,
    error,
    getColor,
    refreshColors,
    defaultColors
  };
};

export default useThemeColors;
