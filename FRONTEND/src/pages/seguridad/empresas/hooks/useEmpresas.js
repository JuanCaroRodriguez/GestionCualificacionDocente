import { useState, useEffect } from 'react';
import { gsUrlApi } from "@src/config/ConfigServer";
import Swal from 'sweetalert2';

const useEmpresas = () => {
  const [empresas, setEmpresas] = useState([]);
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

  // Listar todas las empresas
  const listarEmpresas = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${gsUrlApi}/empresa/listar`, {
        method: 'GET',
        headers: getAuthHeaders()
      });
      const data = await response.json();
      setEmpresas(data.data || []);
      setError(null);
      return data;
    } catch (err) {
      const errorMessage = err.failure_message || 'Error al listar empresas';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Insertar nueva empresa
  const insertarEmpresa = async (empresaData) => {
    setLoading(true);
    try {
      const response = await fetch(`${gsUrlApi}/empresa/insertar`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(empresaData)
      });
      const data = await response.json();
      await listarEmpresas(); // Refrescar lista
      setError(null);
      return data;
    } catch (err) {
      const errorMessage = err.failure_message || 'Error al insertar empresa';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Actualizar empresa existente
  const actualizarEmpresa = async (id, empresaData) => {
    setLoading(true);
    try {
      const response = await fetch(`${gsUrlApi}/empresa/actualizar/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(empresaData)
      });
      const data = await response.json();
      await listarEmpresas(); // Refrescar lista
      setError(null);
      return data;
    } catch (err) {
      const errorMessage = err.failure_message || 'Error al actualizar empresa';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Eliminar empresa
  const eliminarEmpresa = async (id, nombreEmpresa) => {
    // Mostrar confirmación con Swal
    const result = await Swal.fire({
      title: '¿Está seguro?',
      text: `¿Desea eliminar la empresa "${nombreEmpresa}"? Esta acción no se puede deshacer.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    });

    if (!result.isConfirmed) {
      return; // Usuario canceló la eliminación
    }

    setLoading(true);
    try {
      const response = await fetch(`${gsUrlApi}/empresa/eliminar/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      const data = await response.json();
      
      if (response.ok) {
        // Mostrar éxito
        await Swal.fire({
          icon: 'success',
          title: 'Eliminada',
          text: `La empresa "${nombreEmpresa}" ha sido eliminada correctamente.`,
          timer: 2000,
          showConfirmButton: false
        });
        
        await listarEmpresas(); // Refrescar lista
        setError(null);
        return data;
      } else {
        throw new Error(data.failure_message || data.message || 'Error al eliminar la empresa');
      }
    } catch (err) {
      const errorMessage = err.failure_message || err.message || 'Error al eliminar empresa';
      setError(errorMessage);
      
      // Mostrar error
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: errorMessage,
      });
      
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Buscar empresa por ID
  const buscarEmpresaPorId = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`${gsUrlApi}/empresa/buscar/${id}`, {
        method: 'GET',
        headers: getAuthHeaders()
      });
      const data = await response.json();
      setError(null);
      return data;
    } catch (err) {
      const errorMessage = err.failure_message || 'Error al buscar empresa';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Limpiar errores
  const limpiarError = () => {
    setError(null);
  };

  // Cargar empresas al montar el componente
  useEffect(() => {
    listarEmpresas();
  }, []);

  return {
    // Estado
    empresas,
    loading,
    error,
    
    // Métodos CRUD
    listarEmpresas,
    insertarEmpresa,
    actualizarEmpresa,
    eliminarEmpresa,
    buscarEmpresaPorId,
    
    // Utilidades
    limpiarError
  };
};

export default useEmpresas;