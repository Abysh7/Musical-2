'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '@/lib/slices/authSlice';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
  Divider
} from '@mui/material';
import {
  Home as HomeIcon,
  Search as SearchIcon,
  LibraryMusic as LibraryIcon,
  Person as PersonIcon,
  AdminPanelSettings as AdminIcon,
  Logout as LogoutIcon
} from '@mui/icons-material';

const drawerWidth = 240;

export default function Sidebar() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);

  // Menú base para todos los usuarios
  const baseMenuItems = [
    { text: 'Inicio', icon: <HomeIcon />, path: '/user' },
    { text: 'Buscar', icon: <SearchIcon />, path: '/search' },
    { text: 'Tu Biblioteca', icon: <LibraryIcon />, path: '/library' },
  ];

  // Menú adicional según el rol
  const roleMenuItems = [
    ...(user?.role === 'artist' 
      ? [{ text: 'Panel Artista', icon: <PersonIcon />, path: '/artist' }] 
      : []),
    ...(user?.role === 'admin' 
      ? [{ text: 'Panel Admin', icon: <AdminIcon />, path: '/admin' }] 
      : [])
  ];

  const menuItems = [...baseMenuItems, ...roleMenuItems];

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundColor: '#000000',
          color: 'white',
          border: 'none'
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'white' }}>
          Musical
        </Typography>
        <Typography variant="body2" sx={{ color: '#b3b3b3' }}>
          Hola, {user?.name || user?.email}
        </Typography>
      </Box>

      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ display: 'block' }}>
            <ListItemButton
              onClick={() => router.push(item.path)}
              sx={{
                '&:hover': { backgroundColor: '#282828' },
                borderRadius: 1,
                mx: 1,
                mb: 0.5
              }}
            >
              <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Logout al final */}
      <Box sx={{ mt: 'auto', p: 2 }}>
        <Divider sx={{ backgroundColor: '#404040', mb: 2 }} />
        <ListItem disablePadding sx={{ display: 'block' }}>
          <ListItemButton
            onClick={handleLogout}
            sx={{
              '&:hover': { backgroundColor: '#282828' },
              borderRadius: 1,
            }}
          >
            <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Cerrar Sesión" />
          </ListItemButton>
        </ListItem>
      </Box>
    </Drawer>
  );
}