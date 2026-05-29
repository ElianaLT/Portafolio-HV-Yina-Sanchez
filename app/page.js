function CardGridSection({ title, items = [], footerText }) {
  const displayItems = items;

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-[#115e3b] px-10 py-4">
        <h2 className="text-xl font-bold text-white">{title}</h2>
      </div>
      <div className="p-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayItems.map((item, index) => {
            const isPlaceholder = typeof item === 'number';
            const cardTitle = isPlaceholder ? "Nombre del certificado" : item.title;
            const cardDesc = isPlaceholder 
              ? "Aquí puedes agregar una descripción corta relacionada con este documento o experiencia." 
              : "Haz clic en el botón de abajo para visualizar o descargar el documento adjunto.";
            const fileUrl = isPlaceholder ? null : item.fileUrl;
            const isImage = fileUrl && (fileUrl.toLowerCase().endsWith('.png') || fileUrl.toLowerCase().endsWith('.jpg') || fileUrl.toLowerCase().endsWith('.jpeg'));

            return (
              <div key={index} className="flex flex-col rounded-xl overflow-hidden border border-gray-100 shadow-sm h-full">
                <div className="bg-gray-200 h-48 flex items-center justify-center text-center overflow-hidden">
                  {isImage ? (
                    <img src={fileUrl} alt={cardTitle} className="w-full h-full object-cover" />
                  ) : (
                    <div className="px-6 flex flex-col items-center gap-2">
                      {isPlaceholder ? (
                        <p className="text-sm text-gray-500">Agrega aquí la imagen o PDF del diploma/certificado</p>
                      ) : (
                        <>
                          <span className="text-4xl">📄</span>
                          <p className="text-sm text-gray-500 font-medium">Documento PDF</p>
                        </>
                      )}
                    </div>
                  )}
                </div>
                <div className="bg-white p-6 flex-1 flex flex-col">
                  <h3 className="font-bold text-gray-800 mb-2">{cardTitle}</h3>
                  <p className="text-sm text-gray-600 mb-4 flex-1">
                    {cardDesc}
                  </p>
                  {fileUrl ? (
                    <a 
                      href={fileUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block w-full text-center bg-[#115e3b] hover:bg-green-800 text-white font-medium py-2 px-4 rounded-lg text-sm transition-colors"
                    >
                      Descargar archivo
                    </a>
                  ) : (
                    <button disabled className="w-full bg-gray-400 text-white font-medium py-2 px-4 rounded-lg text-sm cursor-not-allowed">
                      Descargar archivo
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {footerText && (
          <p className="mt-8 text-gray-600 text-sm">
            {footerText}
          </p>
        )}
      </div>
    </section>
  );
}

export default function PortfolioYina() {
  const technologies = [
    "Python", "SQL Server", "Power BI", "R-Studio",
    "Azure", "Excel Avanzado", "Machine Learning", "Inteligencia Artificial"
  ];

  const formacionAcademica = [
    { title: "Acta de Grado Tecnología Administración Agropecuaria", fileUrl: "/Formacion_Academica/Acta de grado Tecnologia Administración agrop.pdf" },
    { title: "Acta Grado UDEA", fileUrl: "/Formacion_Academica/Acta_Grado_UDEA.pdf" },
    { title: "Data Science", fileUrl: "/Formacion_Academica/Data_sciencie_Yina_sanchez.pdf" }
  ];

  const educacionContinua = [
    { title: "Certificado UPB", fileUrl: "/Formacion_Continua/1028011390-210-UPB-40.pdf" },
    { title: "Certificado UCO", fileUrl: "/Formacion_Continua/1028011390-370-UCO-40.pdf" },
    { title: "Curso Google Competencias Digitales", fileUrl: "/Formacion_Continua/Curso Google_Cdigitales.pdf" },
    { title: "Excel Avanzado 2026", fileUrl: "/Formacion_Continua/Excel Avanzado 2026.png" },
    { title: "Excel Intermedio", fileUrl: "/Formacion_Continua/Excel Intermedio.JPG" },
    { title: "IA con Gemini", fileUrl: "/Formacion_Continua/IA con Gemini.pdf" },
    { title: "IBM Análisis de Datos Python", fileUrl: "/Formacion_Continua/IBM_Analisis de datos Python.JPG" },
    { title: "Machine Learning IBM", fileUrl: "/Formacion_Continua/Machine_learning_IBM.JPG" }
  ];

  const produccionAcademica = [
    { title: "Circular Matrícula de Honor 2016-2", fileUrl: "/Produccion_academica/Circular Matrícula de Honor 2016-2.pdf" },
    { title: "Listado Matrícula de Honor 2015-2", fileUrl: "/Produccion_academica/ListadoMatriculaHonor2015-2.png" },
    { title: "Matrícula Honor 2016-2 Facultad de Ciencias Agrarias", fileUrl: "/Produccion_academica/Mat Honor 20162 Facultad de Ciencias Agrarias.pdf" },
    { title: "Reconocimiento Yina Julieth Sanchez", fileUrl: "/Produccion_academica/YINA JULIETH SANCHEZ CAVADIA.pdf" }
  ];

  const experienciaProfesional = [
    { title: "Certificado Laboral Movinova", fileUrl: "/Experiencia_profesional/Certificado Laboral -Movinova.pdf" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-[#115e3b] text-white py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              Yina Sánchez Cabadía
            </h1>
            <h2 className="text-xl md:text-2xl text-gray-200 mb-6 font-light">
              Ingeniera Agropecuaria | Data Scientist
            </h2>
            <p className="text-sm md:text-base leading-relaxed max-w-2xl mb-8 text-gray-100">
              Profesional en Ingeniería Agropecuaria con formación en Data Science y experiencia en análisis de datos, automatización de procesos, investigación aplicada y herramientas tecnológicas orientadas al sector agropecuario.
            </p>
            <div className="flex flex-col gap-2 text-sm text-gray-200">
              <div className="flex items-center gap-2">
                <span>✉️</span> yinasanchezc7@gmail.com
              </div>
              <div className="flex items-center gap-2">
                <span>📱</span> +57 3161759447
              </div>
              <div className="flex items-center gap-2">
                <span>📍</span> Apartadó, Antioquia - Colombia
              </div>
            </div>
          </div>
          <div className="w-64 h-64 rounded-full border-2 border-white flex items-center justify-center text-center flex-shrink-0 overflow-hidden">
            <img src="/imagen_portafolio.jpeg" alt="Fotografía Profesional" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto py-12 px-6 flex flex-col gap-10">
        {/* Perfil Profesional */}
        <section className="bg-white rounded-3xl shadow-sm p-10 border border-gray-100">
          <h2 className="text-2xl font-bold mb-4 text-[#115e3b]">
            Perfil Profesional
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Me enfoco en el manejo y transformación de datos para apoyar procesos administrativos y operativos, así como en la generación de reportes, indicadores y soluciones basadas en automatización e inteligencia artificial para la toma de decisiones.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Cuento con experiencia en investigación en fisiología y nutrición vegetal en cultivo de banano, auditoría de procesos agrícolas y capacitación a productores en buenas prácticas agrícolas y bioseguridad.
          </p>
        </section>

        {/* Formación Académica */}
        <CardGridSection title="Formación Académica" items={formacionAcademica} />

        {/* Educación Continua */}
        <CardGridSection 
          title="Educación Continua" 
          items={educacionContinua}
          footerText="Espacio para cursos, diplomados y certificaciones en Data Science, IA, Power BI, Python y docencia universitaria." 
        />

        {/* Experiencia Profesional */}
        <CardGridSection title="Experiencia Profesional" items={experienciaProfesional} />

        {/* Producción Académica */}
        <CardGridSection 
          title="Producción Académica" 
          items={produccionAcademica}
          footerText="Publicaciones, posters, reconocimientos y trabajos de investigación realizados." 
        />

        {/* Tecnologías y Herramientas */}
        <section className="py-6">
          <h2 className="text-2xl font-bold mb-8 text-[#115e3b]">
            Tecnologías y Herramientas
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {technologies.map((tech) => (
              <div 
                key={tech} 
                className="bg-green-100 text-green-800 font-medium px-6 py-4 rounded-xl text-center text-sm"
              >
                {tech}
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
