import paisRoutes from "./routes/pais.routes.js";
import provinciaRoutes from "./routes/provincia.routes.js";
import ciudadRoutes from "./routes/ciudad.routes.js";
import empresaRoutes from "./routes/empresa.routes.js";
import contratoRoutes from "./routes/contrato.routes.js";
import usuarioRoutes from "./routes/usuario.routes.js";

app.use("/api/paises", paisRoutes);
app.use("/api/provincias", provinciaRoutes);
app.use("/api/ciudades", ciudadRoutes);
app.use("/api/empresas", empresaRoutes);
app.use("/api/contratos", contratoRoutes);
app.use("/api/usuarios", usuarioRoutes);
