import React from 'react';
import { Box } from '@mui/material';
import MiEmpresaDetails from './components/miEmpresaDetails';
import { PageBreadcrumb } from "components";

const MiEmpresa = () => {
    return (
        <Box component="main" sx={{ flexGrow: 1 }}>
            <PageBreadcrumb title="Mi Empresa" subName="App" />
            <MiEmpresaDetails />
        </Box>
    );
};

export default MiEmpresa;