import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Typography,
  Paper,
  Button,
  Divider,
  Grid,
  InputAdornment
} from "@mui/material";
import Cancel from "@mui/icons-material/Cancel";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import PageBreadcrumb from "../../../../components/PageBreadcrumb";
import Swal from "sweetalert2";
import {
  Business as BusinessIcon,
  LocationOn as LocationOnIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Language as LanguageIcon,
  Cloud as CloudIcon,
  Home as HomeIcon,
  Apartment as ApartmentIcon,
  Public as PublicIcon,
  Domain as DomainIcon
} from "@mui/icons-material";

const EmpresaDetails = ({ onCancel, data = {}, onSave }) => {
  const [formData, setFormData] = useState({
    nombre_empresa: data.nombre_empresa || "",
    id_empresa: data.id_empresa || "",
    sede_empresa: data.sede_empresa || "",
    numero_identificacion: data.numero_identificacion || "",
    razon_social: data.razon_social || "",
    pais: data.pais || "",
    ciudad: data.ciudad || "",
    departamento: data.departamento || "",
    direccion: data.direccion || "",
    telefono: data.telefono || "",
    correo_electronico: data.correo_electronico || "",
    url_logo: data.url_logo || "",
    pagina_web: data.pagina_web || "",
    aws_config: data.aws_config || "",
    estado_activo: data.estado_activo !== undefined ? data.estado_activo : true
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    const resultado = await onSave(formData);

    if (resultado?.success) {
      Swal.fire({
        icon: 'success',
        title: data?.id_empresa ? 'Empresa actualizada correctamente' : 'Empresa creada correctamente',
        text: resultado.mensaje,
        confirmButtonText: 'Aceptar'
      }).then(() => {
        onCancel(); // Cierra el formulario y regresa
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: resultado?.error || 'Ocurrió un error al crear la empresa',
      });
    }
  };

  return (
    <Box component="main" sx={{ flexGrow: 1, p: 1 }}>
      <PageBreadcrumb
        title={data?.id_empresa ? "Editar Empresa" : "Crear Empresa"}
        subName="Administración"
      />

      <Paper elevation={2} sx={{ borderRadius: 4, p: 4 }}>
        <Typography variant="h6" fontWeight="bold" mb={3}>
          {data?.id_empresa ? 'ACTUALIZACIÓN DE EMPRESA' : 'REGISTRO DE NUEVA EMPRESA'}
        </Typography>

        <Box display="flex" flexDirection="column" gap={3}>
          {/* Fila 1 - Información básica (2 campos) */}
          <Box
            display="flex"
            flexDirection={{ xs: "column", sm: "row" }}
            gap={3}
          >
            <TextField
              fullWidth
              label="Nombre de la Empresa"
              name="nombre_empresa"
              value={formData.nombre_empresa}
              onChange={handleChange}
              sx={{ flex: 1.2 }}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <BusinessIcon color="action" />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              fullWidth
              label="Razón Social"
              name="razon_social"
              value={formData.razon_social}
              onChange={handleChange}
              sx={{ flex: 0.8 }}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <DomainIcon color="action" />
                  </InputAdornment>
                )
              }}
            />
          </Box>

          {/* Fila 2 - Identificación (2 campos) */}
          <Box
            display="flex"
            flexDirection={{ xs: "column", sm: "row" }}
            gap={3}
          >
            <TextField
              fullWidth
              label="NIT/Identificación"
              name="numero_identificacion"
              value={formData.numero_identificacion}
              onChange={handleChange}
              sx={{ flex: 0.6 }}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <ApartmentIcon color="action" />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              fullWidth
              label="Sede"
              name="sede_empresa"
              value={formData.sede_empresa}
              onChange={handleChange}
              sx={{ flex: 0.4 }}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <HomeIcon color="action" />
                  </InputAdornment>
                )
              }}
            />
          </Box>

          {/* Fila 3 - Contacto (2 campos) */}
          <Box
            display="flex"
            flexDirection={{ xs: "column", sm: "row" }}
            gap={3}
          >
            <TextField
              fullWidth
              label="Teléfono"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              sx={{ flex: 0.5 }}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PhoneIcon color="action" />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              fullWidth
              label="Correo Electrónico"
              name="correo_electronico"
              value={formData.correo_electronico}
              onChange={handleChange}
              type="email"
              sx={{ flex: 0.5 }}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon color="action" />
                  </InputAdornment>
                )
              }}
            />
          </Box>

          {/* Fila 4 - Ubicación (3 campos) */}
          <Box
            display="flex"
            flexDirection={{ xs: "column", sm: "row" }}
            gap={3}
          >
            <TextField
              fullWidth
              label="País"
              name="pais"
              value={formData.pais}
              onChange={handleChange}
              sx={{ flex: 0.3 }}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PublicIcon color="action" />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              fullWidth
              label="Departamento"
              name="departamento"
              value={formData.departamento}
              onChange={handleChange}
              sx={{ flex: 0.35 }}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationOnIcon color="action" />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              fullWidth
              label="Ciudad"
              name="ciudad"
              value={formData.ciudad}
              onChange={handleChange}
              sx={{ flex: 0.35 }}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationOnIcon color="action" />
                  </InputAdornment>
                )
              }}
            />
          </Box>

          {/* Fila 5 - Dirección (1 campo completo) */}
          <Box>
            <TextField
              fullWidth
              label="Dirección"
              name="direccion"
              value={formData.direccion}
              onChange={handleChange}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationOnIcon color="action" />
                  </InputAdornment>
                )
              }}
            />
          </Box>

          {/* Fila 6 - Digital (3 campos) */}
          <Box
            display="flex"
            flexDirection={{ xs: "column", sm: "row" }}
            gap={3}
          >
            <TextField
              fullWidth
              label="Página Web"
              name="pagina_web"
              value={formData.pagina_web}
              onChange={handleChange}
              placeholder="https://www.ejemplo.com"
              sx={{ flex: 0.4 }}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LanguageIcon color="action" />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              fullWidth
              label="URL Logo"
              name="url_logo"
              value={formData.url_logo}
              onChange={handleChange}
              placeholder="https://www.ejemplo.com/logo.png"
              sx={{ flex: 0.3 }}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LanguageIcon color="action" />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              fullWidth
              label="Estado"
              name="estado_activo"
              value={formData.estado_activo ? 'Activa' : 'Inactiva'}
              onChange={(e) => {
                const newValue = e.target.value === 'Activa';
                setFormData(prev => ({ ...prev, estado_activo: newValue }));
              }}
              select
              sx={{ flex: 0.3 }}
              SelectProps={{
                native: true,
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <BusinessIcon color="action" />
                  </InputAdornment>
                )
              }}
              helperText="Las empresas inactivas no permitirán el acceso."
            >
              <option value={true}>Activa</option>
              <option value={false}>Inactiva</option>
            </TextField>
          </Box>

          {/* Fila 7 - Configuración AWS (1 campo completo) */}
          <Box>
            <TextField
              fullWidth
              label="Configuración AWS"
              name="aws_config"
              value={formData.aws_config}
              onChange={handleChange}
              multiline
              rows={3}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CloudIcon color="action" />
                  </InputAdornment>
                )
              }}
            />
          </Box>
        </Box>

        <Divider sx={{ my: 4 }} />

        <Box display="flex" justifyContent="center" gap={2} flexDirection={{ xs: "column", sm: "row" }}>
          <Button variant="contained" color="error" startIcon={<Cancel />} onClick={onCancel}>
            Cancelar
          </Button>
          <Button
            variant="contained"
            color="success"
            startIcon={<DoneAllIcon />}
            onClick={handleSubmit}
          >
            {data?.id_empresa ? 'Actualizar Empresa' : 'Crear Empresa'}
          </Button>

        </Box>
      </Paper>
    </Box>
  )
};

export default EmpresaDetails;