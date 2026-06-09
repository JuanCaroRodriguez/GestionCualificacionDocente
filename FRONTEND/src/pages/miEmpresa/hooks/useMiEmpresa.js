import { useState, useEffect } from 'react';
import { gsUrlApi } from "@src/config/ConfigServer";
import Swal from 'sweetalert2';

const useMiEmpresa = () => {
  const [empresa, setEmpresa] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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

  // Buscar empresa del usuario logueado usando id_empresa del localStorage
  const buscarMiEmpresa = async () => {
    const idEmpresa = getIdEmpresa();
    
    if (!idEmpresa) {
      const errorMessage = 'No se encontró id_empresa en el usuario logueado';
      setError(errorMessage);
      throw new Error(errorMessage);
    }

    setLoading(true);
    try {
      const response = await fetch(`${gsUrlApi}/empresa/buscar/${idEmpresa}`, {
        method: 'GET',
        headers: getAuthHeaders()
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error?.message || 'Error al buscar empresa');
      }

      // Acceder a los datos de la empresa desde response.data
      const empresaData = data.data || data;
      setEmpresa(empresaData);
      setError(null);
      return empresaData;
    } catch (err) {
      const errorMessage = err.message || 'Error al buscar empresa';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Actualizar empresa del usuario logueado usando id_empresa del localStorage
  const actualizarMiEmpresa = async (datosEmpresa) => {
    const idEmpresa = getIdEmpresa();
    
    if (!idEmpresa) {
      const errorMessage = 'No se encontró id_empresa en el usuario logueado';
      setError(errorMessage);
      throw new Error(errorMessage);
    }

    setLoading(true);
    try {
      const response = await fetch(`${gsUrlApi}/empresa/actualizar/${idEmpresa}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(datosEmpresa)
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error?.message || 'Error al actualizar empresa');
      }

      // Actualizar el estado local con los datos actualizados
      const empresaActualizada = data.data || data;
      setEmpresa(empresaActualizada);
      setError(null);
      
      // Mostrar notificación de éxito
      Swal.fire({
        icon: 'success',
        title: 'Empresa actualizada',
        text: 'Los datos de la empresa se han actualizado correctamente',
        confirmButtonColor: '#3085d6',
      });

      return data;
    } catch (err) {
      const errorMessage = err.message || 'Error al actualizar empresa';
      setError(errorMessage);
      
      // Mostrar notificación de error
      Swal.fire({
        icon: 'error',
        title: 'Error al actualizar',
        text: errorMessage,
        confirmButtonColor: '#d33',
      });
      
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Cargar automáticamente la empresa al montar el hook
  useEffect(() => {
    buscarMiEmpresa();
  }, []);

  return {
    empresa,
    loading,
    error,
    buscarMiEmpresa,
    actualizarMiEmpresa,
    getIdEmpresa
  };
};

export default useMiEmpresa;