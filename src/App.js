import React, { useState, useMemo } from 'react';
import * as XLSX from 'xlsx';
import { Upload, Plus, Zap, Download, Calendar, Filter } from 'lucide-react';
import './App.css';

const DIAS_SEMANA = ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SÁBADO', 'DOMINGO'];

const ESPECIALIDADES_PRIORITARIAS = [
  { nombre: 'TRAUMATOLOGÍA', prioridad: 1, color: '#3b82f6' },
  { nombre: 'GINECOLOGÍA', prioridad: 2, color: '#ec4899' },
  { nombre: 'PEDIATRÍA', prioridad: 3, color: '#10b981' },
  { nombre: 'GASTROENTEROLOGÍA', prioridad: 4, color: '#f59e0b' },
  { nombre: 'OTORRINOLARINGOLOGÍA', prioridad: 5, color: '#8b5cf6' }
];

const CENTROS_MEDICOS = [
  'ALBORADA', 'AMAZONAS', 'CALDERON', 'CAROLINA', 
  'CONDADO', 'CHILLOS', 'CUMBAYA', 'KENNEDY', 'Q.SUR'
];

function App() {
  const [staffData, setStaffData] = useState([]);
  const [selectedCentro, setSelectedCentro] = useState('ALBORADA');
  const [selectedWeek, setSelectedWeek] = useState(0);
  const [viewMode, setViewMode] = useState('calendar'); // 'calendar' o 'gaps'
  const [showNewAgenda, setShowNewAgenda] = useState(false);
  const [optimizedSchedule, setOptimizedSchedule] = useState(null);

  // Cargar archivo Excel
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0]; // CONSOLIDADO
      const ws = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws);
      
      // Normalizar nombres de columnas
      const normalizedData = data.map(row => ({
        centroMedico: row['CENTRO MÉDICO'] || row['CENTRO MEDICO'],
        nombreMedico: row['NOMBRE MEDICO'],
        especialidad: row['ESPECIALIDAD'],
        subEspecialidad: row['SUB ESPECIALIDAD'],
        lunes: row['LUNES '] || row['LUNES'],
        martes: row['MARTES'],
        miercoles: row['MIERCOLES'],
        jueves: row['JUEVES'],
        viernes: row['VIERNES'],
        sabado: row['SÁBADO'] || row['SABADO'],
        domingo: row['DOMINGO'],
        horasSemana: row['HORAS A LA SEMANA '] || 0,
        observaciones: row['OBSERVACIONES']
      }));

      setStaffData(normalizedData);
    };
    reader.readAsBinaryString(file);
  };

  // Parsear horarios (ej: "08:00 a 13:00")
  const parseHorario = (horario) => {
    if (!horario || horario === 'X' || horario === 'x') return null;
    
    const match = String(horario).match(/(\d{1,2}):?(\d{2})?\s*[aA]?\s*(\d{1,2}):?(\d{2})?/);
    if (!match) return null;
    
    const horaInicio = parseInt(match[1]);
    const minInicio = parseInt(match[2] || '0');
    const horaFin = parseInt(match[3]);
    const minFin = parseInt(match[4] || '0');
    
    return {
      inicio: horaInicio + minInicio / 60,
      fin: horaFin + minFin / 60,
      texto: horario
    };
  };

  // Filtrar staff por centro médico
  const staffFiltered = useMemo(() => {
    return staffData.filter(doc => doc.centroMedico === selectedCentro);
  }, [staffData, selectedCentro]);

  // Crear matriz de ocupación por día y hora
  const ocupacionSemanal = useMemo(() => {
    const matriz = {};
    
    DIAS_SEMANA.forEach(dia => {
      matriz[dia] = Array(24).fill(0).map(() => []);
    });

    staffFiltered.forEach(doc => {
      DIAS_SEMANA.forEach(dia => {
        const diaKey = dia.toLowerCase();
        const horario = parseHorario(doc[diaKey]);
        
        if (horario) {
          for (let hora = Math.floor(horario.inicio); hora < Math.ceil(horario.fin); hora++) {
            if (hora >= 0 && hora < 24) {
              matriz[dia][hora].push({
                medico: doc.nombreMedico,
                especialidad: doc.especialidad,
                horario: horario.texto
              });
            }
          }
        }
      });
    });

    return matriz;
  }, [staffFiltered]);

  // Identificar espacios disponibles (horas con poca ocupación)
  const espaciosDisponibles = useMemo(() => {
    const espacios = [];
    const horasLaborales = Array.from({ length: 14 }, (_, i) => i + 7); // 7am - 9pm

    DIAS_SEMANA.forEach(dia => {
      horasLaborales.forEach(hora => {
        const ocupados = ocupacionSemanal[dia][hora].length;
        if (ocupados < 3) { // Menos de 3 médicos en ese horario
          espacios.push({
            dia,
            hora,
            ocupacion: ocupados,
            capacidad: 5 - ocupados // Asumiendo capacidad máxima de 5
          });
        }
      });
    });

    return espacios.sort((a, b) => a.ocupacion - b.ocupacion);
  }, [ocupacionSemanal]);

  // Optimización automática
  const optimizarHorarios = () => {
    const nuevasAgendas = [];
    let espaciosRestantes = [...espaciosDisponibles];

    ESPECIALIDADES_PRIORITARIAS.forEach(esp => {
      // Asignar 2-3 slots por especialidad
      const slotsParaEspecialidad = espaciosRestantes.slice(0, 3);
      
      slotsParaEspecialidad.forEach((slot, idx) => {
        nuevasAgendas.push({
          especialidad: esp.nombre,
          dia: slot.dia,
          horaInicio: slot.hora,
          horaFin: slot.hora + 4, // 4 horas de consulta
          prioridad: esp.prioridad,
          color: esp.color,
          nombre: `${esp.nombre} ${idx + 1}`
        });
      });

      // Remover espacios usados
      espaciosRestantes = espaciosRestantes.slice(3);
    });

    setOptimizedSchedule(nuevasAgendas);
    alert(`Se generaron ${nuevasAgendas.length} nuevas agendas optimizadas`);
  };

  // Exportar recomendaciones
  const exportarRecomendaciones = () => {
    if (!optimizedSchedule) return;

    const ws = XLSX.utils.json_to_sheet(optimizedSchedule.map(agenda => ({
      'Especialidad': agenda.especialidad,
      'Día': agenda.dia,
      'Hora Inicio': `${agenda.horaInicio}:00`,
      'Hora Fin': `${agenda.horaFin}:00`,
      'Prioridad': agenda.prioridad,
      'Centro Médico': selectedCentro
    })));

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Recomendaciones');
    XLSX.writeFile(wb, `Optimizacion_${selectedCentro}_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  // Nueva agenda manual
  const [newAgenda, setNewAgenda] = useState({
    especialidad: '',
    dia: 'LUNES',
    horaInicio: 8,
    horaFin: 12
  });

  const agregarAgendaManual = () => {
    if (!newAgenda.especialidad) {
      alert('Selecciona una especialidad');
      return;
    }

    const agenda = {
      ...newAgenda,
      nombre: `${newAgenda.especialidad} - Manual`,
      color: '#6b7280',
      prioridad: 99
    };

    setOptimizedSchedule([...(optimizedSchedule || []), agenda]);
    setShowNewAgenda(false);
    setNewAgenda({ especialidad: '', dia: 'LUNES', horaInicio: 8, horaFin: 12 });
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>📋 Optimizador de Staff Médico</h1>
          <p>Gestión inteligente de agendas y especialidades</p>
        </div>
      </header>

      <div className="container">
        {/* Panel de carga */}
        <div className="upload-section">
          <label className="upload-btn">
            <Upload size={20} />
            <span>Cargar Staff Mensual (Excel)</span>
            <input type="file" accept=".xlsx,.xls" onChange={handleFileUpload} />
          </label>
          
          {staffData.length > 0 && (
            <div className="stats">
              <span className="badge">✅ {staffData.length} médicos cargados</span>
              <span className="badge">🏥 {new Set(staffData.map(d => d.centroMedico)).size} centros</span>
            </div>
          )}
        </div>

        {staffData.length > 0 && (
          <>
            {/* Controles */}
            <div className="controls">
              <div className="control-group">
                <label>Centro Médico:</label>
                <select value={selectedCentro} onChange={(e) => setSelectedCentro(e.target.value)}>
                  {CENTROS_MEDICOS.map(centro => (
                    <option key={centro} value={centro}>{centro}</option>
                  ))}
                </select>
              </div>

              <div className="control-group">
                <label>Vista:</label>
                <div className="btn-group">
                  <button 
                    className={viewMode === 'calendar' ? 'active' : ''}
                    onClick={() => setViewMode('calendar')}
                  >
                    <Calendar size={16} /> Calendario
                  </button>
                  <button 
                    className={viewMode === 'gaps' ? 'active' : ''}
                    onClick={() => setViewMode('gaps')}
                  >
                    <Filter size={16} /> Espacios Disponibles
                  </button>
                </div>
              </div>

              <div className="action-buttons">
                <button className="btn-primary" onClick={optimizarHorarios}>
                  <Zap size={16} /> Optimizar Automático
                </button>
                <button className="btn-secondary" onClick={() => setShowNewAgenda(true)}>
                  <Plus size={16} /> Nueva Agenda
                </button>
                {optimizedSchedule && (
                  <button className="btn-success" onClick={exportarRecomendaciones}>
                    <Download size={16} /> Exportar
                  </button>
                )}
              </div>
            </div>

            {/* Vista de Calendario */}
            {viewMode === 'calendar' && (
              <div className="calendar-view">
                <h2>Ocupación Semanal - {selectedCentro}</h2>
                <div className="calendar-grid">
                  <div className="time-column">
                    <div className="cell header">Hora</div>
                    {Array.from({ length: 14 }, (_, i) => i + 7).map(hora => (
                      <div key={hora} className="cell time">{hora}:00</div>
                    ))}
                  </div>

                  {DIAS_SEMANA.map(dia => (
                    <div key={dia} className="day-column">
                      <div className="cell header">{dia}</div>
                      {Array.from({ length: 14 }, (_, i) => i + 7).map(hora => {
                        const medicos = ocupacionSemanal[dia][hora];
                        const optimizados = optimizedSchedule?.filter(
                          ag => ag.dia === dia && hora >= ag.horaInicio && hora < ag.horaFin
                        ) || [];
                        
                        return (
                          <div 
                            key={hora} 
                            className={`cell ${medicos.length === 0 ? 'empty' : ''} ${medicos.length > 3 ? 'full' : ''}`}
                          >
                            <div className="medicos-list">
                              {medicos.map((m, idx) => (
                                <div key={idx} className="medico-item" title={m.medico}>
                                  <span className="esp-badge">{m.especialidad?.slice(0, 3)}</span>
                                </div>
                              ))}
                              {optimizados.map((opt, idx) => (
                                <div key={`opt-${idx}`} className="optimizado-item" style={{ backgroundColor: opt.color }}>
                                  <span className="esp-badge-new">+{opt.especialidad.slice(0, 3)}</span>
                                </div>
                              ))}
                            </div>
                            <span className="count">{medicos.length + optimizados.length}</span>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Vista de Espacios Disponibles */}
            {viewMode === 'gaps' && (
              <div className="gaps-view">
                <h2>Espacios con Menor Ocupación - {selectedCentro}</h2>
                <div className="gaps-grid">
                  {espaciosDisponibles.slice(0, 30).map((espacio, idx) => (
                    <div key={idx} className="gap-card">
                      <div className="gap-header">
                        <strong>{espacio.dia}</strong>
                        <span className="gap-time">{espacio.hora}:00 - {espacio.hora + 1}:00</span>
                      </div>
                      <div className="gap-info">
                        <span className="ocupacion-badge">
                          {espacio.ocupacion} de 5 médicos
                        </span>
                        <div className="capacity-bar">
                          <div 
                            className="capacity-fill" 
                            style={{ width: `${(espacio.ocupacion / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="gap-recommendation">
                        💡 Capacidad para {espacio.capacidad} médicos más
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recomendaciones Optimizadas */}
            {optimizedSchedule && (
              <div className="recommendations">
                <h2>🎯 Recomendaciones de Optimización</h2>
                <div className="recommendation-list">
                  {ESPECIALIDADES_PRIORITARIAS.map(esp => {
                    const agendas = optimizedSchedule.filter(a => a.especialidad === esp.nombre);
                    if (agendas.length === 0) return null;

                    return (
                      <div key={esp.nombre} className="specialty-group">
                        <div className="specialty-header" style={{ borderLeftColor: esp.color }}>
                          <h3>{esp.nombre}</h3>
                          <span className="priority-badge">Prioridad {esp.prioridad}</span>
                        </div>
                        <div className="agendas-list">
                          {agendas.map((agenda, idx) => (
                            <div key={idx} className="agenda-card">
                              <span className="day-tag">{agenda.dia}</span>
                              <span className="time-range">
                                {agenda.horaInicio}:00 - {agenda.horaFin}:00
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}

        {/* Modal Nueva Agenda */}
        {showNewAgenda && (
          <div className="modal-overlay" onClick={() => setShowNewAgenda(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h2>Nueva Agenda Manual</h2>
              <div className="form-group">
                <label>Especialidad:</label>
                <select 
                  value={newAgenda.especialidad}
                  onChange={(e) => setNewAgenda({ ...newAgenda, especialidad: e.target.value })}
                >
                  <option value="">Seleccionar...</option>
                  {ESPECIALIDADES_PRIORITARIAS.map(esp => (
                    <option key={esp.nombre} value={esp.nombre}>{esp.nombre}</option>
                  ))}
                  <option value="OTRA">Otra especialidad</option>
                </select>
              </div>

              <div className="form-group">
                <label>Día:</label>
                <select 
                  value={newAgenda.dia}
                  onChange={(e) => setNewAgenda({ ...newAgenda, dia: e.target.value })}
                >
                  {DIAS_SEMANA.map(dia => (
                    <option key={dia} value={dia}>{dia}</option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Hora Inicio:</label>
                  <input 
                    type="number" 
                    min="7" 
                    max="20"
                    value={newAgenda.horaInicio}
                    onChange={(e) => setNewAgenda({ ...newAgenda, horaInicio: parseInt(e.target.value) })}
                  />
                </div>

                <div className="form-group">
                  <label>Hora Fin:</label>
                  <input 
                    type="number" 
                    min="8" 
                    max="21"
                    value={newAgenda.horaFin}
                    onChange={(e) => setNewAgenda({ ...newAgenda, horaFin: parseInt(e.target.value) })}
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button className="btn-secondary" onClick={() => setShowNewAgenda(false)}>
                  Cancelar
                </button>
                <button className="btn-primary" onClick={agregarAgendaManual}>
                  Agregar Agenda
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
