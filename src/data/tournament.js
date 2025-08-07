// Datos del torneo Chukuta Gamer Dota 2
export const tournamentInfo = {
  name: "Chukuta Gamer Dota 2",
  organizer: "Gobierno Autónomo Municipal de La Paz",
  location: "La Paz, Bolivia",
  date: {
    start: "2025-10-15",
    end: "2025-10-20"
  },
  prizes: {
    total: "Sorpresa",
    distribution: [
      { position: 1, prize: "Sorpresa", description: "Primer lugar" },
      { position: 2, prize: "Sorpresa", description: "Segundo lugar" },
      { position: 3, prize: "Sorpresa", description: "Tercer lugar" },
      { position: 4, prize: "Sorpresa", description: "Cuarto lugar" }
    ]
  },
  format: {
    groupStage: "Round-Robin en 2 grupos",
    playoffs: "Bracket de doble eliminación",
    matches: "Bo3 (Gran Final Bo5)"
  }
};

// Lista completa de equipos participantes (52 equipos)
export const teams = [
  { id: 1, name: "The Birds", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "A" },
  { id: 2, name: "Gansitos", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "A" },
  { id: 3, name: "PSG ESPORTS", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "A" },
  { id: 4, name: "LOS ADOKINES", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "A" },
  { id: 5, name: "Illusion Gaming", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "A" },
  { id: 6, name: "epicenter", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "A" },
  { id: 7, name: "Solid Extreme", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "A" },
  { id: 8, name: "Lambada gaming", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "A" },
  { id: 9, name: "Team spirit", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "A" },
  { id: 10, name: "barney y sus amigos", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "A" },
  { id: 11, name: "Midnight Tokyo", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "A" },
  { id: 12, name: "Adelfus Team", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "A" },
  { id: 13, name: "Heralditos forever", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "A" },
  { id: 14, name: "Dragøn's Ascent", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "B" },
  { id: 15, name: "MID OR FEED", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "B" },
  { id: 16, name: "Los 5digos", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "B" },
  { id: 17, name: "CONDOR LAG", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "B" },
  { id: 18, name: "THRONOS", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "B" },
  { id: 19, name: "Night Terror", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "B" },
  { id: 20, name: "TEAM ZONA 50", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "B" },
  { id: 21, name: "The Bad Batch", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "B" },
  { id: 22, name: "balsamo y 4 tangos", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "B" },
  { id: 23, name: "Rolling Team", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "B" },
  { id: 24, name: "Anubis Gaming", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "B" },
  { id: 25, name: "New Generation Nortz Gaming", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "B" },
  { id: 26, name: "La apuesta llamas más 4", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "B" },
  { id: 27, name: "Drunken Pandas", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "C" },
  { id: 28, name: "LOS MEPOS", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "C" },
  { id: 29, name: "Team AG", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "C" },
  { id: 30, name: "Team I. N", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "C" },
  { id: 31, name: "Mouse Team", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "C" },
  { id: 32, name: "Astral Aegis", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "C" },
  { id: 33, name: "PHOENIX \"E-SPORTS\"", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "C" },
  { id: 34, name: "wolf pack", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "C" },
  { id: 35, name: "Titan Force", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "C" },
  { id: 36, name: "Five Lokos", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "C" },
  { id: 37, name: "No Mercy", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "C" },
  { id: 38, name: "LOS BYBYS", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "C" },
  { id: 39, name: "Sin Rendicion", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "C" },
  { id: 40, name: "clubJOSVI gamers", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "D" },
  { id: 41, name: "Warrior Heroes", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "D" },
  { id: 42, name: "XTREME GAMING", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "D" },
  { id: 43, name: "Famila del barrio", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "D" },
  { id: 44, name: "TEAM PELIGRO", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "D" },
  { id: 45, name: "AUREX", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "D" },
  { id: 46, name: "team on fire", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "D" },
  { id: 47, name: "LOS AMOROSOS", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "D" },
  { id: 48, name: "Alteños Fury", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "D" },
  { id: 49, name: "NEW FORCE", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "D" },
  { id: 50, name: "Pandari-as", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "D" },
  { id: 51, name: "Bounty Rat", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "D" },
  { id: 52, name: "TRITIUM", logo: "/logosequipos/dota2.png", country: "Bolivia", group: "D" }
];

// Función para obtener equipos por grupo
export const getTeamsByGroup = (group) => {
  return teams.filter(team => team.group === group);
};

// Función para obtener equipo por ID
export const getTeamById = (id) => {
  return teams.find(team => team.id === id);
};

// Función para obtener equipos destacados (primeros 8)
export const getFeaturedTeams = () => {
  return teams.slice(0, 8);
};

// Patrocinadores y colaboradores
export const sponsors = {
  main: [
    {
      id: 1,
      name: "Gobierno Autónomo Municipal de La Paz",
      logo: "/logosequipos/alcaldia.png",
      type: "main"
    }
  ],
  official: [
    {
      id: 2,
      name: "Dota 2",
      logo: "/logosequipos/dota2.png",
      type: "official"
    }
  ],
  collaborators: [
    {
      id: 3,
      name: "GAMLP Deportes",
      logo: "/logosequipos/alcaldia.png",
      type: "collaborator"
    },
    {
      id: 4,
      name: "La Paz Gaming",
      logo: "/logosequipos/alcaldia.png",
      type: "collaborator"
    },
    {
      id: 5,
      name: "Bolivia Esports",
      logo: "/logosequipos/alcaldia.png",
      type: "collaborator"
    },
    {
      id: 6,
      name: "Chukuta Gaming Community",
      logo: "/logosequipos/alcaldia.png",
      type: "collaborator"
    }
  ]
};

// Casters y comentaristas
export const casters = [
  {
    id: 1,
    name: "Caster La Paz 1",
    avatar: "/logosequipos/alcaldia.png",
    role: "Comentarista Principal"
  },
  {
    id: 2,
    name: "Caster La Paz 2",
    avatar: "/logosequipos/alcaldia.png",
    role: "Analista"
  },
  {
    id: 3,
    name: "Caster Bolivia 1",
    avatar: "/logosequipos/alcaldia.png",
    role: "Comentarista"
  }
];

// Partidos de ejemplo (se pueden generar dinámicamente)
export const generateMatches = () => {
  const matchDates = [
    "2025-10-15", "2025-10-16", "2025-10-17", 
    "2025-10-18", "2025-10-19", "2025-10-20"
  ];
  
  const matches = [];
  let matchId = 1;
  
  // Generar algunos partidos de ejemplo
  for (let date of matchDates) {
    const teamsForDate = teams.slice((matchId-1) * 2, (matchId-1) * 2 + 4);
    if (teamsForDate.length >= 2) {
      matches.push({
        id: matchId,
        date: date,
        time: "14:00",
        team1: teamsForDate[0],
        team2: teamsForDate[1],
        format: "Bo3",
        stage: `Fase de Grupos - Grupo ${teamsForDate[0].group}`,
        status: matchId === 1 ? "live" : "upcoming"
      });
      matchId++;
    }
  }
  
  return matches;
};
