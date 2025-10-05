import { useState } from "react";
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  TextField,
  InputAdornment,
  Button,
  Card,
  CardContent,
  Grid,
  Tabs,
  Tab,
  IconButton,
  Avatar,
} from "@mui/material";
import {
  Search,
  Add,
  Upload,
  CreateNewFolder,
  FiberManualRecord,
  Dashboard,
  Slideshow,
  Analytics,
  GridView,
  Notifications,
  MoreVert,
  Folder,
} from "@mui/icons-material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

// تخصيص الثيم مع الألوان المطلوبة
const theme = createTheme({
  palette: {
    primary: {
      main: "#f5522a",
    },
    secondary: {
      main: "#a9a9b8",
    },
    background: {
      default: "#191924",
      paper: "#2e2e38",
    },
    text: {
      primary: "#ffffff",
      secondary: "#a9a9b8",
    },
  },
  components: {
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#2e2e38",
          borderRight: "none",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#2e2e38",
          boxShadow: "none",
          borderBottom: "1px solid rgba(169, 169, 184, 0.1)",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#2e2e38",
          borderRadius: "12px",
          border: "1px solid rgba(169, 169, 184, 0.1)",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            backgroundColor: "#191924",
            borderRadius: "8px",
            "& fieldset": {
              borderColor: "rgba(169, 169, 184, 0.2)",
            },
            "&:hover fieldset": {
              borderColor: "rgba(169, 169, 184, 0.4)",
            },
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        contained: {
          borderRadius: "8px",
          textTransform: "none",
          fontWeight: 500,
        },
        outlined: {
          borderRadius: "8px",
          textTransform: "none",
          borderColor: "rgba(169, 169, 184, 0.3)",
          color: "#a9a9b8",
        },
      },
    },
  },
});

const drawerWidth = 260;

export const Home = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const navigate = useNavigate();

    const handleGoToCanvas = () => {
    const width = 500
    const height = 500

    // نرسل القيم في شريط البحث
    navigate(`/design?width=${width}&height=${height}`)
  }

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setSelectedTab(newValue);
  };

  const sidebarItems = [
    { text: "All content", icon: <Dashboard />, active: true },
    { text: "Presentations", icon: <Slideshow /> },
    { text: "Analytics", icon: <Analytics /> },
  ];

  const collections = [
    { text: "Product Demos", icon: <Folder /> },
    { text: "Case Studies", icon: <Folder /> },
    { text: "Sales Collateral", icon: <Folder /> },
    { text: "Training Materials", icon: <Folder /> },
  ];

  const contentCards = [
    {
      title: "Design 1",
      subtitle: "Shared folder • 8 Designs",
      icon: <Folder sx={{ fontSize: 48, color: "#a9a9b8" }} />,
    },
    {
      title: "Design 2",
      subtitle: "Shared folder • 5 Designs",
      icon: <Folder sx={{ fontSize: 48, color: "#a9a9b8" }} />,
    },
    {
      title: "Design 3",
      subtitle: "Shared file • 1 Design",
      icon: <Folder sx={{ fontSize: 48, color: "#a9a9b8" }} />,
    },
  ];

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          display: {xs: "none" , md: "flex"},
          position: "fixed",
          width: "100%",
          height: "100vh",
          top: 0,
          left: 0,
        }}
      >
        {/* Sidebar */}
        <Drawer
          variant="permanent"
          sx={{
            borderRight: "1px solid #606069ff",
            width: drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
            },
          }}
        >
          <Box sx={{ p: 3 }}>
            <Typography
              variant="h5"
              sx={{ fontWeight: "bold", color: "white", mb: 3 }}
            >
              ArtFy
            </Typography>
          </Box>

          <List sx={{ px: 2 }}>
            {sidebarItems.map((item, index) => (
              <ListItem
                key={index}
                sx={{
                  borderRadius: "8px",
                  cursor: "pointer",
                  mb: 0.5,
                  bgcolor: item.active
                    ? "rgba(245, 82, 42, 0.1)"
                    : "transparent",
                  "&:hover": {
                    bgcolor: "rgba(245, 82, 42, 0.05)",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: item.active ? "primary.main" : "text.secondary",
                    minWidth: 36,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  sx={{
                    "& .MuiTypography-root": {
                      color: item.active ? "white" : "text.secondary",
                      fontWeight: item.active ? 500 : 400,
                    },
                  }}
                />
              </ListItem>
            ))}
          </List>

          <Box sx={{ px: 3, mt: 3, mb: 2 }}>
            <Typography
              variant="subtitle2"
              sx={{
                color: "text.secondary",
                textTransform: "uppercase",
                fontSize: "11px",
                fontWeight: 600,
              }}
            >
              COLLECTIONS
            </Typography>
          </Box>

          <List sx={{ px: 2 }}>
            {collections.map((item, index) => (
              <ListItem
                key={index}
                sx={{
                  borderRadius: "8px",
                  cursor: "pointer",
                  mb: 0.5,
                  "&:hover": {
                    bgcolor: "rgba(245, 82, 42, 0.05)",
                  },
                }}
              >
                <ListItemIcon sx={{ color: "text.secondary", minWidth: 36 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  sx={{
                    "& .MuiTypography-root": {
                      color: "text.secondary",
                      fontSize: "14px",
                    },
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Drawer>

        {/* Main Content */}
        <Box
          component="main"
          sx={{ flexGrow: 1, bgcolor: "background.default" }}
        >
          {/* Header */}
          <AppBar position="static" elevation={0}>
            <Toolbar
              sx={{
                justifyContent: "space-between",
                py: 1,
                borderBottom: "1px solid #606069ff",
              }}
            >
              <Box sx={{ flex: 1, maxWidth: 500 }}>
                <TextField
                  placeholder="Search files..."
                  size="small"
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ color: "text.secondary" }} />
                      </InputAdornment>
                    ),
                    sx: { color: "white" },
                  }}
                />
              </Box>
              <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                <IconButton sx={{ color: "text.secondary" }}>
                  <GridView />
                </IconButton>
                <IconButton sx={{ color: "text.secondary" }}>
                  <Notifications />
                </IconButton>
                <Avatar sx={{ width: 32, height: 32, bgcolor: "primary.main" }}>
                  A
                </Avatar>
              </Box>
            </Toolbar>
          </AppBar>

          {/* Action Buttons */}
          <Box
            sx={{ p: 3, borderBottom: "1px solid rgba(169, 169, 184, 0.1)" }}
          >
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                variant="contained"
                onClick={() => {
                  handleGoToCanvas();
                }}
                startIcon={<Add />}
                sx={{
                  bgcolor: "primary.main",
                  "&:hover": { bgcolor: "#e64723" },
                  display: "flex",
                  alignItems: "center",
                }}
              >
                Create
              </Button>
              <Button
                sx={{ display: "flex", alignItems: "center" }}
                variant="outlined"
                startIcon={<Upload />}
              >
                Upload
              </Button>
              <Button variant="outlined" startIcon={<CreateNewFolder />}>
                Create folder
              </Button>
              <Button
                variant="outlined"
                startIcon={
                  <FiberManualRecord sx={{ color: "red", fontSize: 16 }} />
                }
              >
                Record
              </Button>
            </Box>
          </Box>

          {/* Tabs */}
          <Box
            sx={{ px: 3, borderBottom: "1px solid rgba(169, 169, 184, 0.1)" }}
          >
            <Tabs
              value={selectedTab}
              onChange={handleTabChange}
              sx={{
                "& .MuiTab-root": {
                  textTransform: "none",
                  color: "text.secondary",
                  "&.Mui-selected": {
                    color: "white",
                  },
                },
                "& .MuiTabs-indicator": {
                  backgroundColor: "primary.main",
                },
              }}
            >
              <Tab label="Recent" />
              <Tab label="Starred" />
              <Tab label="Shared" />
            </Tabs>
          </Box>

          {/* Content Grid */}
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {contentCards.map((card, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card
                    onClick={() => {
                      handleGoToCanvas();
                    }}
                    sx={{
                      height: 280,
                      position: "relative",
                      cursor: "pointer",
                      "&:hover": { bgcolor: "rgba(46, 46, 56, 0.8)" },
                    }}
                  >
                    <CardContent
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        height: "100%",
                        textAlign: "center",
                      }}
                    >
                      <Box sx={{ mb: 3 }}>{card.icon}</Box>
                      <Typography
                        variant="h6"
                        sx={{ color: "white", mb: 1, fontWeight: 500 }}
                      >
                        {card.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "text.secondary" }}
                      >
                        {card.subtitle}
                      </Typography>
                    </CardContent>
                    <IconButton
                      sx={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        color: "text.secondary",
                        "&:hover": { color: "white" },
                      }}
                    >
                      <MoreVert />
                    </IconButton>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>
      </Box>

      <Box sx={{display: {xs: "block" , md: "none"}, bgcolor: "#191924", width:"100%", height:"100vh"}}>
          <Typography variant="h6" color="white" textAlign={"center"} p={2} sx={{display: "flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100%"}}>
            Work is underway to provide a suitable interface for small screens soon,
            Please use a device with a larger screen to access ArtFy.
          </Typography>
      </Box>
    </ThemeProvider>
  );
};
