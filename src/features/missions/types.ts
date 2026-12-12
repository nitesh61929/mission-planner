export const MAX_NAME_LENGTH = 60;

export type Position = {
  lng: number;
  lat: number;
};

export type Waypoint = {
  id: string;
  position: Position;
};

export type Mission = {
  id: string;
  name: string;
  createdAt: string; // ISO date string
  waypoints: Waypoint[];
};
