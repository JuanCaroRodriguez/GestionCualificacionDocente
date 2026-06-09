import { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Menu,
  MenuItem} from '@mui/material';
import {
  Add as AddIcon,
  FilterList as FilterListIcon
} from '@mui/icons-material';

import EmpresaTable from './components/empresaTable.jsx';
import EmpresaDetails from './components/empresaDetails.jsx';
import useEmpresas from './hooks/useEmpresas.js';
import PageBreadcrumb from '../../../components/PageBreadcrumb';

const EmpresasPage = () => {
  const {
    empresas,
    loading,
    error,
    listarEmpresas,
    insertarEmpresa,
    actualizarEmpresa,
    eliminarEmpresa,
    buscarEmpresaPorId,
    limpiarError
  } = useEmpresas();

  // Estados locales
  const [empresaEditando, setEmpresaEditando] = useState(null);
  const [vistaActual, setVistaActual] = useState('tabla'); // 'tabla' | 'detalles'
  const [detailsMode, setDetailsMode] = useState('vista');
  const [anchorEl, setAnchorEl] = useState(null);

  // Estados de filtros y paginación
  const [filtros, setFiltros] = useState({
    busqueda: '',
    ciudad: '',
    departamento: '',
    page: 1,
    limit: 10
  });

  // Filtrar empresas
  const empresasFiltradas = empresas.filter(empresa => {
    const busquedaLower = (filtros.busqueda || '').toLowerCase();
    const ciudadLower = (filtros.ciudad || '').toLowerCase();
    const departamentoLower = (filtros.departamento || '').toLowerCase();
    
    return (
      (!busquedaLower || 
        empresa.nombre_empresa?.toLowerCase().includes(busquedaLower) ||
        empresa.razon_social?.toLowerCase().includes(busquedaLower) ||
        empresa.numero_identificacion?.toLowerCase().includes(busquedaLower)) &&
      (!ciudadLower || empresa.ciudad?.toLowerCase().includes(ciudadLower)) &&
      (!departamentoLower || empresa.departamento?.toLowerCase().includes(departamentoLower))
    );
  });

  // Paginar resultados
  const empresasPaginadas = empresasFiltradas.slice(
    (filtros.page - 1) * filtros.limit,
    filtros.page * filtros.limit
  );

  // Calcular paginación
  const totalItems = empresasFiltradas.length;
  const totalPages = Math.ceil(totalItems / filtros.limit);
  const itemsMostrados = Math.min(filtros.limit * filtros.page, totalItems);

  // Handlers
  const handleEditarEmpresa = (empresa) => {
    setEmpresaEditando(empresa);
    setVistaActual('detalles');
  };

  const handleEliminarEmpresa = async (id, nombreEmpresa) => {
    try {
      await eliminarEmpresa(id, nombreEmpresa);
    } catch (error) {
      console.error('Error al eliminar empresa:', error);
    }
  };

  const handleNuevaEmpresa = () => {
    setEmpresaEditando({});
    setVistaActual('detalles');
  };

  const handleGuardarEmpresa = async (empresaData) => {
    try {
      let resultado;
      if (empresaData.id_empresa) {
        // Actualizar empresa existente
        resultado = await actualizarEmpresa(empresaData.id_empresa, empresaData);
      } else {
        // Crear nueva empresa
        resultado = await insertarEmpresa(empresaData);
      }
      
      // Retornar resultado para el Swal
      return { success: true, mensaje: resultado?.message || 'Operación completada exitosamente' };
    } catch (error) {
      console.error('Error al guardar empresa:', error);
      return { success: false, error: error.message || 'Ocurrió un error al guardar la empresa' };
    }
  };

  const handleVolver = () => {
    setVistaActual('tabla');
    setEmpresaEditando(null);
  };

  const handleFiltroChange = (nuevosFiltros) => {
    setFiltros({
      ...filtros,
      ...nuevosFiltros
    });
  };

  
  const handleOpenMenu = (e) => setAnchorEl(e.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);

  return (
    <Box component="main" sx={{ flexGrow: 1 }}>
      {vistaActual === 'tabla' ? (
        <>
          <PageBreadcrumb title="Gestión de Empresas" subName="App" />
          
          <Paper elevation={2} sx={{ borderRadius: 4, p: 4 }}>
            {/* Barra de búsqueda y acciones */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} md={6}>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display="flex" justifyContent="flex-end">
                  <TextField
                    size="small"
                    label="Buscar empresa"
                    placeholder="Nombre, NIT o razón social..."
                    value={filtros.busqueda}
                    onChange={(e) => handleFiltroChange({ busqueda: e.target.value })}
                    InputProps={{
                      startAdornment: <FilterListIcon sx={{ mr: 1, color: 'action.active', fontSize: 20 }} />
                    }}
                    sx={{ minWidth: 300, mr: 2 }}
                  />
                  <Button
                    variant="contained"
                    color="success"
                    size="small"
                    startIcon={<AddIcon />}
                    onClick={handleNuevaEmpresa}
                  >
                    Agregar Empresa
                  </Button>
                </Box>
              </Grid>
            </Grid>

            {/* Tabla de empresas */}
            <EmpresaTable
              empresas={empresasPaginadas}
              loading={loading}
              filtros={filtros}
              onFiltroChange={handleFiltroChange}
              onEditarEmpresa={handleEditarEmpresa}
              onEliminarEmpresa={handleEliminarEmpresa}
              totalEmpresas={totalItems}
            />
          </Paper>
        </>
      ) : (
        <EmpresaDetails
          data={empresaEditando || {}}
          onCancel={handleVolver}
          onSave={handleGuardarEmpresa}
        />
      )}
    </Box>
  );
};

export default EmpresasPage;