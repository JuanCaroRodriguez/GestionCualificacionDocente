import React, { useState } from 'react';
import {
    Box,
    Paper,
    TextField,
    Button,
    Avatar,
    Divider,
    InputAdornment,
    Grid,
    Typography,
    IconButton
} from '@mui/material';
import {
    Business,
    LocationOn,
    Phone,
    Email,
    Language,
    Public,
    Apartment,
    Home,
    Cloud,
    Domain,
    Edit,
    Cancel,
    DoneAll
} from '@mui/icons-material';
import useMiEmpresa from '../hooks/useMiEmpresa';
import Swal from 'sweetalert2';

const MiEmpresaDetails = () => {
    const { empresa, loading, error, actualizarMiEmpresa } = useMiEmpresa();
    const [editing, setEditing] = useState(false);
    
    // Estado para los datos editados de la empresa
    const [empresaEditada, setEmpresaEditada] = useState({
        nombre_empresa: '',
        sede_empresa: '',
        numero_identificacion: '',
        razon_social: '',
        pais: '',
        ciudad: '',
        departamento: '',
        direccion: '',
        telefono: '',
        correo_electronico: '',
        pagina_web: '',
        url_logo: '',
        aws_config: '',
        colores_empresa: ''
    });

    // Estado para los colores individuales
    const [coloresVisuales, setColoresVisuales] = useState({
        sidebar_light: '#FFE18D',
        sidebar_dark: '#FACC45',
        logoBox_light: '#FFE18D',
        logoBox_dark: '#FACC45'
    });

    // Sincronizar datos cuando se carga la empresa
    React.useEffect(() => {
        if (empresa) {
            setEmpresaEditada({
                nombre_empresa: empresa.nombre_empresa || '',
                sede_empresa: empresa.sede_empresa || '',
                numero_identificacion: empresa.numero_identificacion || '',
                razon_social: empresa.razon_social || '',
                pais: empresa.pais || '',
                ciudad: empresa.ciudad || '',
                departamento: empresa.departamento || '',
                direccion: empresa.direccion || '',
                telefono: empresa.telefono || '',
                correo_electronico: empresa.correo_electronico || '',
                pagina_web: empresa.pagina_web || '',
                url_logo: empresa.url_logo || '',
                aws_config: empresa.aws_config || '',
                colores_empresa: empresa.colores_empresa ? JSON.stringify(empresa.colores_empresa, null, 2) : ''
            });

            // Sincronizar colores visuales si existen
            if (empresa.colores_empresa) {
                setColoresVisuales({
                    sidebar_light: empresa.colores_empresa.sidebar?.light || '#FFE18D',
                    sidebar_dark: empresa.colores_empresa.sidebar?.dark || '#FACC45',
                    logoBox_light: empresa.colores_empresa.logoBox?.light || '#FFE18D',
                    logoBox_dark: empresa.colores_empresa.logoBox?.dark || '#FACC45'
                });
            }
        }
    }, [empresa]);

    // Manejar cambios en colores visuales
    const handleColorChange = (colorKey, value) => {
        const nuevosColores = {
            ...coloresVisuales,
            [colorKey]: value
        };
        setColoresVisuales(nuevosColores);
        
        // Construir JSON automáticamente
        const coloresJSON = {
            sidebar: {
                light: nuevosColores.sidebar_light,
                dark: nuevosColores.sidebar_dark
            },
            logoBox: {
                light: nuevosColores.logoBox_light,
                dark: nuevosColores.logoBox_dark
            }
        };
        
        setEmpresaEditada(prev => ({
            ...prev,
            colores_empresa: JSON.stringify(coloresJSON, null, 2)
        }));
    };

    // Detectar si hay cambios
    const seHaEditado = editing && JSON.stringify(empresaEditada) !== JSON.stringify({
        nombre_empresa: empresa?.nombre_empresa || '',
        sede_empresa: empresa?.sede_empresa || '',
        numero_identificacion: empresa?.numero_identificacion || '',
        razon_social: empresa?.razon_social || '',
        pais: empresa?.pais || '',
        ciudad: empresa?.ciudad || '',
        departamento: empresa?.departamento || '',
        direccion: empresa?.direccion || '',
        telefono: empresa?.telefono || '',
        correo_electronico: empresa?.correo_electronico || '',
        pagina_web: empresa?.pagina_web || '',
        url_logo: empresa?.url_logo || '',
        aws_config: empresa?.aws_config || '',
        colores_empresa: empresa?.colores_empresa ? JSON.stringify(empresa.colores_empresa, null, 2) : ''
    });

    const handleGuardarCambios = async () => {
        // Validaciones básicas
        if (!empresaEditada.nombre_empresa.trim()) {
            Swal.fire({
                icon: 'warning',
                title: 'Campo requerido',
                text: 'El nombre de la empresa no puede estar vacío.',
                confirmButtonColor: '#d33',
            });
            return;
        }

        if (!empresaEditada.numero_identificacion.trim()) {
            Swal.fire({
                icon: 'warning',
                title: 'Campo requerido',
                text: 'El número de identificación no puede estar vacío.',
                confirmButtonColor: '#d33',
            });
            return;
        }

        // Validar JSON de colores si está presente
        let coloresParsed = null;
        if (empresaEditada.colores_empresa.trim()) {
            try {
                coloresParsed = JSON.parse(empresaEditada.colores_empresa);
            } catch (error) {
                Swal.fire({
                    icon: 'warning',
                    title: 'JSON inválido',
                    text: 'El formato de colores es inválido. Use formato JSON válido.',
                    confirmButtonColor: '#d33',
                });
                return;
            }
        }

        // Preparar datos para enviar
        const datosAEnviar = {
            ...empresaEditada,
            colores_empresa: coloresParsed || null
        };

        try {
            await actualizarMiEmpresa(datosAEnviar);
            setEditing(false);
        } catch (error) {
            // El error ya se maneja en el hook con Swal
        }
    };

    const handleCancelarEdicion = () => {
        if (empresa) {
            setEmpresaEditada({
                nombre_empresa: empresa.nombre_empresa || '',
                sede_empresa: empresa.sede_empresa || '',
                numero_identificacion: empresa.numero_identificacion || '',
                razon_social: empresa.razon_social || '',
                pais: empresa.pais || '',
                ciudad: empresa.ciudad || '',
                departamento: empresa.departamento || '',
                direccion: empresa.direccion || '',
                telefono: empresa.telefono || '',
                correo_electronico: empresa.correo_electronico || '',
                pagina_web: empresa.pagina_web || '',
                url_logo: empresa.url_logo || '',
                aws_config: empresa.aws_config || '',
                colores_empresa: empresa.colores_empresa ? JSON.stringify(empresa.colores_empresa, null, 2) : ''
            });
        }
        setEditing(false);
    };

    if (loading && !empresa) {
        return (
            <Paper elevation={2} sx={{ borderRadius: 4, p: 4, minHeight: "50vh" }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: "400px" }}>
                    Cargando datos de la empresa...
                </Box>
            </Paper>
        );
    }

    if (error && !empresa) {
        return (
            <Paper elevation={2} sx={{ borderRadius: 4, p: 4, minHeight: "50vh" }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: "400px" }}>
                    Error: {error}
                </Box>
            </Paper>
        );
    }

    return (
        <Paper elevation={2} sx={{ borderRadius: 4, p: 4, minHeight: "50vh" }}>
                {/* INFORMACIÓN BÁSICA */}
                <Divider sx={{ mb: 3, fontWeight: 'bold' }}>
                    INFORMACIÓN BÁSICA
                </Divider>

                <Box sx={{
                    display: 'grid',
                    gap: 3,
                    gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                    mb: 4
                }}>
                    <TextField
                        label="Nombre de la Empresa"
                        fullWidth
                        disabled={!editing}
                        value={empresaEditada.nombre_empresa}
                        onChange={e => setEmpresaEditada({ ...empresaEditada, nombre_empresa: e.target.value })}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Business />
                                </InputAdornment>
                            )
                        }}
                    />
                    <TextField
                        label="Razón Social"
                        fullWidth
                        disabled={!editing}
                        value={empresaEditada.razon_social}
                        onChange={e => setEmpresaEditada({ ...empresaEditada, razon_social: e.target.value })}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Domain />
                                </InputAdornment>
                            )
                        }}
                    />
                </Box>

                {/* IDENTIFICACIÓN */}
                <Divider sx={{ mb: 3, fontWeight: 'bold' }}>
                    IDENTIFICACIÓN
                </Divider>

                <Box sx={{
                    display: 'grid',
                    gap: 3,
                    gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                    mb: 4
                }}>
                    <TextField
                        label="NIT / Identificación"
                        fullWidth
                        disabled={!editing}
                        value={empresaEditada.numero_identificacion}
                        onChange={e => setEmpresaEditada({ ...empresaEditada, numero_identificacion: e.target.value })}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Apartment />
                                </InputAdornment>
                            )
                        }}
                    />
                    <TextField
                        label="Sede"
                        fullWidth
                        disabled={!editing}
                        value={empresaEditada.sede_empresa}
                        onChange={e => setEmpresaEditada({ ...empresaEditada, sede_empresa: e.target.value })}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Home />
                                </InputAdornment>
                            )
                        }}
                    />
                </Box>

                {/* CONTACTO */}
                <Divider sx={{ mb: 3, fontWeight: 'bold' }}>
                    CONTACTO
                </Divider>

                <Box sx={{
                    display: 'grid',
                    gap: 3,
                    gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                    mb: 4
                }}>
                    <TextField
                        label="Teléfono"
                        fullWidth
                        disabled={!editing}
                        value={empresaEditada.telefono}
                        onChange={e => setEmpresaEditada({ ...empresaEditada, telefono: e.target.value })}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Phone />
                                </InputAdornment>
                            )
                        }}
                    />
                    <TextField
                        label="Correo Electrónico"
                        fullWidth
                        disabled={!editing}
                        value={empresaEditada.correo_electronico}
                        onChange={e => setEmpresaEditada({ ...empresaEditada, correo_electronico: e.target.value })}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Email />
                                </InputAdornment>
                            )
                        }}
                    />
                </Box>

                {/* UBICACIÓN */}
                <Divider sx={{ mb: 3, fontWeight: 'bold' }}>
                    UBICACIÓN
                </Divider>

                <Box sx={{
                    display: 'grid',
                    gap: 3,
                    gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
                    mb: 4
                }}>
                    <TextField
                        label="País"
                        fullWidth
                        disabled={!editing}
                        value={empresaEditada.pais}
                        onChange={e => setEmpresaEditada({ ...empresaEditada, pais: e.target.value })}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Public />
                                </InputAdornment>
                            )
                        }}
                        sx={{ flex: 0.3 }}
                    />
                    <TextField
                        label="Departamento"
                        fullWidth
                        disabled={!editing}
                        value={empresaEditada.departamento}
                        onChange={e => setEmpresaEditada({ ...empresaEditada, departamento: e.target.value })}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <LocationOn />
                                </InputAdornment>
                            )
                        }}
                        sx={{ flex: 0.35 }}
                    />
                    <TextField
                        label="Ciudad"
                        fullWidth
                        disabled={!editing}
                        value={empresaEditada.ciudad}
                        onChange={e => setEmpresaEditada({ ...empresaEditada, ciudad: e.target.value })}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <LocationOn />
                                </InputAdornment>
                            )
                        }}
                        sx={{ flex: 0.35 }}
                    />
                </Box>

                {/* DIRECCIÓN */}
                <Box sx={{ mb: 4 }}>
                    <TextField
                        label="Dirección"
                        fullWidth
                        disabled={!editing}
                        value={empresaEditada.direccion}
                        onChange={e => setEmpresaEditada({ ...empresaEditada, direccion: e.target.value })}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <LocationOn />
                                </InputAdornment>
                            )
                        }}
                    />
                </Box>

                {/* DIGITAL */}
                <Divider sx={{ mb: 3, fontWeight: 'bold' }}>
                    INFORMACIÓN DIGITAL
                </Divider>

                <Box sx={{
                    display: 'grid',
                    gap: 3,
                    gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                    mb: 4
                }}>
                    <TextField
                        label="Página Web"
                        fullWidth
                        disabled={!editing}
                        value={empresaEditada.pagina_web}
                        onChange={e => setEmpresaEditada({ ...empresaEditada, pagina_web: e.target.value })}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Language />
                                </InputAdornment>
                            )
                        }}
                    />
                    <TextField
                        label="URL Logo"
                        fullWidth
                        disabled={!editing}
                        value={empresaEditada.url_logo}
                        onChange={e => setEmpresaEditada({ ...empresaEditada, url_logo: e.target.value })}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Language />
                                </InputAdornment>
                            )
                        }}
                    />
                </Box>

                {/* CONFIGURACIÓN */}
                <Divider sx={{ mb: 3, fontWeight: 'bold' }}>
                    CONFIGURACIÓN
                </Divider>

                <Box sx={{ mb: 4 }}>
                    <TextField
                        label="Configuración AWS"
                        fullWidth
                        disabled={!editing}
                        value={empresaEditada.aws_config}
                        onChange={e => setEmpresaEditada({ ...empresaEditada, aws_config: e.target.value })}
                        multiline
                        rows={3}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Cloud />
                                </InputAdornment>
                            )
                        }}
                    />
                </Box>

                {/* COLORES DE LA EMPRESA */}
                <Divider sx={{ mb: 3, fontWeight: 'bold' }}>
                    COLORES DE LA EMPRESA
                </Divider>

                <Box sx={{ mb: 4 }}>
                    <Typography variant="h6" sx={{ mb: 3, color: 'text.secondary' }}>
                        Sidebar
                    </Typography>
                    
                    <Box sx={{
                        display: 'grid',
                        gap: 3,
                        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                        mb: 4
                    }}>
                        <Box>
                            <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>
                                Tema Claro
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <input
                                    type="color"
                                    value={coloresVisuales.sidebar_light}
                                    onChange={(e) => handleColorChange('sidebar_light', e.target.value)}
                                    disabled={!editing}
                                    style={{
                                        width: 50,
                                        height: 50,
                                        border: 'none',
                                        borderRadius: '8px',
                                        cursor: editing ? 'pointer' : 'not-allowed',
                                        opacity: editing ? 1 : 0.5
                                    }}
                                />
                                <TextField
                                    size="small"
                                    label="Color Sidebar Claro"
                                    disabled={!editing}
                                    value={coloresVisuales.sidebar_light}
                                    onChange={(e) => handleColorChange('sidebar_light', e.target.value)}
                                    sx={{ flex: 1 }}
                                />
                            </Box>
                        </Box>
                        
                        <Box>
                            <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>
                                Tema Oscuro
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <input
                                    type="color"
                                    value={coloresVisuales.sidebar_dark}
                                    onChange={(e) => handleColorChange('sidebar_dark', e.target.value)}
                                    disabled={!editing}
                                    style={{
                                        width: 50,
                                        height: 50,
                                        border: 'none',
                                        borderRadius: '8px',
                                        cursor: editing ? 'pointer' : 'not-allowed',
                                        opacity: editing ? 1 : 0.5
                                    }}
                                />
                                <TextField
                                    size="small"
                                    label="Color Sidebar Oscuro"
                                    disabled={!editing}
                                    value={coloresVisuales.sidebar_dark}
                                    onChange={(e) => handleColorChange('sidebar_dark', e.target.value)}
                                    sx={{ flex: 1 }}
                                />
                            </Box>
                        </Box>
                    </Box>

                    <Typography variant="h6" sx={{ mb: 3, color: 'text.secondary' }}>
                        Logo Box
                    </Typography>
                    
                    <Box sx={{
                        display: 'grid',
                        gap: 3,
                        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                        mb: 2
                    }}>
                        <Box>
                            <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>
                                Tema Claro
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <input
                                    type="color"
                                    value={coloresVisuales.logoBox_light}
                                    onChange={(e) => handleColorChange('logoBox_light', e.target.value)}
                                    disabled={!editing}
                                    style={{
                                        width: 50,
                                        height: 50,
                                        border: 'none',
                                        borderRadius: '8px',
                                        cursor: editing ? 'pointer' : 'not-allowed',
                                        opacity: editing ? 1 : 0.5
                                    }}
                                />
                                <TextField
                                    size="small"
                                    label="Color Logo Claro"
                                    disabled={!editing}
                                    value={coloresVisuales.logoBox_light}
                                    onChange={(e) => handleColorChange('logoBox_light', e.target.value)}
                                    sx={{ flex: 1 }}
                                />
                            </Box>
                        </Box>
                        
                        <Box>
                            <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>
                                Tema Oscuro
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <input
                                    type="color"
                                    value={coloresVisuales.logoBox_dark}
                                    onChange={(e) => handleColorChange('logoBox_dark', e.target.value)}
                                    disabled={!editing}
                                    style={{
                                        width: 50,
                                        height: 50,
                                        border: 'none',
                                        borderRadius: '8px',
                                        cursor: editing ? 'pointer' : 'not-allowed',
                                        opacity: editing ? 1 : 0.5
                                    }}
                                />
                                <TextField
                                    size="small"
                                    label="Color Logo Oscuro"
                                    disabled={!editing}
                                    value={coloresVisuales.logoBox_dark}
                                    onChange={(e) => handleColorChange('logoBox_dark', e.target.value)}
                                    sx={{ flex: 1 }}
                                />
                            </Box>
                        </Box>
                    </Box>
                    
                    <Typography variant="caption" sx={{ color: 'text.secondary', mt: 2, display: 'block' }}>
                        Los colores se aplicarán automáticamente al sidebar y logo. Si no configura colores, se usarán los colores amarillos por defecto.
                    </Typography>
                </Box>

                {/* BOTONES DE ACCIÓN */}
                <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
                    {!editing ? (
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<Edit />}
                            onClick={() => setEditing(true)}
                            disabled={loading}
                        >
                            Editar Información
                        </Button>
                    ) : (
                        <>
                            <Button
                                variant="outlined"
                                color="error"
                                startIcon={<Cancel />}
                                onClick={handleCancelarEdicion}
                                disabled={loading}
                            >
                                Cancelar
                            </Button>
                            <Button
                                variant="contained"
                                color="success"
                                startIcon={<DoneAll />}
                                onClick={handleGuardarCambios}
                                disabled={loading || !seHaEditado}
                            >
                                {loading ? 'Guardando...' : 'Guardar Cambios'}
                            </Button>
                        </>
                    )}
                </Box>
            </Paper>
    );
};

export default MiEmpresaDetails;