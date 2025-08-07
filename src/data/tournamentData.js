// Datos del torneo Chukuta Gamer Dota 2
// Este archivo centraliza toda la información del torneo para facilitar actualizaciones

// Estructura del torneo
export const tournamentStructure = {
  name: "Chukuta Gamer Dota 2",
  startDate: "2025-08-09T14:00:00-04:00", // Fecha de inicio del torneo (Hora de La Paz)
  location: "La Paz, Bolivia",
  phases: [
    {
      id: "phase1",
      name: "Fase 1",
      description: "52 equipos - ELIMINACIÓN SIMPLE",
      startDate: "2025-08-09",
      format: "Eliminación simple"
    },
    {
      id: "phase2",
      name: "Fase 2",
      description: "32 equipos - ELIMINACIÓN SIMPLE",
      startDate: "2025-08-10",
      format: "Eliminación simple"
    },
    {
      id: "phase3",
      name: "Fase 3",
      description: "16 equipos - ELIMINACIÓN SIMPLE",
      startDate: "2025-08-16",
      format: "Eliminación simple"
    },
    {
      id: "phase4",
      name: "8vos de final",
      description: "8 equipos - AL MEJOR DE 3 (BO3)",
      startDate: "2025-08-23",
      format: "Bo3"
    },
    {
      id: "phase5",
      name: "FINAL PRESENCIAL",
      description: "LA PAZ - AL MEJOR DE 5 (BO5)",
      startDate: "2025-08-30",
      format: "Bo5",
      isPresential: true,
      location: "La Paz"
    }
  ]
};

// Equipos participantes (se pueden agregar más fácilmente)
export const teams = [
  {
    id: "team1",
    name: "Por definirse",
    logo: "/logosequipos/dota2.png",
    group: "A"
  },
  {
    id: "team2",
    name: "Por definirse",
    logo: "/logosequipos/dota2.png",
    group: "A"
  }
  // Puedes agregar más equipos aquí siguiendo el mismo formato
];

// Partidos programados (se pueden actualizar o agregar más)
export const matches = [
  {
    id: "match1",
    phaseId: "phase1",
    date: "2025-08-09",
    timeStatus: "Por definir",
    team1Id: "team1",
    team2Id: "team2",
    format: "Bo1",
    stage: "Fase 1 - Eliminación Simple"
  }
  // Puedes agregar más partidos aquí siguiendo el mismo formato
];

// Función auxiliar para obtener un equipo por su ID
export const getTeamById = (teamId) => {
  return teams.find(team => team.id === teamId) || {
    name: "Por definirse",
    logo: "/logosequipos/dota2.png"
  };
};

// Función para obtener todos los partidos de una fase
export const getMatchesByPhase = (phaseId) => {
  return matches.filter(match => match.phaseId === phaseId);
};

// Función para obtener todas las fases del torneo
export const getAllPhases = () => {
  return tournamentStructure.phases;
};
