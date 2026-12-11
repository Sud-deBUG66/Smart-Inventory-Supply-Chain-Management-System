
import React, { useContext } from "react";
import "./topbar.css";

import {
    NotificationsNone,
    Language,
    Settings,
    DarkModeOutlined,
    LightModeOutlined
} from "@mui/icons-material";

import { IconButton, useTheme } from "@mui/material";
import { ColorModeContext } from "../../theme";

function Topbar() {

    const theme = useTheme();
    const colorMode = useContext(ColorModeContext);

    return (
        <div
            className="topbar"
            style={{
                backgroundColor: theme.palette.background.paper,
                color: theme.palette.text.primary,
            }}
        >
            <div className="topbarWrapper">

                <div className="topLeft">
                    <span className="logo">
                        Smart Inventory
                    </span>
                </div>

                <div className="topRight">

                    <IconButton
                        onClick={colorMode.toggleColorMode}
                        color="inherit"
                    >
                        {theme.palette.mode === "dark"
                            ? <LightModeOutlined />
                            : <DarkModeOutlined />
                        }
                    </IconButton>

                    <div className="topbarIconContainer">
                        <NotificationsNone />
                        <span className="topIconBadge">2</span>
                    </div>

                    <div className="topbarIconContainer">
                        <Language />
                        <span className="topIconBadge">2</span>
                    </div>

                    <div className="topbarIconContainer">
                        <Settings />
                    </div>

                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfWnyk9GWP3WrUuJrj7qvFUwMnbo9NGxVLyz6C4tsLeA&s=10"
                        alt="Profile"
                        className="topAvatar"
                    />

                </div>
            </div>
        </div>
    );
}

export default Topbar;
