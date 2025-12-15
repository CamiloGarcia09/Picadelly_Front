import { Box, Tab, Tabs } from "@mui/material";
import { useState } from "react";

import { Inventario, MovimientoInventario, TipoInsumo } from "../components/inventario";

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

export const InventarioPage: React.FC = () => {

    const [value, setValue] = useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (
        <div>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs
                    value={value}
                    onChange={handleChange}
                    sx={{
                        "& .MuiTabs-indicator": {
                            backgroundColor: "rgba(255, 240, 248, 0.9)",
                        },
                    }}
                >
                    <Tab
                        label="Inventario"
                        {...a11yProps(0)}
                        sx={{
                            "&.Mui-selected": {
                                backgroundColor: "rgba(255, 240, 248, 0.9)",
                                color: "#934262ff",
                                borderRadius: "12px 12px 0 0",
                            },
                        }}
                    />
                    <Tab
                        label="Movimientos"
                        {...a11yProps(1)}
                        sx={{
                            "&.Mui-selected": {
                                backgroundColor: "rgba(255, 240, 248, 0.9)",
                                color: "#934262ff",
                                borderRadius: "12px 12px 0 0",
                            },
                        }}
                    />
                    <Tab
                        label="Tipo Insumo"
                        {...a11yProps(2)}
                        sx={{
                            "&.Mui-selected": {
                                backgroundColor: "rgba(255, 240, 248, 0.9)",
                                color: "#934262ff",
                                borderRadius: "12px 12px 0 0",
                            },
                        }}
                    />
                </Tabs>
            </Box>
            <CustomTabPanel value={value} index={0}>
                <Inventario />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
                <MovimientoInventario />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={2}>
                <TipoInsumo />
            </CustomTabPanel>
        </div>
    );
}    