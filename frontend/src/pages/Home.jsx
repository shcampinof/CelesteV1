function Home() {
  return (
    <div className="card">
        <div className="home-logo-placeholder">
            <img 
            src="/LogoCeleste.png" 
            alt="Logo CELESTE"
            style={{ width: "30em" }}
            />
        </div>
      <h2 className="home-title">Bienvenido</h2>
      <p className="home-text">
        Celeste es la herramienta institucional para la gestión de atención
        jurídica en los Centros de Detención Transitoria CDT.
      </p>
      <p className="home-text">
        Use el menú lateral para navegar dentro del sitio.
      </p>
    </div>
  );
}

export default Home;
