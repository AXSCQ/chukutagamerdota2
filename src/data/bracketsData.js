// Datos para los brackets del torneo Chukuta Gamer Dota 2
// Sistema flexible para actualizar los equipos y su avance en el torneo

// Estructura de eliminación para las fases del torneo
export const bracketsData = {
  // Fase 1: 52 equipos - Eliminación simple
  phase1: {
    name: "Fase 1",
    description: "52 equipos - ELIMINACIÓN SIMPLE",
    rounds: [
      {
        name: "Ronda 1",
        matches: Array.from({ length: 26 }, (_, i) => ({
          id: `p1_r1_m${i+1}`,
          team1: {
            id: `team${i*2+1}`,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: `Equipo ${i*2+1}`
          },
          team2: {
            id: `team${i*2+2}`,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: `Equipo ${i*2+2}`
          },
          winner: null,
          played: false
        }))
      }
    ]
  },
  
  // Fase 2: 32 equipos - Eliminación simple
  phase2: {
    name: "Fase 2",
    description: "32 equipos - ELIMINACIÓN SIMPLE",
    rounds: [
      {
        name: "Ronda 1",
        matches: Array.from({ length: 16 }, (_, i) => ({
          id: `p2_r1_m${i+1}`,
          team1: {
            id: `p2_team${i*2+1}`,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: `Equipo ${i*2+1}`
          },
          team2: {
            id: `p2_team${i*2+2}`,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: `Equipo ${i*2+2}`
          },
          winner: null,
          played: false
        }))
      },
      {
        name: "Ronda 2",
        matches: Array.from({ length: 8 }, (_, i) => ({
          id: `p2_r2_m${i+1}`,
          team1: {
            id: null,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: "?"
          },
          team2: {
            id: null,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: "?"
          },
          winner: null,
          played: false
        }))
      }
    ]
  },
  
  // Fase 3: 16 equipos - Eliminación simple
  phase3: {
    name: "Fase 3",
    description: "16 equipos - ELIMINACIÓN SIMPLE",
    rounds: [
      {
        name: "Ronda 1",
        matches: Array.from({ length: 8 }, (_, i) => ({
          id: `p3_r1_m${i+1}`,
          team1: {
            id: `p3_team${i*2+1}`,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: `Equipo ${i*2+1}`
          },
          team2: {
            id: `p3_team${i*2+2}`,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: `Equipo ${i*2+2}`
          },
          winner: null,
          played: false
        }))
      },
      {
        name: "Ronda 2",
        matches: Array.from({ length: 4 }, (_, i) => ({
          id: `p3_r2_m${i+1}`,
          team1: {
            id: null,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: "?"
          },
          team2: {
            id: null,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: "?"
          },
          winner: null,
          played: false
        }))
      }
    ]
  },
  
  // Fase 4: 8vos de final - Bo3
  phase4: {
    name: "8vos de final",
    description: "8 equipos - AL MEJOR DE 3 (BO3)",
    rounds: [
      {
        name: "Cuartos de Final",
        matches: Array.from({ length: 4 }, (_, i) => ({
          id: `p4_r1_m${i+1}`,
          team1: {
            id: `p4_team${i*2+1}`,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: `Equipo ${i*2+1}`
          },
          team2: {
            id: `p4_team${i*2+2}`,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: `Equipo ${i*2+2}`
          },
          winner: null,
          played: false,
          format: "Bo3"
        }))
      },
      {
        name: "Semifinales",
        matches: Array.from({ length: 2 }, (_, i) => ({
          id: `p4_r2_m${i+1}`,
          team1: {
            id: null,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: "?"
          },
          team2: {
            id: null,
            name: "Por definirse",
            logo: "/logosequipos/dota2.png",
            seed: "?"
          },
          winner: null,
          played: false,
          format: "Bo3"
        }))
      }
    ]
  },
  
  // Fase 5: Final - Bo5
  phase5: {
    name: "FINAL PRESENCIAL",
    description: "LA PAZ - AL MEJOR DE 5 (BO5)",
    rounds: [
      {
        name: "Final",
        matches: [
          {
            id: "p5_r1_m1",
            team1: {
              id: null,
              name: "Por definirse",
              logo: "/logosequipos/dota2.png",
              seed: "Finalista 1"
            },
            team2: {
              id: null,
              name: "Por definirse",
              logo: "/logosequipos/dota2.png",
              seed: "Finalista 2"
            },
            winner: null,
            played: false,
            format: "Bo5",
            isPresential: true,
            location: "La Paz"
          }
        ]
      }
    ]
  }
};

// Funciones específicas para obtener los datos de cada fase
export function getPhase1Data() {
  return bracketsData.phase1;
}

export function getPhase2Data() {
  return bracketsData.phase2;
}

export function getPhase3Data() {
  return bracketsData.phase3;
}

export function getPhase4Data() {
  return bracketsData.phase4;
}

export function getPhase5Data() {
  return bracketsData.phase5;
}

// Función para obtener los datos de una fase específica por ID
export function getPhaseData(phaseId) {
  if (bracketsData[phaseId]) {
    return bracketsData[phaseId];
  }
  return null;
};

// Función para actualizar el ganador de un partido
export const updateMatchWinner = (phaseId, roundIndex, matchIndex, winnerId) => {
  const phase = bracketsData[phaseId];
  if (!phase) return false;
  
  const round = phase.rounds[roundIndex];
  if (!round) return false;
  
  const match = round.matches[matchIndex];
  if (!match) return false;
  
  // Actualizar el ganador
  match.winner = winnerId;
  match.played = true;
  
  // Si hay una siguiente ronda, actualizar el equipo correspondiente
  const nextRound = phase.rounds[roundIndex + 1];
  if (nextRound) {
    const nextMatchIndex = Math.floor(matchIndex / 2);
    const isFirstTeam = matchIndex % 2 === 0;
    
    const nextMatch = nextRound.matches[nextMatchIndex];
    if (nextMatch) {
      const winnerTeam = winnerId === match.team1.id ? match.team1 : match.team2;
      
      if (isFirstTeam) {
        nextMatch.team1 = {
          ...winnerTeam,
          seed: winnerTeam.seed
        };
      } else {
        nextMatch.team2 = {
          ...winnerTeam,
          seed: winnerTeam.seed
        };
      }
    }
  }
  
  return true;
};

// Función para obtener todos los equipos de una fase
export const getTeamsFromPhase = (phaseId) => {
  const phase = bracketsData[phaseId];
  if (!phase) return [];
  
  const teams = [];
  phase.rounds[0].matches.forEach(match => {
    teams.push(match.team1);
    teams.push(match.team2);
  });
  
  return teams;
};

// Ejemplo de equipos para mostrar en la interfaz
export const sampleTeams = [
  { id: "team1", name: "Equipo 1", logo: "/logosequipos/dota2.png" },
  { id: "team2", name: "Equipo 2", logo: "/logosequipos/dota2.png" },
  { id: "team3", name: "Equipo 3", logo: "/logosequipos/dota2.png" },
  { id: "team4", name: "Equipo 4", logo: "/logosequipos/dota2.png" },
  { id: "team5", name: "Equipo 5", logo: "/logosequipos/dota2.png" },
  { id: "team6", name: "Equipo 6", logo: "/logosequipos/dota2.png" },
  { id: "team7", name: "Equipo 7", logo: "/logosequipos/dota2.png" },
  { id: "team8", name: "Equipo 8", logo: "/logosequipos/dota2.png" }
];
