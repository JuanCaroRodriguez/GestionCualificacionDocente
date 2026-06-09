import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  IconButton,
  Typography,
  Tooltip,
  Chip,
  Box
} from '@mui/material';
import {
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  LocationOn as LocationIcon,
  Phone as PhoneIcon,
  Email as EmailIcon
} from '@mui/icons-material';

const EmpresaTable = ({ 
  empresas = [], 
  loading, 
  filtros,
  onFiltroChange,
  onEditarEmpresa,
  onEliminarEmpresa,
  totalEmpresas
}) => {
  const handleEliminar = (empresa) => {
    onEliminarEmpresa(empresa.id_empresa, empresa.nombre_empresa);
  };

  const handleChangePage = (event, newPage) => {
    onFiltroChange({ page: newPage + 1 });
  };

  const handleChangeRowsPerPage = (event) => {
    const newLimit = parseInt(event.target.value, 10);
    onFiltroChange({ limit: newLimit, page: 1 });
  };

  return (
    <Card>
      <CardContent>
        {/* Tabla */}
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Empresa</TableCell>
                <TableCell>Información de Contacto</TableCell>
                <TableCell>Ubicación</TableCell>
                <TableCell>Sede</TableCell>
                <TableCell>NIT/Identificación</TableCell>
                <TableCell>Página Web</TableCell>
                <TableCell align="center">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    Cargando...
                  </TableCell>
                </TableRow>
              ) : empresas.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No se encontraron empresas con los filtros aplicados
                  </TableCell>
                </TableRow>
              ) : (
                empresas.map((empresa) => (
                  <TableRow key={empresa.id_empresa}>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" fontWeight="bold">
                          {empresa.nombre_empresa || 'Sin nombre'}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {empresa.razon_social || 'Sin razón social'}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Box display="flex" alignItems="center" gap={0.5} mb={0.5}>
                          <PhoneIcon fontSize="small" color="action" />
                          <Typography variant="body2">
                            {empresa.telefono || 'Sin teléfono'}
                          </Typography>
                        </Box>
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <EmailIcon fontSize="small" color="action" />
                          <Typography variant="body2">
                            {empresa.correo_electronico || 'Sin correo'}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Box display="flex" alignItems="center" gap={0.5} mb={0.5}>
                          <LocationIcon fontSize="small" color="action" />
                          <Typography variant="body2">
                            {empresa.ciudad || 'Sin ciudad'}
                          </Typography>
                        </Box>
                        <Typography variant="caption" color="textSecondary">
                          {empresa.departamento || 'Sin departamento'}
                        </Typography>
                        <Typography variant="caption" color="textSecondary" display="block">
                          {empresa.pais || 'Sin país'}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {empresa.sede_empresa || 'Sin sede'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={empresa.numero_identificacion || 'Sin NIT'} 
                        variant="outlined"
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {empresa.pagina_web ? (
                        <Typography 
                          variant="body2" 
                          color="primary"
                          component="a"
                          href={empresa.pagina_web}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{ textDecoration: 'none' }}
                        >
                          {empresa.pagina_web}
                        </Typography>
                      ) : (
                        <Typography variant="body2" color="textSecondary">
                          Sin página web
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell align="center">
                      <Box display="flex" gap={0.5} justifyContent="center">
                        <Tooltip title="Editar empresa">
                          <IconButton 
                            color="primary" 
                            size="small"
                            onClick={() => onEditarEmpresa(empresa)}
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Eliminar empresa">
                          <IconButton 
                            color="error" 
                            size="small"
                            onClick={() => handleEliminar(empresa)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Paginación */}
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={totalEmpresas}
          rowsPerPage={filtros.limit}
          page={filtros.page - 1}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Filas por página:"
          labelDisplayedRows={({ from, to, count }) => 
            `${from}-${to} de ${count !== -1 ? count : `más de ${to}`}` 
          }
        />
      </CardContent>
    </Card>
  );
};

export default EmpresaTable;